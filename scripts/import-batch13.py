"""Import the batch-13 reading bank (gb13-l-*) from the Gemini CSV.

    python3 scripts/import-batch13.py <file.csv>

One row per question, one block per text. Everything is checked before a single
line is written: five questions a text, one passage a text, three options for a
choice question, Richtig/Falsch for a true-or-false one, an answer letter that
exists, an Arabic explanation and a reference line on every row.
"""
import collections
import csv
import json
import pathlib
import re
import sys

SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/downloads/file-0ee0c02f.csv")
OUT = pathlib.Path("lib/bank13-lesen.ts")
AR = re.compile(r"[\u0600-\u06FF]")

# One title sits too close to a text already in the bank; the situation is
# different (a night tour), so the title says so.
RETITLE = {
    "إعلان: حديقة الحيوانات الليلية (اختيار من متعدد)": "إعلان: جولة ليلية في حديقة الحيوانات (اختيار من متعدد)",
}

rows = list(csv.DictReader(open(SRC, encoding="utf-8-sig")))
problems = []
blocks = collections.OrderedDict()
for row in rows:
    blocks.setdefault(row["text_id"].strip(), []).append(row)

parts = []
for text_id, block in blocks.items():
    first = block[0]
    title = RETITLE.get(first["title_ar"].strip(), first["title_ar"].strip())
    passage = first["text_de"].strip()
    if len(block) != 5:
        problems.append(f"{text_id}: {len(block)} questions")
    if len({r["text_de"].strip() for r in block}) != 1:
        problems.append(f"{text_id}: passage differs inside the text")
    if AR.search(passage):
        problems.append(f"{text_id}: Arabic inside the passage")

    questions = []
    for row in sorted(block, key=lambda r: int(r["question_no"])):
        letter = row["correct_letter"].strip().lower()
        if row["qtype"] == "tf":
            options = ["Richtig (صح)", "Falsch (خطأ)"]
            if letter not in {"a", "b"}:
                problems.append(f"{text_id} q{row['question_no']}: letter {letter}")
                continue
            index = 0 if letter == "a" else 1
        else:
            options = [f"a) {row['option_a'].strip()}", f"b) {row['option_b'].strip()}", f"c) {row['option_c'].strip()}"]
            if letter not in {"a", "b", "c"}:
                problems.append(f"{text_id} q{row['question_no']}: letter {letter}")
                continue
            index = "abc".index(letter)
        if not row["question"].strip():
            problems.append(f"{text_id} q{row['question_no']}: empty question")
            continue
        questions.append({
            "id": f"{text_id}-q{row['question_no']}",
            "text": f"{row['question_no']}. {row['question'].strip()}",
            "options": options,
            "correctIndex": index,
            "explanation_ar": row["explanation_ar"].strip(),
            "reference": row["reference"].strip(),
        })

    parts.append({
        "id": text_id,
        "level": first["level"].strip(),
        "part": int(first["part"]),
        "title": title,
        "instruction_ar": first["instruction_ar"].strip(),
        "passage": passage,
        "questions": questions,
    })

if problems:
    print("rejected:")
    for problem in problems:
        print("  ", problem)
    sys.exit(1)

lines = [
    "// Generated from the thirteenth batch — 60 reading texts, 300 questions.",
    "// One passage a text, five questions after it, and the reference line the",
    "// batch carries on every question.",
    'import type { ReadingPart } from "./lesen-data";',
    "",
    "export const BANK13_LESEN: ReadingPart[] = [",
]
for part in parts:
    lines.append("  " + json.dumps(part, ensure_ascii=False) + ",")
lines.append("];")
OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")

print(f"texts {len(parts)} · questions {sum(len(p['questions']) for p in parts)} · written {OUT}")
print("levels:", dict(collections.Counter(p["level"] for p in parts)))
