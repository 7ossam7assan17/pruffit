import json
import pathlib
import re
from collections import Counter

root = pathlib.Path.home() / "pruffit"


def load_bank(name):
    rows = []
    for line in (root / f"lib/{name}.ts").read_text(encoding="utf-8").split("\n"):
        s = line.strip()
        if s.startswith("{") and '"id"' in s:
            if s.endswith(","):
                s = s[:-1]
            rows.append(json.loads(s))
    return rows


def norm(s):
    s = s.replace("\\n", " ").replace('\\"', '"')
    s = re.sub(r"[^\wäöüßÄÖÜ ]", " ", s.lower())
    return re.sub(r"\s+", " ", s).strip()


banks = ["bank", "bank2", "bank3", "bank4", "bank5", "bank6"]

for section in ("grammatik", "wortschatz", "lesen", "hoeren"):
    counts = {b: len(load_bank(f"{b}-{section}")) for b in banks if (root / f"lib/{b}-{section}.ts").exists()}
    print(section, counts)

# grammar duplicates across all five banks
seen = {}
dups = []
for b in banks:
    for row in load_bank(f"{b}-grammatik"):
        key = norm(row["frage"])
        if key in seen:
            dups.append((seen[key], f"{b}:{row['id']}", row["frage"][:70]))
        else:
            seen[key] = f"{b}:{row['id']}"
print("grammar duplicate stems across banks:", len(dups))
for d in dups[:10]:
    print("   ", d)

# vocabulary duplicates across all five banks
wseen = {}
wdups = []
for b in banks:
    for row in load_bank(f"{b}-wortschatz"):
        key = row["wort"].strip().lower()
        if key in wseen:
            wdups.append((wseen[key], f"{b}:{row['id']}", row["wort"]))
        else:
            wseen[key] = f"{b}:{row['id']}"
print("vocabulary duplicate words across banks:", len(wdups))
for d in wdups[:10]:
    print("   ", d)

# reading passages / listening transcripts duplicates
for section, field in (("lesen", "passage"), ("hoeren", "transcript_de")):
    seen = {}
    hits = []
    for b in banks:
        if not (root / f"lib/{b}-{section}.ts").exists():
            continue
        for row in load_bank(f"{b}-{section}"):
            key = norm(row[field])
            if key in seen:
                hits.append((seen[key], f"{b}:{row['id']}"))
            else:
                seen[key] = f"{b}:{row['id']}"
    print(f"{section} duplicate texts across banks:", len(hits), hits[:5])
