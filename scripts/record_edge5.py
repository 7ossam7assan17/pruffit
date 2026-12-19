"""Record a bank's listening texts with the platform's exam voices.

Christoph and Tanja at -10% (exam pace), mastered to -16 LUFS by record_edge's
master(), so the new clips match the rest of the bank and need no /api/tts call
at play time.
"""
import argparse
import asyncio
import importlib.util
import json
import pathlib
import sys

spec = importlib.util.spec_from_file_location("record_edge", "scripts/record_edge.py")
re_mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(re_mod)

MALE = "de-DE-ChristophNeural"
FEMALE = "de-DE-TanjaNeural"

VOICE_FOR = {
    "Moderator": MALE,
    "Moderatorin": FEMALE,
    "Frau Klein": FEMALE,
    "Herr Roth": MALE,
    "Frau Kessler": FEMALE,
    "Frau Aydin": FEMALE,
    "Herr Böhm": MALE,
    "Kundin": FEMALE,
    "Mitarbeiterin": FEMALE,
    "Verkäuferin": FEMALE,
    "Sprecher": MALE,
    "Sprecherin": FEMALE,
    "Kunde": MALE,
    "Mitarbeiter": MALE,
}

re_mod.VOICE_FOR = VOICE_FOR
re_mod.DEFAULT_VOICE = FEMALE
re_mod.RATE = "-10%"
re_mod.NAMES = sorted(VOICE_FOR, key=len, reverse=True)
re_mod.TURN = __import__("re").compile(r'(?:^|[ \n])(' + "|".join(map(__import__("re").escape, re_mod.NAMES)) + r'): ')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--queue", required=True, type=pathlib.Path)
    ap.add_argument("--output", required=True, type=pathlib.Path)
    ap.add_argument("--only", default="")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--workers", type=int, default=1)
    args = ap.parse_args()
    args.rate = re_mod.RATE
    asyncio.run(re_mod.main_async(args))


if __name__ == "__main__":
    main()
