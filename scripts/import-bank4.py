"""Import the fourth generated bank (batch 4, gb4-*) into lib/bank4-*.ts.

Batch 4 arrived with the map's own rule and theme ids. Two shape differences are
normalised here: reading questions call their prompt `question` (the type wants
`text`) and the multiple-choice options arrive without the a)/b)/c) prefixes the
rest of the bank shows. Everything else is checked by the shared validators.
"""
import importlib.util
import json
import pathlib
import sys
from collections import Counter

spec = importlib.util.spec_from_file_location("import_bank", "scripts/import-bank.py")
ib = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ib)

src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/downloads/file-95d3620b.json")
data = json.loads(src.read_text(encoding="utf-8"))

rejects = []


def reject(section, ident, reason):
    rejects.append({"section": section, "id": ident, "reason": reason})


def prefix_options(options):
    if len(options) == 2 and options[0].startswith("Richtig"):
        return list(options)
    letters = "abcdefgh"
    return [f"{letters[i]}) {opt}" for i, opt in enumerate(options)]


lesen = []
for part in data["lesen"]:
    part = dict(part)
    questions = []
    for number, q in enumerate(part["questions"], start=1):
        q = dict(q)
        prompt = q.pop("question", None) or q.get("text")
        if not prompt:
            reject("lesen", q.get("id", "?"), "question without a prompt")
            continue
        head = prompt.strip()[:2].rstrip(".")
        q["text"] = prompt if head.isdigit() else f"{number}. {prompt}"
        q["options"] = prefix_options(q.get("options") or [])
        questions.append(q)
    part["questions"] = questions
    lesen.append(part)

hoeren = []
for text in data["hoeren"]:
    text = dict(text)
    items = []
    for item in text["items"]:
        item = dict(item)
        item["options"] = prefix_options(item.get("options") or [])
        items.append(item)
    text["items"] = items
    hoeren.append(text)

grammatik = []
for row in data["grammatik"]:
    if row.get("regel") not in ib.REGELN:
        reject("grammatik", row["id"], f'rule "{row.get("regel")}" is not a node on the grammar map')
        continue
    if row.get("gruppe") not in ib.GRUPPEN:
        reject("grammatik", row["id"], f'group "{row.get("gruppe")}" is not a grammar group')
        continue
    grammatik.append(row)

wortschatz = []
for row in data["wortschatz"]:
    if row.get("thema") not in ib.THEMEN:
        reject("wortschatz", row["id"], f'theme "{row.get("thema")}" is not one of the 24 vocabulary tabs')
        continue
    wortschatz.append(row)

clean = {
    "lesen": lesen,
    "hoeren": hoeren,
    "schreiben": data["schreiben"],
    "grammatik": grammatik,
    "wortschatz": wortschatz,
}

# A drill may carry two blanks for a separable verb ("Der Bus ___ ... ___") or
# offer whole sentences to order; both are legitimate, so the single-gap rule is
# relaxed for them and only for them.
flexible = {
    row["id"] for row in grammatik
    if row["frage"].count("___") != 1
    and all("..." in opt or len(opt.split()) >= 3 for opt in row["options"])
}

for section, checker in ib.CHECKERS.items():
    before = len(ib.problems)
    checker(clean.get(section) or [])
    kept = []
    for problem in ib.problems[before:]:
        ident = problem.split(":", 1)[0].split()[-1]
        if ident in flexible and "no ___ gap" in problem:
            continue
        kept.append(problem)
    ib.problems[before:] = kept

print("== counts ==")
total = 0
for section in ["lesen", "hoeren", "schreiben", "grammatik", "wortschatz"]:
    rows = clean[section]
    if section == "lesen":
        c = Counter(p["level"] for p in rows for _ in p["questions"])
    elif section == "hoeren":
        c = Counter(t["level"] for t in rows for _ in t["items"])
    elif section == "wortschatz":
        c = Counter(w["niveau"] for w in rows)
    else:
        c = Counter(r["level"] for r in rows)
    total += sum(c.values())
    print(f"  {section:11s} items {len(rows):4d}  {dict(sorted(c.items()))}  total {sum(c.values())}")
print("  total questions/items", total)
print(f"== rejects: {len(rejects)} ==")
print(f"== problems: {len(ib.problems)} ==")
for p in ib.problems[:40]:
    print("  -", p)

pathlib.Path("rejects-b4.json").write_text(json.dumps(rejects, ensure_ascii=False, indent=1), encoding="utf-8")

if ib.problems:
    sys.exit(1)

lib = pathlib.Path("lib")
js = ib.js
audio = pathlib.Path("public/audio/hoeren")


def emit(path, header, name, type_name, rows, mapper):
    body = ",\n".join("  " + mapper(row) for row in rows)
    text = (f"{header}\nimport type {{ {type_name} }} from \"./{ib.SOURCE[type_name]}\";\n\n"
            f"export const {name}: {type_name}[] = [\n{body},\n];\n")
    path.write_text(text, encoding="utf-8")


def mapper_hoeren(row):
    out = dict(row)
    out["audioSrc"] = f"/audio/hoeren/{row['id']}.mp3"
    if not (audio / f"{row['id']}.mp3").exists():
        out["audioPending"] = True
    return js(out)


def mapper_wort(row):
    out = dict(row)
    out.setdefault("icon", row["id"])
    return js(out)


emit(lib / "bank4-lesen.ts", "// Generated from the fourth Gemini bank — practice page only.", "BANK4_LESEN", "ReadingPart", clean["lesen"], js)
emit(lib / "bank4-hoeren.ts", "// Generated from the fourth Gemini bank — voiced with edge-tts.", "BANK4_HOEREN", "HoerenText", clean["hoeren"], mapper_hoeren)
emit(lib / "bank4-schreiben.ts", "// Generated from the fourth Gemini bank — writing tasks with model answers.", "BANK4_SCHREIBEN", "SchreibenTask", clean["schreiben"], js)
emit(lib / "bank4-wortschatz.ts", "// Generated from the fourth Gemini bank — vocabulary cards.", "BANK4_WORTSCHATZ", "Wortbild", clean["wortschatz"], mapper_wort)

gram = ",\n".join("  " + js(row) for row in clean["grammatik"])
(lib / "bank4-grammatik.ts").write_text(
    "// Generated from the fourth Gemini bank — grammar drills, attached to the map by regel.\n"
    "import type { BankGrammatikFrage } from \"./bank-grammatik\";\n\n"
    "export const BANK4_GRAMMATIK: BankGrammatikFrage[] = [\n" + gram + ",\n];\n",
    encoding="utf-8")

print("wrote lib/bank4-*.ts and rejects-b4.json")
