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
    r"(?<![\u0621-\u064A])(?:[وف])?("
    r"مش|كده|كدا|دلوقتي|أوي|عشان|مفيش|مافيش|حاجة|حاجات|جوه|بره|النهاردة|النهارده|"
    r"امبارح|بكرة|لسه|لسا|بتاع|بتاعة|بتوع|عايز|عايزة|عاوز|اللي|ده|دي|دول|برضو|برضه|"
    r"يعني|بقى|بقت|بقوا|خلاص|خالص|شوية|كتير|أكتر|اكتر|التخين|عزم|استنى|ميعاد|محتاج|"
    r"محتاجة|الجاي|بكتير|بدري|فلوس|عربية|أوضة|شنطة|الشنطة|كوباية|مكنة|التمن|لحد|ورا|"
    r"عادي|نضيف|نضيفة|دافي|دافية|بيضا|الصح|بعدين|فيه|طب|يلا|أهو|أهي|"
    r"اتنين|اتناشر|تلات|تلاتة|تمن|تمانية|حداشر|ستاشر|سبعتاشر|تمنتاشر|تلاتين|"
    r"كارت|الكارت|بيورو|موبايل|تليفون|باسوورد|باسورد|أونلاين|الأونلاين|كارنيه|"
    r"بيشتغل|بيشتغلوا|بياخد|بياخدوا|بتاخد|بيقول|بتقول|بيقولوا|بيعمل|بتعمل|بيروح|"
    r"بتروح|بيقدر|بتقدر|بيحب|بتحب|بيجيب|بتجيب|بيفضل|بتفضل|بيفضلوا|بيحضر|بتحضر|"
    r"بيحصل|بيعرف|بيشوف|بيرجع|بيسيب|بيقعد|بيخلص|بيبدأ|بيبقى|بيدخل|بيخرج|بيكلم|"
    r"بيساعد|بيوقف|بينام|بيلعب|بيطبخ|بيزور|بيسأل|بيقرأ|بيكتب|بيسمع|بيشرب|بيأكل|"
    r"بيلبس|بيفتح|بيقفل|بيدفع|بيبيع|بيشتري|بيستخدم|بتستخدم|بتسيب|بتترك|بتضم|بيضم|"
    r"بيتقابل|بيتكلم|بيتودي|بتتودي|بتتعلم|بتتشال|بيتبعت|بتتبعت|بتتطفي|بتتحط|بتوفر|"
    r"بيوفر|بيثري|بتجذب|بتقوي|بتخلي|ميزيدش|هيقول|هتقول|هيعمل|هتعمل|هيروح|هتروح|"
    r"هيجيب|هتجيب|هيبقى|هتبقى|هياخد|هتاخد|هيفضل|هتفضل|هيحضر|هتحضر|هيعدي|هتعدي|"
    r"هيخلص|هتخلص|هيبدأ|هتبدأ|هيتعمل|هيتحول|هتيجي|هتكون|هيكون|هيدفع|هتدفع|هيبعت|"
    r"هتبعت|هحضر|هنروح|هنسافر|هقعد|هستنى|هسيب|هشرح|هجيب|هعمل|هروح|هسأل|هستلم|"
    r"مكنش|مقدروش|ماكانش|مقدرتش|محصلش|مبقاش|مبيبقاش|اتحسنت|اتأجلت|اتقال"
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
