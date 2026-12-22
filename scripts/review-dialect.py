#!/usr/bin/env python3
"""List Arabic strings that still read as Egyptian dialect.

This is a review aid, not a gate: it prints the strings that contain any of the
markers below so a human can rewrite the sentence. Markers are the shapes the
conversion left behind — question particles, possessive prepositions, the
Egyptian future and negation, and the common colloquial vocabulary.

Usage: python3 scripts/review-dialect.py [file ...]
"""
import glob
import re
import sys

MARKERS = [
    "عندك", "عندي", "عنده", "عندها", "معاك", "معايا", "معانا", "إنت", "انتم", "إحنا",
    "كمان", "بص", "خلي", "اتفضل", "اتفضلي", "تعالى", "يلا", "طب", "شوف", "خد", "هات",
    "عايز", "عاوز", "محتاج", "ينفع", "ماشي", "طيب", "برضه", "لسه", "خلاص", "شوية",
    "حاجات", "حاجة", "كده", "زي", "قوي", "أوي", "أكتر", "كتير", "بكرة", "النهاردة",
    "امبارح", "بتاع", "بتاعة", "بتوع", "دول", "ده", "دي", "مش", "مفيش", "فيه",
    "عشان", "اللي", "بقى", "بقت", "هعمل", "هروح", "هيكون", "هتيجي", "هقول", "هاخد",
    "هتشوف", "هيجي", "هيبقى", "بتعمل", "بيقول", "بيروح", "بياخد", "بتاخد",
]
PATTERN = re.compile(rf"(?<![\u0621-\u064A])(?:{'|'.join(MARKERS)})(?![\u0621-\u064A])")


def main():
    paths = sys.argv[1:] or (
        sorted(glob.glob("lib/*.ts"))
        + sorted(glob.glob("app/**/*.tsx", recursive=True))
        + sorted(glob.glob("app/**/*.ts", recursive=True))
    )
    total = 0
    for path in paths:
        try:
            text = open(path, encoding="utf-8").read()
        except OSError:
            continue
        hits = []
        for m in re.finditer(r'"((?:[^"\\]|\\.)*)"', text):
            s = m.group(1)
            found = sorted({
                x.group(0)
                for x in PATTERN.finditer(s)
                # «(انتم)» is a conjugation label, not a sentence
                if not (s[x.start() - 1: x.start()] == "(" and s[x.end(): x.end() + 1] == ")")
            })
            if found:
                hits.append((found, s))
        if hits:
            total += len(hits)
            print(f"== {path} ({len(hits)})")
            for found, s in hits:
                print(f"  [{','.join(found)}] {s[:160]}")
    print(f"{total} strings to review")


if __name__ == "__main__":
    main()
