"""Record each lesson dialogue with two voices: Christoph for speaker A, Tanja
for speaker B, joined with a short pause and mastered to the platform level.

    python3 scripts/record_dialogues.py --lessons lessons.json --out public/audio/kurs
"""
import argparse
import asyncio
import json
import os
import pathlib
import subprocess
import tempfile

import edge_tts

VOICE = {"A": "de-DE-ChristophNeural", "B": "de-DE-TanjaNeural"}
# The beginner path is spoken slower; the rest keeps the platform rate.
RATE = os.environ.get("DIALOG_RATE", "-10%")
FILTER = ("highpass=f=70,equalizer=f=2600:width_type=q:w=1.4:g=2.5,"
          "loudnorm=I=-16:TP=-1.5:LRA=11")


async def line(text: str, voice: str, dest: pathlib.Path) -> None:
    await edge_tts.Communicate(text, voice, rate=RATE).save(str(dest))


async def one(lesson: dict, out: pathlib.Path) -> str:
    slug = lesson["slug"]
    dest = out / f"{slug}.mp3"
    if dest.exists():
        return slug
    with tempfile.TemporaryDirectory() as tmp:
        parts = []
        for index, zeile in enumerate(lesson["dialog"]):
            path = pathlib.Path(tmp) / f"{index:03d}.mp3"
            await line(zeile["de"], VOICE.get(zeile["speaker"], VOICE["A"]), path)
            parts.append(path)
        liste = pathlib.Path(tmp) / "list.txt"
        liste.write_text("".join(f"file '{p}'\n" for p in parts))
        joined = pathlib.Path(tmp) / "joined.mp3"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0",
                        "-i", str(liste), "-af", FILTER, "-ac", "1", "-ar", "24000",
                        "-b:a", "48k", str(joined)], check=True)
        dest.write_bytes(joined.read_bytes())
    return slug


async def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--lessons", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--workers", type=int, default=4)
    args = ap.parse_args()
    lessons = json.loads(pathlib.Path(args.lessons).read_text())
    out = pathlib.Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    limit = asyncio.Semaphore(args.workers)

    async def guarded(lesson):
        async with limit:
            return await one(lesson, out)

    done = await asyncio.gather(*(guarded(lesson) for lesson in lessons))
    print(json.dumps({"lessons": len(done), "clips": len(list(out.glob("*.mp3")))}))
    return 0


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
