"""Import the sixth generated bank (batch 6, gb6-*) into lib/bank6-*.ts.

Batch 6 carries reading, grammar and vocabulary only. Reading rows are normalised
the way batch 4's were (prompt key, question numbering, a)/b)/c) prefixes) so the
page renders them like the rest of the bank. Grammar rules are checked against
the map itself.
"""
import importlib.util
import json
import pathlib
import re
import sys
from collections import Counter

spec = importlib.util.spec_from_file_location("import_bank", "scripts/import-bank.py")
ib = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ib)

src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/downloads/file-bd6ff22d.json")
data = json.loads(src.read_text(encoding="utf-8"))

grammar_src = pathlib.Path("lib/grammatik.ts").read_text(encoding="utf-8")
NODE_GROUP = dict(re.findall(
    r'\{\s*id: "([a-z0-9-]+)",\s*labelDe: "[^"]+",\s*labelAr: "[^"]+",\s*gruppe: "([a-z]+)"',
    grammar_src,
))
ib.REGELN |= set(NODE_GROUP)

rejects = []


def reject(section, ident, reason):
    rejects.append({"section": section, "id": ident, "reason": reason})


def prefix_options(options):
    if len(options) == 2 and options[0].startswith("Richtig"):
        return list(options)
    letters = "abcdefgh"
    if all(str(o).startswith(("a)", "b)", "c)", "d)")) for o in options):
        return list(options)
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
        q["text"] = prompt if re.match(r"^\d+\.", prompt.strip()) else f"{number}. {prompt}"
        q["options"] = prefix_options(q.get("options") or [])
        questions.append(q)
    part["questions"] = questions
    if questions and part.get("instruction_ar", "").strip() in ("", "اقرأ النص ثم أجب عن الأسئلة."):
        all_rf = all(len(q["options"]) == 2 for q in questions)
        part["instruction_ar"] = (
            "اقرأ النص ثم اختر صح (Richtig) أو خطأ (Falsch) لكل جملة."
            if all_rf
            else "اقرأ النص ثم أجب عن الأسئلة."
        )
    lesen.append(part)

grammatik = []
for row in data["grammatik"]:
    rule = row.get("regel")
    if rule not in NODE_GROUP:
        reject("grammatik", row["id"], f'rule "{rule}" is not a node on the grammar map')
        continue
    if row.get("gruppe") != NODE_GROUP[rule]:
        reject("grammatik", row["id"], f'group "{row.get("gruppe")}" does not match rule "{rule}"')
        continue
    grammatik.append(row)

wortschatz = []
for row in data["wortschatz"]:
    if row.get("thema") not in ib.THEMEN:
        reject("wortschatz", row["id"], f'theme "{row.get("thema")}" is not one of the 24 vocabulary tabs')
        continue
    wortschatz.append(row)

clean = {"lesen": lesen, "grammatik": grammatik, "wortschatz": wortschatz}

for section in ("lesen", "grammatik", "wortschatz"):
    ib.CHECKERS[section](clean[section])

print("== counts ==")
total = 0
for section in ("lesen", "grammatik", "wortschatz"):
    rows = clean[section]
    if section == "lesen":
        c = Counter(p["level"] for p in rows for _ in p["questions"])
    elif section == "wortschatz":
        c = Counter(w["niveau"] for w in rows)
    else:
        c = Counter(r["level"] for r in rows)
    total += sum(c.values())
    print(f"  {section:11s} items {len(rows):4d}  {dict(sorted(c.items()))}  total {sum(c.values())}")
print("  total", total)
print(f"== rejects: {len(rejects)} ==")
for r in rejects[:10]:
    print("  -", r)
print(f"== problems: {len(ib.problems)} ==")
for p in ib.problems[:20]:
    print("  -", p)

pathlib.Path("rejects-b6.json").write_text(json.dumps(rejects, ensure_ascii=False, indent=1), encoding="utf-8")

if ib.problems:
    sys.exit(1)

lib = pathlib.Path("lib")
js = ib.js


def emit(path, header, name, type_name, source, rows, mapper):
    body = ",\n".join("  " + mapper(row) for row in rows)
    text = (f"{header}\nimport type {{ {type_name} }} from \"./{source}\";\n\n"
            f"export const {name}: {type_name}[] = [\n{body},\n];\n")
    path.write_text(text, encoding="utf-8")


def mapper_wort(row):
    out = dict(row)
    out.setdefault("icon", row["id"])
    return js(out)


emit(lib / "bank6-lesen.ts", "// Generated from the sixth Gemini bank — practice page only.", "BANK6_LESEN", "ReadingPart", "lesen-data", clean["lesen"], js)
emit(lib / "bank6-wortschatz.ts", "// Generated from the sixth Gemini bank — vocabulary cards.", "BANK6_WORTSCHATZ", "Wortbild", "wortbilder-data", clean["wortschatz"], mapper_wort)

gram = ",\n".join("  " + js(row) for row in clean["grammatik"])
(lib / "bank6-grammatik.ts").write_text(
    "// Generated from the sixth Gemini bank — grammar drills, attached to the map by regel.\n"
    "import type { BankGrammatikFrage } from \"./bank-grammatik\";\n\n"
    "export const BANK6_GRAMMATIK: BankGrammatikFrage[] = [\n" + gram + ",\n];\n",
    encoding="utf-8")

print("wrote lib/bank6-*.ts and rejects-b6.json")
