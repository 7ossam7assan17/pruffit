"""Import the A1/A2 grammar bank from the Gemini JSON.

Rejects any row that breaks the bank's rules instead of repairing it, and writes
the rejects to rejects-grammar-a1a2.json with a reason per row.
"""
import json
import re
from collections import Counter
from pathlib import Path

SRC = Path("/downloads/file-53abc330.json")
OUT = Path("lib/bank7-grammatik.ts")
REJECTS = Path("rejects-grammar-a1a2.json")

EXPECTED_RULES = {
    "a1-praesens": ("A1", "zeiten"), "a1-sein-haben": ("A1", "zeiten"),
    "a1-vokalwechsel": ("A1", "zeiten"), "a1-trennbare-verben": ("A1", "verben"),
    "a1-modalverben": ("A1", "verben"), "a1-perfekt": ("A1", "zeiten"),
    "a1-imperativ": ("A1", "verben"), "a1-nominativ": ("A1", "faelle"),
    "a1-akkusativ": ("A1", "faelle"), "a1-dativ": ("A1", "faelle"),
    "a1-genus-plural": ("A1", "faelle"), "a1-personalpronomen": ("A1", "faelle"),
    "a1-possessivartikel": ("A1", "faelle"), "a1-negation": ("A1", "wortstellung"),
    "a1-fragen": ("A1", "wortstellung"), "a1-hauptsatz": ("A1", "wortstellung"),
    "a1-zahlen-uhrzeit": ("A1", "zeiten"), "a1-praepositionen-ort": ("A1", "praepositionen"),
    "a1-wechselpraepositionen": ("A1", "praepositionen"),
    "a1-temporalepraepositionen": ("A1", "praepositionen"),
    "a1-adjektiv-praedikativ": ("A1", "faelle"), "a1-komparativ": ("A1", "faelle"),
    "a1-konnektoren": ("A1", "konnektoren"), "a1-weil": ("A1", "konnektoren"),
    "a1-moechten": ("A1", "verben"), "a1-gern-lieber": ("A1", "wortstellung"),
    "a2-praeteritum-sein-haben": ("A2", "zeiten"), "a2-praeteritum": ("A2", "zeiten"),
    "a2-perfekt-trennbar": ("A2", "zeiten"), "a2-perfekt-ohne-ge": ("A2", "zeiten"),
    "a2-plusquamperfekt": ("A2", "zeiten"), "a2-futur1": ("A2", "zeiten"),
    "a2-nebensatz": ("A2", "wortstellung"), "a2-wenn-als": ("A2", "konnektoren"),
    "a2-obwohl-trotzdem": ("A2", "konnektoren"), "a2-umzu-damit": ("A2", "konnektoren"),
    "a2-relativsatz": ("A2", "konnektoren"), "a2-modalverben-praeteritum": ("A2", "verben"),
    "a2-modalverben-bedeutung": ("A2", "verben"), "a2-reflexivverben": ("A2", "verben"),
    "a2-verben-mit-praeposition": ("A2", "verben"),
    "a2-wechselpraepositionen-verben": ("A2", "praepositionen"),
    "a2-dativpraepositionen": ("A2", "praepositionen"),
    "a2-akkusativpraepositionen": ("A2", "praepositionen"),
    "a2-temporalepraepositionen": ("A2", "praepositionen"),
    "a2-adjektivdeklination-bestimmt": ("A2", "faelle"),
    "a2-adjektivdeklination-unbestimmt": ("A2", "faelle"),
    "a2-komparativ-superlativ": ("A2", "faelle"), "a2-passiv-praesens": ("A2", "verben"),
    "a2-konjunktiv2": ("A2", "verben"), "a2-infinitiv-zu": ("A2", "verben"),
    "a2-lassen": ("A2", "verben"), "a2-zweiteilige-konnektoren": ("A2", "konnektoren"),
    "a2-konjunktionaladverbien": ("A2", "konnektoren"),
    "a2-personalpronomen-kasus": ("A2", "faelle"), "a2-tekamolo": ("A2", "wortstellung"),
}

ARABIC = re.compile(r"[\u0600-\u06FF]")
LATIN = re.compile(r"[A-Za-z]")


def existing_questions() -> set:
    seen = set()
    for path in sorted(Path("lib").glob("bank*-grammatik.ts")):
        text = path.read_text(encoding="utf-8")
        for match in re.finditer(r'"frage":\s*"((?:[^"\\]|\\.)*)"', text):
            seen.add(json.loads('"' + match.group(1) + '"').strip().lower())
    return seen


def main() -> None:
    data = json.loads(SRC.read_text(encoding="utf-8"))
    rules = {r["rule_id"]: r for r in data["rules"]}
    rejects = []

    for rule_id, (level, gruppe) in EXPECTED_RULES.items():
        rule = rules.get(rule_id)
        if rule is None:
            rejects.append({"rule_id": rule_id, "reason": "rule missing from the file"})
            continue
        if rule["level"] != level:
            rejects.append({"rule_id": rule_id, "reason": "level %s != %s" % (rule["level"], level)})
        if rule["gruppe"] != gruppe:
            rejects.append({"rule_id": rule_id, "reason": "gruppe %s != %s" % (rule["gruppe"], gruppe)})
        if len(rule.get("explanation_ar", "").split()) < 8:
            rejects.append({"rule_id": rule_id, "reason": "explanation_ar too short"})
        if not 3 <= len(rule.get("examples", [])) <= 5:
            rejects.append({"rule_id": rule_id, "reason": "%d examples" % len(rule.get("examples", []))})

    old_questions = existing_questions()
    rows = []
    counts = Counter()
    seq = {"A1": 0, "A2": 0}
    for index, ex in enumerate(data["exercises"]):
        rule_id = ex.get("rule_id")
        reason = None
        if rule_id not in EXPECTED_RULES:
            reason = "unknown rule_id"
        elif ex.get("level") != EXPECTED_RULES[rule_id][0]:
            reason = "level does not match its rule"
        elif len(ex.get("options", [])) != 4:
            reason = "%d options" % len(ex.get("options", []))
        elif len(set(ex["options"])) != 4:
            reason = "duplicate options"
        elif not isinstance(ex.get("correct_index"), int) or not 0 <= ex["correct_index"] <= 3:
            reason = "correct_index out of range"
        elif len(ex.get("why_wrong", [])) != 4:
            reason = "%d why_wrong lines" % len(ex.get("why_wrong", []))
        elif ex["why_wrong"][ex["correct_index"]].strip():
            reason = "why_wrong filled for the correct option"
        elif ex.get("question_de", "").count("___") != 1:
            reason = "gap missing or repeated"
        elif not any(w.strip() for w in ex["why_wrong"] if w.strip()):
            reason = "no explanation for any wrong option"
        elif ARABIC.search(ex.get("question_de", "")) or LATIN.search(" ".join(ex.get("why_wrong", []))):
            reason = "wrong script in a field"
        elif ex["question_de"].strip().lower() in old_questions:
            reason = "already in another grammar bank"
        if reason:
            rejects.append({"index": index, "rule_id": rule_id, "reason": reason})
            continue
        level = ex["level"]
        seq[level] += 1
        row = {
            "id": "gb7-g-%s-%04d" % (level.lower(), seq[level]),
            "level": level,
            "gruppe": EXPECTED_RULES[rule_id][1],
            "regel": rule_id,
            "frage": ex["question_de"].strip(),
            "options": ex["options"],
            "correctIndex": ex["correct_index"],
            "erklaerung_ar": "الصح: %s." % ex["options"][ex["correct_index"]],
            "whyWrong": ex["why_wrong"],
        }
        rows.append("  " + json.dumps(row, ensure_ascii=False) + ",")
        counts[level] += 1

    header = (
        "// Generated from the A1/A2 grammar bank (Gemini) — one row per drill, keyed by rule id.\n"
        "// Every row passed the import checks in scripts/import-grammar-a1a2.py; rejects are\n"
        "// listed in rejects-grammar-a1a2.json with their reason.\n"
        'import type { BankGrammatikFrage } from "./bank-grammatik";\n\n'
        "export const BANK7_GRAMMATIK: BankGrammatikFrage[] = [\n"
    )
    OUT.write_text(header + "\n".join(rows) + "\n];\n", encoding="utf-8")
    REJECTS.write_text(json.dumps(rejects, ensure_ascii=False, indent=2), encoding="utf-8")

    print("rules in file", len(rules), "exercises in file", len(data["exercises"]))
    print("imported", sum(counts.values()), dict(counts))
    print("rejected", len(rejects))
    for r in rejects[:10]:
        print("  ", r)


if __name__ == "__main__":
    main()
