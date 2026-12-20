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


bank6 = load_bank("bank6-wortschatz")
by_id = {w["id"]: w for w in bank6}
data = json.loads(pathlib.Path("/downloads/file-c3a6f4a5.json").read_text(encoding="utf-8"))

levels = data["levels"]
emoji = data["emoji"]

print("bank6 words:", len(bank6), "levels returned:", len(levels), "emoji:", len(emoji))

ids = [row["id"] for row in levels]
print("unique ids:", len(set(ids)))
unknown = [i for i in ids if i not in by_id]
missing = [i for i in by_id if i not in set(ids)]
print("unknown ids:", len(unknown), unknown[:5])
print("missing ids:", len(missing), missing[:5])
print("bad level values:", Counter(r["niveau"] for r in levels if r["niveau"] not in ("A1", "A2", "B1", "B2")))


def parts(word: str) -> int:
    # crude compound split: count capital letters inside the word (German compounds)
    inner = word[1:]
    return 1 + sum(1 for ch in inner if ch.isupper())


violations = []
changed = 0
for row in levels:
    word = by_id.get(row["id"])
    if not word:
        continue
    new = row["niveau"]
    old = word["niveau"]
    if new != old:
        changed += 1
    w = word["wort"]
    length = len(w)
    piece = parts(w)
    if new in ("A1", "A2") and (length > 15 or piece >= 3):
        violations.append((row["id"], w, old, new, f"{length} letters, {piece} parts"))

print("levels changed:", changed)
print("rule violations (long compound kept at A1/A2):", len(violations))
for v in violations[:20]:
    print("   ", v)

# distribution
print("new distribution:", Counter(r["niveau"] for r in levels))

# emoji checks
bad_emoji = []
for word, value in emoji.items():
    if not isinstance(value, str) or not value.strip():
        bad_emoji.append((word, "empty"))
        continue
    if len(value) > 6:
        bad_emoji.append((word, value))
print("emoji shape problems:", len(bad_emoji), bad_emoji[:5])

bank_words = {w["wort"] for w in bank6}
print("bank6 words without emoji:", len(bank_words - set(emoji)), sorted(bank_words - set(emoji))[:10])
print("emoji entries not in bank6 (other banks/base):", len(set(emoji) - bank_words))
