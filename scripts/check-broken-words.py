#!/usr/bin/env python3
"""Catch words the Arabic→fusha conversion broke.

Compares every replaced block of lines against the version it replaced. A word
counts as broken when the new text uses a token that
  * did not appear in the replaced text,
  * is not in the Arabic dictionary (stems plus common affixes are tried), and
  * is one or two edits away from a word of the replaced text — the signature of
    a prefix rule cutting into a stem («هادي» → «سادي», «بتاعك» → «تاعك»).

Latin tokens (German words, names) and numbers dropped from a replaced line are
reported too, since they must survive a rewrite untouched.

Usage: python3 scripts/check-broken-words.py /workspace/ar.dic [--base REV]
"""
import difflib
import re
import subprocess
import sys

AR = re.compile(r"[\u0621-\u064A]{3,}")
DIAC = re.compile(r"[\u064B-\u0652\u0670\u0640]")
LATIN = re.compile(r"[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß-]{1,}")
DIGITS = re.compile(r"\d+")
PREFIX = ["", "ال", "و", "ب", "ل", "ف", "وال", "بال", "لل", "كال", "ي", "ت", "ن", "أ", "ا", "س", "م", "است"]
SUFFIX = ["", "ة", "ات", "ون", "ين", "ها", "هم", "هن", "كم", "نا", "ه", "ي", "ت", "وا", "تا", "تين", "ان", "ًا"]


# Words checked by hand and confirmed correct MSA (or German loanwords the Arabic
# dictionary lacks). Each one was read in its sentence before being listed.
REVIEWED = {
    "آنا", "أغان", "إجازتها", "البابريكا", "البيجاما", "الجو", "الدم", "الرد", "الزر",
    "الصف", "الكوتشينة", "اليد", "بإكسل", "بطط", "بطيئا", "تالفة", "تستخدموهما", "ثان",
    "ثقته", "جده", "دمبل", "فالدورة", "فالضمير", "كحد", "كمقعد", "لفة", "للري", "مئتي",
    "معل", "ملو", "وبالدراجة", "ونص", "يراه", "ينظ", "يشغ", "أشغ", "أغي", "تشغ", "تغي", "واق", "واقية", "واقفة",
}


def norm(w):
    return DIAC.sub("", w)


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
    if a == b or abs(len(a) - len(b)) > limit:
        return False
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return prev[-1] <= limit


def changed_files(base):
    out = subprocess.run(["git", "diff", "--name-only", base, "HEAD", "--", "lib", "app"],
                         capture_output=True, text=True).stdout
    return [p for p in out.split() if p.endswith((".ts", ".tsx"))]


def main():
    dic = load_dict(sys.argv[1])
    base = sys.argv[sys.argv.index("--base") + 1] if "--base" in sys.argv else "ffe7524"
    broken, dropped_latin, dropped_nums = {}, {}, {}
    for path in changed_files(base):
        old = subprocess.run(["git", "show", f"{base}:{path}"], capture_output=True, text=True).stdout.splitlines()
        try:
            new = open(path, encoding="utf-8").read().splitlines()
        except OSError:
            continue
        matcher = difflib.SequenceMatcher(None, old, new, autojunk=False)
        for tag, i1, i2, j1, j2 in matcher.get_opcodes():
            if tag != "replace":
                continue
            o = norm(" ".join(old[i1:i2]))
            n = norm(" ".join(new[j1:j2]))
            ow = {norm(t) for t in AR.findall(o)}
            for t in AR.findall(n):
                w = norm(t)
                if w in ow or w in REVIEWED or in_dict(w, dic):
                    continue
                if any(near(w, x) for x in ow if abs(len(x) - len(w)) <= 2):
                    broken.setdefault(w, path)
        if (i2 - i1) != (j2 - j1):
            continue  # blocks that add or remove lines are content work, not rewrites
        for a, b in zip(old[i1:i2], new[j1:j2]):
            for t in set(LATIN.findall(a)) - set(LATIN.findall(b)):
                dropped_latin.setdefault(t, path)
            for t in set(DIGITS.findall(a)) - set(DIGITS.findall(b)):
                dropped_nums.setdefault(t, path)

    for title, items in (("broken words", broken), ("dropped latin tokens", dropped_latin), ("dropped numbers", dropped_nums)):
        print(f"{len(items)} {title}")
        if items:
            print("  " + " ".join(f"{w} ({p})" for w, p in sorted(items.items())[:80]))
    return 1 if (broken or dropped_latin or dropped_nums) else 0


if __name__ == "__main__":
    sys.exit(main())
