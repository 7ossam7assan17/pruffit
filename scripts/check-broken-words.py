#!/usr/bin/env python3
"""Catch words the Arabic→fusha conversion broke.

A word is "broken" when a changed line introduces a token that
  * is not in the Arabic dictionary, and
  * is one or two edits away from a word that was in the replaced line,
which is the signature of a prefix/suffix rule cutting into a stem
(«هادي» → «سادي», «هرمون» → «سرمون»).

The same pass checks that Latin tokens (German words, names) and numbers
survive a rewrite: anything dropped from a replaced line is reported.

Usage: python3 scripts/check-broken-words.py /workspace/ar.dic [--base REV]
"""
import re
import subprocess
import sys

AR = re.compile(r"[\u0621-\u064A]{2,}")
LATIN = re.compile(r"[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß-]{1,}")
DIGITS = re.compile(r"\d+")
DIACRITICS = re.compile(r"[\u064B-\u0652\u0670\u0640]")
PREFIX = ["", "ال", "و", "ب", "ل", "ف", "وال", "بال", "لل", "كال", "ي", "ت", "ن", "أ", "ا", "س", "م", "است"]
SUFFIX = ["", "ة", "ات", "ون", "ين", "ها", "هم", "هن", "كم", "نا", "ه", "ي", "ت", "وا", "تا", "تين", "ان", "ًا", "اً"]


def norm(w):
    return DIACRITICS.sub("", w)


def load_dict(path):
    words = set()
    with open(path, encoding="utf-8", errors="ignore") as fh:
        next(fh, None)
        for line in fh:
            w = norm(line.split("/")[0].strip())
            if w:
                words.add(w)
    return words


def in_dict(word, dic):
    if word in dic:
        return True
    for pre in PREFIX:
        if not word.startswith(pre) or len(word) <= len(pre) + 1:
            continue
        stem = word[len(pre):]
        for suf in SUFFIX:
            core = stem[: len(stem) - len(suf)] if suf else stem
            if len(core) > 2 and core in dic:
                return True
    return False


def near(a, b, limit=2):
    """True when two words differ by at most `limit` edits and are close in length."""
    if abs(len(a) - len(b)) > limit or a == b:
        return False
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return prev[-1] <= limit


def hunks(base):
    diff = subprocess.run(
        ["git", "diff", "-U0", base, "HEAD", "--", "lib", "app"],
        capture_output=True, text=True,
    ).stdout
    old, new = [], []
    for line in diff.splitlines():
        if line.startswith("---") or line.startswith("+++"):
            continue
        if line.startswith("-"):
            old.append(line[1:])
        elif line.startswith("+"):
            new.append(line[1:])
    return old, new


def main():
    dic = load_dict(sys.argv[1])
    base = sys.argv[sys.argv.index("--base") + 1] if "--base" in sys.argv else "ffe7524"
    old_lines, new_lines = hunks(base)
    old_words = {norm(t) for line in old_lines for t in AR.findall(line)}
    new_words = {norm(t) for line in new_lines for t in AR.findall(line)}
    old_latin = {t for line in old_lines for t in LATIN.findall(line)}
    new_latin = {t for line in new_lines for t in LATIN.findall(line)}
    old_nums = {t for line in old_lines for t in DIGITS.findall(line)}
    new_nums = {t for line in new_lines for t in DIGITS.findall(line)}

    broken = []
    for w in sorted(new_words - old_words):
        if in_dict(w, dic):
            continue
        if any(near(w, o) for o in old_words if abs(len(o) - len(w)) <= 2):
            broken.append(w)
    dropped_latin = sorted(old_latin - new_latin)
    dropped_nums = sorted(old_nums - new_nums)

    print(f"{len(broken)} broken words")
    if broken:
        print(" ".join(broken))
    print(f"{len(dropped_latin)} dropped latin tokens")
    if dropped_latin:
        print(" ".join(dropped_latin[:60]))
    print(f"{len(dropped_nums)} dropped numbers")
    if dropped_nums:
        print(" ".join(dropped_nums[:60]))
    return 1 if (broken or dropped_latin or dropped_nums) else 0


if __name__ == "__main__":
    sys.exit(main())
