#!/usr/bin/env python3
"""Whole-string Egyptian-to-MSA rewrites for short Arabic literals.

Only the start of the string and a fixed set of function words are touched, so
German words, numbers and ids inside the string stay exactly as they are.
"""
import json
import re
import sys

RULES = [
    (re.compile(r"^ده\s+"), "هذا "),
    (re.compile(r"^دي\s+"), "هذه "),
    (re.compile(r"^دول\s+"), "هؤلاء "),
    (re.compile(r"^فيه\s+"), "يوجد "),
    (re.compile(r"^مفيش\s+"), "لا يوجد "),
    (re.compile(r"^إحنا\s+"), "نحن "),
    (re.compile(r"^احنا\s+"), "نحن "),
    (re.compile(r"^انت\s+"), "أنت "),
    (re.compile(r"^انتم\s+"), "أنتم "),
    (re.compile(r"^عشان\s+"), "لكي "),
    (re.compile(r"(?<![\u0621-\u064A])إحنا(?![\u0621-\u064A])"), "نحن"),
    (re.compile(r"(?<![\u0621-\u064A])احنا(?![\u0621-\u064A])"), "نحن"),
    (re.compile(r"([\u0621-\u064A]+ة)\s+اللي(?![\u0621-\u064A])"), r"\1 التي"),
    (re.compile(r"(?<![\u0621-\u064A])اللي(?![\u0621-\u064A])"), "الذي"),
]

LIT = re.compile(r'"((?:[^"\\]|\\.)*)"')


def fix(text):
    for rx, rep in RULES:
        text = rx.sub(rep, text)
    return text


def main():
    path = sys.argv[1]
    dry = "--dry-run" in sys.argv
    src = open(path, encoding="utf-8").read()
    patch = {}
    for s in LIT.findall(src):
        if not re.search(r"[\u0621-\u064A]", s):
            continue
        new = fix(s)
        if new != s:
            patch[s] = new
    if dry:
        for a, b in list(patch.items())[:40]:
            print("•", a, "\n  →", b)
    else:
        for a, b in patch.items():
            src = src.replace('"' + a + '"', '"' + b + '"')
        open(path, "w", encoding="utf-8").write(src)
    print(f"{len(patch)} strings")


if __name__ == "__main__":
    main()
