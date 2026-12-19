"""Check and convert a Gemini-generated question bank into PrüfFit's TS data files.

Input:  pruffit-bank-2000.json (the shape the Gemini prompt asks for)
Output: lib/bank-<section>.ts, plus a printed report

The script never edits existing data files; it only writes the bank-* files.
Wiring them into the pages is a separate, reviewed step.
"""
import json
import pathlib
import sys
from collections import Counter

EXPECTED = {
    "lesen": {"A1": 120, "A2": 120, "B1": 180, "B2": 180},
    "hoeren": {"A1": 20, "A2": 20, "B1": 30, "B2": 30},
    "schreiben": {"A1": 20, "A2": 20, "B1": 30, "B2": 30},
    "grammatik": {"A1": 140, "A2": 150, "B1": 170, "B2": 140},
    "wortschatz": {"A1": 170, "A2": 170, "B1": 150, "B2": 110},
}

GRUPPEN = {"zeiten", "faelle", "praepositionen", "wortstellung", "verben", "konnektoren"}
REGELN = {
    "praesens", "perfekt", "praeteritum", "futur1", "plusquamperfekt",
    "nominativ", "akkusativ", "dativ", "genitiv",
    "wechselpraepositionen", "dativpraepositionen", "temporalepraepositionen",
    "hauptsatz", "nebensatz", "tekomolo",
    "modalverben", "trennbareverben", "passiv", "konjunktiv2", "reflexiveverben", "verbenmitpraeposition",
    "weil-deshalb", "obwohl-trotzdem", "umzu-damit", "relativsatz", "wenn-als",
}
THEMEN = {
    "wohnen", "arbeit", "gesundheit", "reisen", "amt", "einkaufen", "schule", "alltag",
    "essen", "verkehr", "bank", "telefon", "wetter", "sport", "familie", "beruf",
    "kleidung", "natur", "tiere", "haushalt", "koerper", "stadt", "umwelt", "medien",
}

problems = []
WARNINGS = []


def note(kind, item, msg):
    problems.append(f"{kind} {item}: {msg}")


def need(obj, field, kind, ident):
    if field not in obj or obj[field] in (None, "", []):
        note(kind, ident, f"missing {field}")
        return False
    return True


def check_options(obj, kind, ident, prefixed=False):
    opts = obj.get("options") or []
    idx = obj.get("correctIndex")
    if len(opts) < 2:
        note(kind, ident, "fewer than two options")
        return
    if not isinstance(idx, int) or not (0 <= idx < len(opts)):
        note(kind, ident, f"correctIndex {idx!r} out of range for {len(opts)} options")
    is_true_false = opts[:2] == ["Richtig (صح)", "Falsch (خطأ)"] and len(opts) == 2
    if prefixed and not is_true_false and not all(str(o).startswith(("a)", "b)", "c)", "d)")) for o in opts):
        note(kind, ident, "options are not in the a)/b)/c) shape")


def check_lesen(rows):
    ids = set()
    for part in rows:
        pid = part.get("id", "?")
        for f in ("id", "level", "part", "title", "instruction_ar", "passage", "questions"):
            need(part, f, "lesen", pid)
        if part.get("level") not in ("A1", "A2", "B1", "B2"):
            note("lesen", pid, f"bad level {part.get('level')!r}")
        if pid in ids:
            note("lesen", pid, "duplicate part id")
        ids.add(pid)
        questions = part.get("questions") or []
        if not 4 <= len(questions) <= 7:
            note("lesen", pid, f"{len(questions)} questions (expected 4-7)")
        for q in questions:
            qid = q.get("id", "?")
            for f in ("id", "text", "options", "correctIndex", "explanation_ar"):
                need(q, f, "lesen-q", qid)
            if qid in ids:
                note("lesen-q", qid, "duplicate id")
            ids.add(qid)
            check_options(q, "lesen-q", qid, prefixed=True)


def check_hoeren(rows):
    ids = set()
    speakers = {
        "Moderator", "Moderatorin", "Frau Klein", "Herr Roth", "Frau Kessler", "Frau Aydin",
        "Herr Böhm", "Kundin", "Mitarbeiterin", "Verkäuferin", "Sprecher", "Sprecherin",
    }
    for text in rows:
        tid = text.get("id", "?")
        for f in ("id", "level", "part", "title", "transcript_de", "items"):
            need(text, f, "hoeren", tid)
        if tid in ids:
            note("hoeren", tid, "duplicate id")
        ids.add(tid)
        items = text.get("items") or []
        if len(items) != 2:
            note("hoeren", tid, f"{len(items)} items (expected 2)")
        for it in items:
            iid = it.get("id", "?")
            for f in ("id", "question", "options", "correctIndex", "explanation_ar"):
                need(it, f, "hoeren-i", iid)
            if iid in ids:
                note("hoeren-i", iid, "duplicate id")
            ids.add(iid)
            check_options(it, "hoeren-i", iid, prefixed=True)
        transcript = text.get("transcript_de") or ""
        if ": " in transcript:
            label = transcript.split(": ", 1)[0].strip()
            # Only a dialogue label counts: a short name-like prefix before the colon.
            looks_like_speaker = len(label) <= 20 and " " not in label.strip() or label in speakers
            if looks_like_speaker and label not in speakers:
                note("hoeren", tid, f"speaker label {label!r} is not in the recorder's voice list")


def check_schreiben(rows):
    ids = set()
    for task in rows:
        tid = task.get("id", "?")
        for f in ("id", "level", "part", "title", "task_de", "points_ar", "minWords", "model_de"):
            need(task, f, "schreiben", tid)
        if tid in ids:
            note("schreiben", tid, "duplicate id")
        ids.add(tid)
        points = task.get("points_ar") or []
        if len(points) < 3:
            note("schreiben", tid, f"{len(points)} points (expected 3)")
        words = len((task.get("model_de") or "").split())
        if words < (task.get("minWords") or 0):
            WARNINGS.append(f"schreiben {tid}: model has {words} words, below minWords {task.get('minWords')}")


def check_grammatik(rows):
    ids = set()
    for q in rows:
        qid = q.get("id", "?")
        for f in ("id", "level", "gruppe", "regel", "frage", "options", "correctIndex", "erklaerung_ar"):
            need(q, f, "grammatik", qid)
        if qid in ids:
            note("grammatik", qid, "duplicate id")
        ids.add(qid)
        if q.get("gruppe") not in GRUPPEN:
            note("grammatik", qid, f"bad gruppe {q.get('gruppe')!r}")
        if q.get("regel") not in REGELN:
            note("grammatik", qid, f"unknown regel {q.get('regel')!r}")
        check_options(q, "grammatik", qid, prefixed=False)
        if "___" not in (q.get("frage") or ""):
            note("grammatik", qid, "question has no ___ gap")


def check_wortschatz(rows):
    ids = set()
    seen = set()
    for w in rows:
        wid = w.get("id", "?")
        for f in ("id", "wort", "artikel", "arabisch", "niveau", "thema", "beispiel", "beispielAr"):
            need(w, f, "wortschatz", wid)
        if wid in ids:
            note("wortschatz", wid, "duplicate id")
        ids.add(wid)
        key = (w.get("artikel"), (w.get("wort") or "").lower())
        if key in seen:
            note("wortschatz", wid, f"duplicate word {w.get('wort')!r}")
        seen.add(key)
        if w.get("thema") not in THEMEN:
            note("wortschatz", wid, f"bad thema {w.get('thema')!r}")
        if w.get("artikel") not in ("der", "die", "das"):
            note("wortschatz", wid, f"bad artikel {w.get('artikel')!r}")


CHECKERS = {
    "lesen": check_lesen,
    "hoeren": check_hoeren,
    "schreiben": check_schreiben,
    "grammatik": check_grammatik,
    "wortschatz": check_wortschatz,
}


def counts(data):
    out = {}
    for section, rows in data.items():
        if section == "meta" or not isinstance(rows, list):
            continue
        if section == "lesen":
            out[section] = Counter(q.get("level") for part in rows for q in part.get("questions") or [])
        elif section == "hoeren":
            out[section] = Counter(it.get("level") for text in rows for it in [text])
            out[section] = Counter(text.get("level") for text in rows for _ in text.get("items") or [])
        elif section == "wortschatz":
            out[section] = Counter(w.get("niveau") for w in rows)
        else:
            out[section] = Counter(row.get("level") for row in rows)
    return out


def js(value):
    return json.dumps(value, ensure_ascii=False)


def emit(path, header, name, type_name, rows, mapper):
    body = ",\n".join("  " + mapper(row) for row in rows)
    text = f"{header}\nimport type {{ {type_name} }} from \"./{SOURCE[type_name]}\";\n\nexport const {name}: {type_name}[] = [\n{body},\n];\n"
    path.write_text(text, encoding="utf-8")


SOURCE = {
    "ReadingPart": "lesen-data",
    "HoerenText": "hoeren-data",
    "SchreibenTask": "schreiben-data",
    "GrammatikUebung": "grammatik",
    "Wortbild": "wortbilder-data",
}


def mapper_generic(row):
    return js(row)


def mapper_wort(row):
    out = dict(row)
    out.setdefault("icon", row["id"])
    return js(out)


def mapper_hoeren(row):
    out = dict(row)
    out["audioSrc"] = f"/audio/hoeren/{row['id']}.mp3"
    out["audioPending"] = True
    return js(out)


def main():
    src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "pruffit-bank-2000.json")
    data = json.loads(src.read_text(encoding="utf-8"))
    lib = pathlib.Path("lib")

    found = counts(data)
    print("== counts (found vs expected) ==")
    total = 0
    for section, expected in EXPECTED.items():
        got = found.get(section, Counter())
        total += sum(got.values())
        for level, want in expected.items():
            have = got.get(level, 0)
            flag = "ok" if have == want else "MISMATCH"
            print(f"  {section:11s} {level}: {have:4d} / {want:4d}  {flag}")
    print(f"  total items: {total}")

    for section, checker in CHECKERS.items():
        rows = data.get(section) or []
        if not rows:
            print(f"!! section {section} is empty")
            continue
        checker(rows)

    print(f"== warnings: {len(WARNINGS)} ==")
    for w in WARNINGS[:20]:
        print("  ~", w)
    print(f"== problems: {len(problems)} ==")
    for p in problems[:60]:
        print("  -", p)

    if problems:
        print("Not writing TS files while problems exist. Fix the JSON first.")
        return 1

    emit(lib / "bank-lesen.ts", "// Generated from pruffit-bank-2000.json — practice bank, not the timed exam paper.", "BANK_LESEN", "ReadingPart", data["lesen"], mapper_generic)
    emit(lib / "bank-hoeren.ts", "// Generated from pruffit-bank-2000.json — recordings pending until scripts/record_extra.py fills public/audio/hoeren.", "BANK_HOEREN", "HoerenText", data["hoeren"], mapper_hoeren)
    emit(lib / "bank-schreiben.ts", "// Generated from pruffit-bank-2000.json — writing tasks with model answers.", "BANK_SCHREIBEN", "SchreibenTask", data["schreiben"], mapper_generic)
    emit(lib / "bank-wortschatz.ts", "// Generated from pruffit-bank-2000.json — vocabulary cards.", "BANK_WORTSCHATZ", "Wortbild", data["wortschatz"], mapper_wort)
    print("wrote lib/bank-lesen.ts, bank-hoeren.ts, bank-schreiben.ts, bank-wortschatz.ts")
    gram = ",\n".join("  " + js(row) for row in data["grammatik"])
    (lib / "bank-grammatik.ts").write_text(
        "// Generated from pruffit-bank-2000.json — grammar drill bank, attached to the map by regel.\n"
        "export interface BankGrammatikFrage {\n"
        "  id: string;\n  level: \"A1\" | \"A2\" | \"B1\" | \"B2\";\n  gruppe: string;\n  regel: string;\n"
        "  frage: string;\n  options: string[];\n  correctIndex: number;\n  erklaerung_ar: string;\n}\n\n"
        "export const BANK_GRAMMATIK: BankGrammatikFrage[] = [\n" + gram + ",\n];\n",
        encoding="utf-8")
    print("wrote lib/bank-grammatik.ts", len(data["grammatik"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
