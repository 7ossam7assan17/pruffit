"""Check a Gemini batch delivered as one CSV before it can be imported.

    python3 scripts/check-batch-csv.py <file.csv>

Prints a report and exits non-zero when a row breaks a rule. The rules are the
ones the prompt asked for, in the same order: shape, per-text counts, letter
spread, answer length, German, Arabic, reference, and repetition.
"""
import collections
import csv
import re
import sys

AR = re.compile(r"[\u0600-\u06FF]")
LATIN = re.compile(r"[A-Za-zÄÖÜäöüß]")
GERMAN_BAD = re.compile(r"[^A-Za-zÀ-ÿ0-9\s.,!?;:'\"()\-–—/%&@+=*…„“”‚‘’]")

src = sys.argv[1] if len(sys.argv) > 1 else "/downloads/file-0ee0c02f.csv"
rows = list(csv.DictReader(open(src, encoding="utf-8-sig")))

problems = collections.defaultdict(list)
fixable = []

def add(kind, row, note):
    problems[kind].append(f"{row.get('text_id','?')}#{row.get('question_no','?')}: {note}")

# ---- shape -----------------------------------------------------------------
need = ["text_id","level","part","title_ar","text_de","instruction_ar","question_no","qtype","question",
        "option_a","option_b","option_c","correct_letter","explanation_ar","reference"]
missing = [c for c in need if rows and c not in rows[0]]
if missing:
    print("missing columns:", missing)
    sys.exit(2)

for row in rows:
    for col in ("text_id","level","part","title_ar","text_de","instruction_ar","question_no","qtype","question","explanation_ar","reference"):
        if not row[col].strip():
            add("empty cell", row, col)
    if row["level"] not in {"A1","A2","B1","B2"}:
        add("level", row, row["level"])
    if row["qtype"] not in {"tf","mc"}:
        add("qtype", row, row["qtype"])

# ---- one block per text ----------------------------------------------------
texts = collections.OrderedDict()
for row in rows:
    texts.setdefault(row["text_id"], []).append(row)

for tid, block in texts.items():
    if len(block) != 5:
        add("questions per text", block[0], f"{len(block)} questions")
    numbers = [int(r["question_no"]) for r in block]
    if numbers != list(range(1, len(block) + 1)):
        add("question numbering", block[0], str(numbers))
    if len({r["text_de"] for r in block}) != 1:
        add("text repeats", block[0], "text_de differs inside one text")
    if len({r["title_ar"] for r in block}) != 1:
        add("title repeats", block[0], "title_ar differs inside one text")
    if len({r["instruction_ar"] for r in block}) != 1:
        add("instruction", block[0], "instruction_ar differs inside one text")
    if len({r["reference"] for r in block}) != 1:
        add("reference", block[0], "reference differs inside one text")
    words = len(block[0]["text_de"].split())
    low, high = {"A1": (50, 120), "A2": (50, 130), "B1": (100, 200), "B2": (140, 250)}[block[0]["level"]]
    if not low <= words <= high:
        add("text length", block[0], f"{words} words, expected {low}-{high}")

# ---- options ---------------------------------------------------------------
for row in rows:
    qtype = row["qtype"]
    a, b, c = row["option_a"].strip(), row["option_b"].strip(), row["option_c"].strip()
    letter = row["correct_letter"].strip().lower()
    if qtype == "tf":
        if a.lower() != "richtig" or b.lower() != "falsch":
            add("tf options", row, f"{a!r}/{b!r}")
        if c:
            add("tf options", row, "option_c is not empty")
        if letter not in {"a","b"}:
            add("tf answer", row, letter)
    else:
        if not a or not b or not c:
            add("mc options", row, "an option is empty")
        if letter not in {"a","b","c"}:
            add("mc answer", row, letter)
        if len({a,b,c}) != 3:
            add("mc options", row, "duplicate options")
    if letter in {"a","b","c"}:
        chosen = {"a": a, "b": b, "c": c}[letter]
        wrong = [o for k, o in (("a",a),("b",b),("c",c)) if k != letter and o]
        if chosen and wrong:
            long_wrong = max(len(o) for o in wrong)
            short_wrong = min(len(o) for o in wrong)
            if len(chosen) > long_wrong * 1.15 + 1:
                add("answer length", row, f"correct {len(chosen)} chars vs longest wrong {long_wrong}")
            if len(chosen) < short_wrong * 0.70 - 1:
                add("answer length", row, f"correct {len(chosen)} chars vs shortest wrong {short_wrong}")

# ---- language --------------------------------------------------------------
for row in rows:
    text = row["text_de"]
    if AR.search(text):
        add("german", row, "Arabic inside the German text")
    bad = GERMAN_BAD.findall(text)
    if bad:
        add("german", row, f"unexpected characters {set(bad)}")
    if text != text.strip() or "  " in text:
        add("german", row, "double space or padding")
    # German words inside an Arabic sentence are fine when they are the exam's own
    # terms: Richtig / Falsch in brackets, a level, or the exam's name.
    for cell, label in ((row["title_ar"], "title_ar"), (row["explanation_ar"], "explanation_ar"),
                        (row["instruction_ar"], "instruction_ar")):
        stripped = re.sub(r"\((?:Richtig|Falsch|richtig|falsch)\)", "", cell)
        stripped = re.sub(r"\b(?:Goethe|Teil|A1|A2|B1|B2)\b", "", stripped)
        if LATIN.search(stripped):
            add("arabic", row, f"Latin letters inside {label}: {LATIN.findall(stripped)[:6]}")
    if not AR.search(row["title_ar"]):
        add("arabic", row, "title_ar is not Arabic")
    if not AR.search(row["explanation_ar"]):
        add("arabic", row, "explanation_ar is not Arabic")
    if len(row["explanation_ar"].split()) < 4:
        add("arabic", row, "explanation too short")
    for opt in (row["option_a"], row["option_b"], row["option_c"]):
        if AR.search(opt):
            add("german", row, "Arabic inside an option")
    if row["qtype"] == "tf" and LATIN.search(row["question"]) is None and not AR.search(row["question"]):
        pass

# ---- repetition ------------------------------------------------------------
seen = {}
for row in rows:
    key = re.sub(r"\W+", " ", row["question"].lower()).strip()
    if key in seen:
        add("duplicate question", row, f"same as {seen[key]}")
    seen[key] = f"{row['text_id']}#{row['question_no']}"

text_seen = {}
for tid, block in texts.items():
    key = re.sub(r"\W+", " ", block[0]["text_de"].lower()).strip()[:200]
    if key in text_seen:
        add("duplicate text", block[0], f"same opening as {text_seen[key]}")
    text_seen[key] = tid

titles = collections.Counter(t["title_ar"].strip() for t in (b[0] for b in texts.values()))
for title, count in titles.items():
    if count > 1:
        problems["duplicate title"].append(f"{title} x{count}")

# ---- letters ---------------------------------------------------------------
letters = collections.Counter(r["correct_letter"].strip().lower() for r in rows if r["qtype"] == "mc")
total_mc = sum(letters.values())
spread = {k: round(v * 100 / total_mc) for k, v in sorted(letters.items())}
if letters.get("a", 0) > total_mc * 0.40:
    problems["letter spread"].append(f"a is {spread['a']}% of the multiple-choice answers")
tf = collections.Counter(r["correct_letter"].strip().lower() for r in rows if r["qtype"] == "tf")
tf_total = sum(tf.values()) or 1
if abs(tf.get("a",0) - tf.get("b",0)) > tf_total * 0.35:
    problems["letter spread"].append(f"true/false answers are {dict(tf)}")

# ---- report ----------------------------------------------------------------
print(f"rows {len(rows)} · texts {len(texts)} · mc {total_mc} · tf {tf_total}")
print("letter spread (mc):", spread, "| tf:", dict(tf))
print("levels:", dict(collections.Counter(r['level'] for r in rows)))
failed = 0
for kind, items in sorted(problems.items(), key=lambda kv: -len(kv[1])):
    failed += len(items)
    print(f"\n{kind}: {len(items)}")
    for item in items[:8]:
        print("   ", item)
print(f"\nTOTAL problems: {failed}")
sys.exit(1 if failed else 0)
