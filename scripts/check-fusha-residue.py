#!/usr/bin/env python3
"""Scan the Arabic strings on the platform for Egyptian-colloquial residue.

Two kinds of findings:
  * words: colloquial words that survived the conversion (word-boundary match).
  * grammar: patterns a mechanical conversion can break, e.g. «هذا» with a
    feminine noun, or a doubled definite article.

Usage: python3 scripts/check-fusha-residue.py [--quiet]
Exit code 1 when anything is found, so it can run in CI.
"""
import glob
import json
import re
import sys

WORDS = re.compile(
    r"(?<![\u0621-\u064A])("
    r"خالص|كده|دلوقتي|أوي|عشان|مفيش|حاجة|حاجات|جوه|بره|كارت|النهارده|امبارح|بكرة|"
    r"لسه|اديني|عايز|عايزة|بتاع|بتاعة|بتاعها|بتاعهم|مش|اللي|ده|دي|دول|تاني|"
    r"برضو|برضه|كمان|فلازم|يعني|بقى|بقت|بقوا|هتيجي|هأجي|عاوز|دح"
    r")(?![\u0621-\u064A])"
)
FEM_NOUNS = "صيغة|نهاية|أداة|درجة|كلمة|حالة|جملة|صفة|مقارنة|قاعدة|حاجة"
THIS_FEM = re.compile(r"هذا (" + FEM_NOUNS + ")")
DOUBLE_AL = re.compile(r"ال\s+ال(?![A-Za-z])")
ARABIC = re.compile(r"[\u0621-\u064A]")


def arabic_strings(obj):
    if isinstance(obj, str):
        if ARABIC.search(obj):
            yield obj
    elif isinstance(obj, list):
        for v in obj:
            yield from arabic_strings(v)
    elif isinstance(obj, dict):
        for v in obj.values():
            yield from arabic_strings(v)


def main():
    quiet = "--quiet" in sys.argv
    findings = []
    for path in sorted(glob.glob("lib/*.ts")) + sorted(glob.glob("app/**/*.tsx", recursive=True)):
        try:
            lines = open(path, encoding="utf-8").read().splitlines()
        except OSError:
            continue
        for no, line in enumerate(lines, 1):
            stripped = line.strip().rstrip(",")
            if stripped.startswith('{"id"'):
                try:
                    payload = json.loads(stripped)
                except ValueError:
                    payload = stripped
            else:
                payload = stripped
            for text in arabic_strings(payload):
                for pattern, kind in ((WORDS, "word"), (THIS_FEM, "grammar"), (DOUBLE_AL, "grammar")):
                    m = pattern.search(text)
                    if m:
                        findings.append((path, no, kind, m.group(0), text[:120]))
    for path, no, kind, hit, text in findings:
        if not quiet:
            print(f"{path}:{no} [{kind}] {hit!r} :: {text}")
    print(f"{len(findings)} findings")
    return 1 if findings else 0


if __name__ == "__main__":
    sys.exit(main())
