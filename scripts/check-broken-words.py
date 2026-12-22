#!/usr/bin/env python3
"""Find Arabic words that exist now but were never used before and are not in a
dictionary — the signature of a mechanical rewrite breaking a word.

Original vocabulary comes from the repository's first commit; the dictionary is
an Arabic hunspell word list (stems plus common affixes are tried).
"""
import re
import subprocess
import sys

TOKEN = re.compile(r"[\u0621-\u064A]{2,}")
DIACRITICS = re.compile(r"[\u064B-\u0652\u0670\u0640]")
PREFIX = ["", "ال", "و", "ب", "ل", "ف", "وال", "بال", "لل", "كال", "ي", "ت", "ن", "أ", "ا", "س", "م", "است", "يست", "تست", "نست"]
SUFFIX = ["", "ة", "ات", "ون", "ين", "ها", "هم", "هن", "كم", "نا", "ه", "ي", "ت", "وا", "تا", "تين", "ان"]


def norm(word):
    return DIACRITICS.sub("", word)


def load_dict(path):
    words = set()
    with open(path, encoding="utf-8", errors="ignore") as fh:
        next(fh, None)
        for line in fh:
            w = line.split("/")[0].strip()
            if w:
                words.add(norm(w))
    return words


def vocab(text):
    return {norm(t) for t in TOKEN.findall(text)}


def repo_files():
    out = subprocess.run(["git", "ls-files", "*.ts", "*.tsx"], capture_output=True, text=True).stdout
    return [p for p in out.split() if p]


def main():
    dic = load_dict(sys.argv[1])
    base = subprocess.run(["git", "log", "--format=%h", "--reverse"], capture_output=True, text=True).stdout.split()[0]
    files = repo_files()
    old = set()
    for path in files:
        try:
            blob = subprocess.run(["git", "show", f"{base}:{path}"], capture_output=True, text=True).stdout
        except Exception:
            continue
        old |= vocab(blob)
    new = set()
    for path in files:
        try:
            new |= vocab(open(path, encoding="utf-8").read())
        except OSError:
            continue
    suspicious = []
    for w in sorted(new - old):
        if w in dic:
            continue
        ok = False
        for prefix in PREFIX:
            if ok:
                break
            if w.startswith(prefix) and len(w) > len(prefix) + 2:
                stem = w[len(prefix):]
                for suffix in SUFFIX:
                    if suffix and not stem.endswith(suffix):
                        continue
                    core = stem[: len(stem) - len(suffix)] if suffix else stem
                    if core in dic or core in old:
                        ok = True
                        break
        if ok:
            continue
        suspicious.append(w)
    print(f"{len(suspicious)} words not in the original repo and not in the dictionary")
    print(" ".join(suspicious))
    return 1 if suspicious else 0


if __name__ == "__main__":
    sys.exit(main())
