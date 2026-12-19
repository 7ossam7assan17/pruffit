"""Import the second generated bank (batch 2) into lib/bank2-*.ts.

Reuses the validators from import-bank.py, so both batches are held to the same
rules, and only reports the per-level counts (the batch-2 distribution differs
from batch 1 on purpose).
"""
import importlib.util
import json
import pathlib
import sys
from collections import Counter

spec = importlib.util.spec_from_file_location("import_bank", "scripts/import-bank.py")
ib = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ib)

src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/downloads/file-3c58dcea.json")
data = json.loads(src.read_text(encoding="utf-8"))

# Two listening texts reused a title that already exists on the site; keep the
# content, make the title specific.
RENAMES = {
    "Ansage im Bürgerbüro": "Ansage im Bürgerbüro (neue Öffnungszeiten)",
    "Gespräch über einen Ausflug": "Gespräch über einen Ausflug in die Berge",
}
for text in data["hoeren"]:
    if text["title"] in RENAMES:
        text["title"] = RENAMES[text["title"]]

def counts(section):
    rows = data[section]
    if section == "lesen":
        return Counter(p["level"] for p in rows for _ in p["questions"])
    if section == "hoeren":
        return Counter(t["level"] for t in rows for _ in t["items"])
    if section == "wortschatz":
        return Counter(w["niveau"] for w in rows)
    return Counter(r["level"] for r in rows)

print("== counts ==")
total = 0
for section in ["lesen", "hoeren", "schreiben", "grammatik", "wortschatz"]:
    c = counts(section)
    total += sum(c.values())
    print(f"  {section:11s} {dict(sorted(c.items()))} total {sum(c.values())}")
print("  total items", total)

for section, checker in ib.CHECKERS.items():
    checker(data.get(section) or [])

print(f"== problems: {len(ib.problems)} ==")
for p in ib.problems[:40]:
    print("  -", p)
if ib.problems:
    sys.exit(1)

lib = pathlib.Path("lib")
js = ib.js

def emit(path, header, name, type_name, rows, mapper):
    body = ",\n".join("  " + mapper(row) for row in rows)
    text = (f"{header}\nimport type {{ {type_name} }} from \"./{ib.SOURCE[type_name]}\";\n\n"
            f"export const {name}: {type_name}[] = [\n{body},\n];\n")
    path.write_text(text, encoding="utf-8")

def mapper_hoeren(row):
    out = dict(row)
    out["audioSrc"] = f"/audio/hoeren/{row['id']}.mp3"
    out["audioPending"] = True
    return js(out)

def mapper_wort(row):
    out = dict(row)
    out.setdefault("icon", row["id"])
    return js(out)

emit(lib / "bank2-lesen.ts", "// Generated from the second Gemini bank — practice page only.", "BANK2_LESEN", "ReadingPart", data["lesen"], js)
emit(lib / "bank2-hoeren.ts", "// Generated from the second Gemini bank — recordings pending.", "BANK2_HOEREN", "HoerenText", data["hoeren"], mapper_hoeren)
emit(lib / "bank2-schreiben.ts", "// Generated from the second Gemini bank — writing tasks with model answers.", "BANK2_SCHREIBEN", "SchreibenTask", data["schreiben"], js)
emit(lib / "bank2-wortschatz.ts", "// Generated from the second Gemini bank — vocabulary cards.", "BANK2_WORTSCHATZ", "Wortbild", data["wortschatz"], mapper_wort)

gram = ",\n".join("  " + js(row) for row in data["grammatik"])
(lib / "bank2-grammatik.ts").write_text(
    "// Generated from the second Gemini bank — grammar drills, attached to the map by regel.\n"
    "import type { BankGrammatikFrage } from \"./bank-grammatik\";\n\n"
    "export const BANK2_GRAMMATIK: BankGrammatikFrage[] = [\n" + gram + ",\n];\n",
    encoding="utf-8")

print("wrote lib/bank2-lesen.ts, bank2-hoeren.ts, bank2-schreiben.ts, bank2-wortschatz.ts, bank2-grammatik.ts")
