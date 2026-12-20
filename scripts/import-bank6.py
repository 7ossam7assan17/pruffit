"""Import the batch-12 listening bank (h-*) into lib/bank6-hoeren.ts.

The rows are JSON Lines, one listening text each. Everything the app needs is
checked here: three options per item with the same number of Arabic
translations, a correct index inside the options, no Arabic inside the German
text or the options, and a recording that either exists or is flagged pending.
"""
import json
import pathlib
import re
import sys

SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/downloads/file-b1898e64-aab895a3.txt")
AR = re.compile(r"[\u0600-\u06FF]")
AUDIO = pathlib.Path("public/audio/hoeren")

# Two titles already exist in the earlier banks; keep them apart so a learner
# can tell the two recordings apart in a list.
RETITLE = {
    "Ansage im Fitnessstudio": "Ansage im Fitnessstudio (Kursausfall)",
    "Durchsage im Möbelhaus": "Durchsage im Möbelhaus (Lieferfenster)",
}

rows = [json.loads(line) for line in SRC.read_text(encoding="utf-8").splitlines() if line.strip()]
problems = []
clean = []
seen_q = set()

for row in rows:
    ident = row.get("id", "?")
    if AR.search(row["transcript_de"]) or AR.search(row["title_de"]):
        problems.append(f"{ident}: Arabic inside the German text")
        continue
    if row["title_de"] in RETITLE:
        row["title_de"] = RETITLE[row["title_de"]]
    items = []
    for index, item in enumerate(row["items"], 1):
        options = item["options"]
        ar = item.get("optionsAr") or []
        if len(options) != 3:
            problems.append(f"{ident}: item {index} has {len(options)} options")
        if len(ar) != len(options):
            problems.append(f"{ident}: item {index} has {len(ar)} translations for {len(options)} options")
        if any(AR.search(o) for o in options):
            problems.append(f"{ident}: item {index} has Arabic inside an option")
        if not 0 <= item["correctIndex"] < len(options):
            problems.append(f"{ident}: item {index} correctIndex out of range")
        question = item["question"].strip().lower()
        if question in seen_q:
            problems.append(f"{ident}: repeated question")
        seen_q.add(question)
        items.append({
            "id": f"{ident}-{chr(96 + index)}",
            "question": item["question"],
            "options": options,
            "optionsAr": ar,
            "correctIndex": item["correctIndex"],
            "explanation_ar": item["explanation_ar"],
        })
    out = {
        "id": ident,
        "level": row["level"],
        "part": row["part"],
        "title": row["title_de"],
        "titleAr": row["title_ar"],
        "audioSrc": f"/audio/hoeren/{ident}.mp3",
        "transcript_de": row["transcript_de"],
        "items": items,
    }
    if not (AUDIO / f"{ident}.mp3").exists():
        out["audioPending"] = True
    clean.append(out)

if problems:
    print(json.dumps({"problems": problems[:20], "count": len(problems)}, ensure_ascii=False))
    sys.exit(1)

body = ",\n".join("  " + json.dumps(row, ensure_ascii=False) for row in clean)
pathlib.Path("lib/bank6-hoeren.ts").write_text(
    "// Generated from the twelfth batch — 60 listening texts, exam voices.\n"
    "import type { HoerenText } from \"./hoeren-data\";\n\n"
    "export const BANK6_HOEREN: HoerenText[] = [\n" + body + ",\n];\n",
    encoding="utf-8")

pending = sum(1 for row in clean if row.get("audioPending"))
print(json.dumps({"texts": len(clean), "items": sum(len(r["items"]) for r in clean), "audioPending": pending}))
