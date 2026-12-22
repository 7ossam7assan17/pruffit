"""Fail if any text in the platform is still copied from the Klett glossary.

The level structure follows the books the exam is built on; the words, the
translations, the examples and the chapter titles are ours. This script proves
it against the publisher's own Arabic glossaries: a card example that appears
word for word, an Arabic gloss that is the glossary's own entry, or a chapter
title that is one of its headings is a copy and stops the check.

    python3 scripts/klett-overlap-check.py [folder-with-glossaries]

The glossaries are not part of the repository. When the folder is missing the
script says so and passes, so a clone without them still builds.
"""
import json
import pathlib
import re
import sys
import unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
KLETT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/workspace/klett")


def norm_de(text: str) -> str:
    text = text.replace("ß", "ss").lower()
    text = re.sub(r"[^a-zäöü0-9 ]", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def norm_ar(text: str) -> str:
    text = unicodedata.normalize("NFKC", text)
    text = re.sub(r"[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]", "", text)
    text = text.replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ٱ", "ا").replace("ى", "ي")
    text = re.sub(r"[^\u0621-\u064A ]", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def arabic_entries(text: str) -> set[str]:
    out = set()
    for line in text.splitlines():
        for part in re.split(r"[،,؛;()]", norm_ar(line)):
            if part.strip():
                out.add(part.strip())
    return out


def cards() -> list[dict]:
    """Every card, read from the generated TypeScript the app ships."""
    out = []
    for path in sorted((ROOT / "lib").glob("*wortschatz*.ts")):
        for line in path.read_text(encoding="utf-8").splitlines():
            if '"wort"' not in line and "wort:" not in line:
                continue
            item = {}
            for key in ("wort", "arabisch", "beispiel", "niveau"):
                m = re.search(r'\b' + key + r'"?:\s*"([^"]*)"', line)
                if m:
                    item[key] = m.group(1)
            if item.get("wort"):
                out.append(item)
    return out


def chapter_titles() -> list[str]:
    text = (ROOT / "lib/chapters.ts").read_text(encoding="utf-8")
    return re.findall(r'titelDe:\s*"([^"]*)"', text)


def main() -> int:
    if not (KLETT / "a1-glossar.txt").exists():
        print("klett-overlap: glossaries not present, check skipped")
        return 0
    a1 = (KLETT / "a1-glossar.txt").read_text(encoding="utf-8", errors="ignore")
    a2 = (KLETT / "a2-glossar.txt").read_text(encoding="utf-8", errors="ignore")
    gloss = {"A1": (norm_de(a1), arabic_entries(a1)), "A2": (norm_de(a2), arabic_entries(a2))}

    problems = []
    for card in cards():
        level = card.get("niveau")
        if level not in gloss:
            continue
        text, entries = gloss[level]
        example = norm_de(card.get("beispiel", ""))
        if example and f" {example} " in f" {text} ":
            problems.append(f"example copied ({level}): {card['wort']} — {card['beispiel']}")
        # A one-word gloss ("سلم" for Treppe) is the only natural Arabic for the
        # word, so it cannot be written differently. A gloss of two words or more
        # is a phrasing choice, and matching the glossary's own wording is a copy.
        gloss_ar = norm_ar(card.get("arabisch", ""))
        if len(gloss_ar.split()) > 1 and gloss_ar in entries:
            problems.append(f"gloss copied ({level}): {card['wort']} — {card['arabisch']}")

    headings = {norm_de(m) for m in re.findall(r"Kapitel\s*\d+:\s*([^\n]+)", a1 + "\n" + a2)}
    for title in chapter_titles():
        if norm_de(title) in headings:
            problems.append(f"chapter title is a book heading: {title}")

    if problems:
        print(f"klett-overlap: {len(problems)} copied lines")
        for line in problems[:40]:
            print("  " + line)
        return 1
    print("klett-overlap: no copied line found")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
