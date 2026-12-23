#!/usr/bin/env python3
"""Grammar pass over the Arabic platform strings.

The residue checker only asks "is this word Egyptian". This one asks "is the
sentence grammatical MSA", with rules that can be stated in one line each:

  plural  imperfect plural in ـوا where MSA needs ـون («يلعبوا» → «يلعبون»),
          except in the jussive/subjunctive after لم، أن، لن، كي، حتى، ل.
  dual    a dual verb written with ـان that is not a known word («يوروان»).
  order   «الاتنين»، «التلاتة» and the other Egyptian numerals.
  word    Egyptian function words the residue list does not carry: question
          words (إيه، فين، ليه، إزاي، كام، إمتى)، بس، عربيات، بلكونة، مكنة.

Usage: python3 scripts/check-grammar.py [--quiet]
Exit code 1 when anything is found.
"""
import glob
import re
import sys

AR = "\u0621-\u064A"
PLURAL = re.compile(rf"(?<![{AR}])(?:ي|ت|ن|أ)([{AR}]{{2,}})وا(?![{AR}])")
SUBJUNCTIVE = re.compile(rf"(?:^|[\s(«\"])(?:لم|أن|لن|كي|حتى|ل|إن)\s+$")
DUAL_VERB = re.compile(rf"(?<![{AR}])[يتنأ]([{AR}]{{2,}})ان(?![{AR}])")
NUMERALS = re.compile(rf"(?<![{AR}])(?:الاتنين|التلاتة|التنين|إتنين|اتنين|تلاتة|أربعطاشر|بتمانتاشر|حداشر|ستاشر)(?![{AR}])")
EGY_WORDS = re.compile(rf"(?<![{AR}])(?:إيه|فين|ليه|إزاي|كام|إمتى|أمال|بس|عربيات|بلكونة|مكنة|أوضة|بس)(?![{AR}])")
KNOWN_VERB = set("""
يكلفان يوروان يكونان يعملان يلعبان يذهبان يأتيان يستطيعان يقولان يفعلان
أنشأوا أداتان يتصان نيومان
""".split())


def load_dict(path):
    words = set()
    try:
        with open(path, encoding="utf-8", errors="ignore") as fh:
            next(fh, None)
            for line in fh:
                w = line.split("/")[0].strip()
                if w:
                    words.add(w)
    except OSError:
        pass
    return words


DIC = set()


def known(word):
    if word in DIC:
        return True
    for pre in ("", "ال", "و", "ب", "ل", "ف"):
        for suf in ("", "ة", "ات", "ون", "ين", "ان", "تين", "ها", "هم"):
            if word.startswith(pre) and word.endswith(suf) and len(word) > len(pre) + len(suf) + 1:
                core = word[len(pre): len(word) - len(suf)] if suf else word[len(pre):]
                if core in DIC:
                    return True
    return False


def strings(text):
    for m in re.finditer(r'"((?:[^"\\]|\\.)*)"', text):
        s = m.group(1)
        if re.search(rf"[{AR}]", s):
            yield s


def scan(path, text):
    hits = []
    for s in strings(text):
        for m in PLURAL.finditer(s):
            if SUBJUNCTIVE.search(s[: m.start()]) or known(m.group(0)) or m.group(0) in KNOWN_VERB:
                continue
            hits.append(("plural", m.group(0), s))
        for m in DUAL_VERB.finditer(s):
            if m.group(0) in KNOWN_VERB or known(m.group(0)):
                continue
            hits.append(("dual", m.group(0), s))
        for m in NUMERALS.finditer(s):
            hits.append(("numeral", m.group(0), s))
        for m in EGY_WORDS.finditer(s):
            # «إيه» is also the Arabic name of the letter E, inside «…» or a
            # spelled-out word like H-A-S-S-A-N.
            before = s[m.start() - 1] if m.start() else ""
            after = s[m.end()] if m.end() < len(s) else ""
            if m.group(0) == "إيه" and (before in "«-" or after in "»-"):
                continue
            hits.append(("word", m.group(0), s))
    return hits


def main():
    quiet = "--quiet" in sys.argv
    global DIC
    DIC = load_dict("/workspace/ar.dic")
    files = (
        sorted(glob.glob("lib/*.ts"))
        + sorted(glob.glob("app/**/*.tsx", recursive=True))
        + sorted(glob.glob("app/**/*.ts", recursive=True))
    )
    total = 0
    by_kind = {}
    for path in files:
        try:
            text = open(path, encoding="utf-8").read()
        except OSError:
            continue
        for kind, hit, s in scan(path, text):
            total += 1
            by_kind[kind] = by_kind.get(kind, 0) + 1
            if not quiet:
                print(f"{path} [{kind}] {hit!r} :: {s[:150]}")
    print(" ".join(f"{k}={v}" for k, v in sorted(by_kind.items())))
    print(f"{total} grammar findings")
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main())
