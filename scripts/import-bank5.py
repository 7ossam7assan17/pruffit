"""Import the fifth generated bank (batch 5, gb5-*) into lib/bank5-*.ts.

Batch 5 adds a speaking section. Its rows must match the SprechenTask2 model the
app already defines, so they are checked field by field before they are written.
Grammar keys are validated against the map itself, not a copy of the list.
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

src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/downloads/file-79704586.json")
data = json.loads(src.read_text(encoding="utf-8"))

# The map is the source of truth for which rule ids exist and which group each
# one belongs to.
grammar_src = pathlib.Path("lib/grammatik.ts").read_text(encoding="utf-8")
nodes = re.findall(
    r'\{\s*id: "([a-z0-9-]+)",\s*labelDe: "[^"]+",\s*labelAr: "[^"]+",\s*gruppe: "([a-z]+)"',
    grammar_src,
)
NODE_GROUP = dict(nodes)
ib.REGELN |= set(NODE_GROUP)

rejects = []


def reject(section, ident, reason):
    rejects.append({"section": section, "id": ident, "reason": reason})


grammatik = []
for row in data["grammatik"]:
    rule = row.get("regel")
    if rule not in NODE_GROUP:
        reject("grammatik", row["id"], f'rule "{rule}" is not a node on the grammar map')
        continue
    if row.get("gruppe") != NODE_GROUP[rule]:
        reject("grammatik", row["id"], f'group "{row.get("gruppe")}" does not match rule "{rule}" ({NODE_GROUP[rule]})')
        continue
    grammatik.append(row)

MINUTES = {("B1", 1): 3, ("B1", 2): 4, ("B2", 1): 4, ("B2", 2): 5}
sprechen = []
for row in data["sprechen"]:
    ident = row.get("id", "?")
    missing = [f for f in ("id", "level", "part", "titleAr", "taskDe", "pointsAr", "minutes") if row.get(f) in (None, "", [])]
    if missing:
        reject("sprechen", ident, "missing " + ", ".join(missing))
        continue
    if row["level"] not in ("B1", "B2") or row["part"] not in (1, 2):
        reject("sprechen", ident, f'bad level/part {row["level"]}/{row["part"]}')
        continue
    if len(row["pointsAr"]) < 3:
        reject("sprechen", ident, f'{len(row["pointsAr"])} points (expected at least 3)')
        continue
    expected = MINUTES[(row["level"], row["part"])]
    if row["minutes"] != expected:
        reject("sprechen", ident, f'{row["minutes"]} minutes, exam has {expected} for {row["level"]} Teil {row["part"]}')
        continue
    if "Sie" not in row["taskDe"]:
        reject("sprechen", ident, "task is not written in the Sie form")
        continue
    sprechen.append(row)

wortschatz = []
for row in data["wortschatz"]:
    if row.get("thema") not in ib.THEMEN:
        reject("wortschatz", row["id"], f'theme "{row.get("thema")}" is not one of the 24 vocabulary tabs')
        continue
    wortschatz.append(row)

clean = {
    "hoeren": data["hoeren"],
    "sprechen": sprechen,
    "grammatik": grammatik,
    "wortschatz": wortschatz,
}

for section in ("hoeren", "grammatik", "wortschatz"):
    ib.CHECKERS[section](clean[section])

print("== counts ==")
total = 0
for section in ("hoeren", "sprechen", "grammatik", "wortschatz"):
    rows = clean[section]
    if section == "hoeren":
        c = Counter(t["level"] for t in rows for _ in t["items"])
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

pathlib.Path("rejects-b5.json").write_text(json.dumps(rejects, ensure_ascii=False, indent=1), encoding="utf-8")

if ib.problems:
    sys.exit(1)

lib = pathlib.Path("lib")
js = ib.js
audio = pathlib.Path("public/audio/hoeren")


def emit(path, header, name, type_name, source, rows, mapper):
    body = ",\n".join("  " + mapper(row) for row in rows)
    text = (f"{header}\nimport type {{ {type_name} }} from \"./{source}\";\n\n"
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


emit(lib / "bank5-hoeren.ts", "// Generated from the fifth Gemini bank — voiced with the exam voices.", "BANK5_HOEREN", "HoerenText", "hoeren-data", clean["hoeren"], mapper_hoeren)
emit(lib / "bank5-sprechen.ts", "// Generated from the fifth Gemini bank — speaking tasks in the exam shape.", "BANK5_SPRECHEN", "SprechenTask2", "sprechen-2", clean["sprechen"], js)
emit(lib / "bank5-wortschatz.ts", "// Generated from the fifth Gemini bank — vocabulary cards.", "BANK5_WORTSCHATZ", "Wortbild", "wortbilder-data", clean["wortschatz"], mapper_wort)

gram = ",\n".join("  " + js(row) for row in clean["grammatik"])
(lib / "bank5-grammatik.ts").write_text(
    "// Generated from the fifth Gemini bank — grammar drills, attached to the map by regel.\n"
    "import type { BankGrammatikFrage } from \"./bank-grammatik\";\n\n"
    "export const BANK5_GRAMMATIK: BankGrammatikFrage[] = [\n" + gram + ",\n];\n",
    encoding="utf-8")

print("wrote lib/bank5-*.ts and rejects-b5.json")
