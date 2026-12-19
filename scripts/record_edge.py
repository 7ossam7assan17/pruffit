"""Record listening texts with edge-tts (Microsoft neural German voices).

Free and without a quota, so the whole listening bank can be voiced in one go.
Dialogues get a different voice per speaker and the turns are joined with a
short pause; monologues use one voice.

    python3 scripts/record_edge.py --queue queue.json --output out_dir \
        [--only a,b] [--force] [--voice-map default]

Writes <output>/<name>.mp3 (24 kHz mono), never touching public/audio directly.
"""
import argparse
import asyncio
import json
import pathlib
import re
import subprocess
import sys
import tempfile

import edge_tts

VOICE_FOR = {
    # The two standard-German voices carry the platform: Christoph for a man,
    # Tanja for a woman. The Austrian and Swiss voices are characters only (the
    # neighbour, the colleague, the shop assistant), never the main narrator:
    # the exam speaks standard German and a learner should not get used to
    # anything else by accident.
    "Moderator": "de-DE-ChristophNeural",
    "Sprecher": "de-DE-ChristophNeural",
    "Herr Roth": "de-DE-ChristophNeural",
    "Moderatorin": "de-DE-TanjaNeural",
    "Sprecherin": "de-DE-TanjaNeural",
    "Frau Klein": "de-DE-TanjaNeural",
    "Kundin": "de-DE-TanjaNeural",
    "Mitarbeiterin": "de-DE-TanjaNeural",
    "Frau Aydin": "de-AT-IngridNeural",
    "Verkäuferin": "de-AT-IngridNeural",
    "Herr Böhm": "de-CH-JanNeural",
    "Frau Kessler": "de-CH-LeniNeural",
    "Nachbar": "de-AT-JonasNeural",
}
DEFAULT_VOICE = "de-DE-TanjaNeural"
NAMES = sorted(VOICE_FOR, key=len, reverse=True)
TURN = re.compile(r'(?:^|[ \n])(' + "|".join(map(re.escape, NAMES)) + r'): ')
RATE = "+0%"  # natural here; the platform applies its 0.9 rate at playback


def turns_of(transcript):
    matches = list(TURN.finditer(transcript))
    if not matches or matches[0].start() != 0:
        return [(None, transcript.strip())]
    out = []
    for i, m in enumerate(matches):
        end = matches[i + 1].start() if i + 1 < len(matches) else len(transcript)
        out.append((m.group(1), transcript[m.end():end].strip().replace("\n", " ")))
    return out


async def say(text, voice, dest, rate):
    communicate = edge_tts.Communicate(text, voice, rate=rate)
    await communicate.save(str(dest))


async def build(row, dest, rate, tmp):
    turns = turns_of(row["transcript"])
    parts = []
    for index, (name, line) in enumerate(turns):
        voice = VOICE_FOR.get(name, DEFAULT_VOICE)
        clip = tmp / f"{dest.stem}-{index:02d}.mp3"
        await say(line, voice, clip, rate)
        parts.append(clip)
    if len(parts) == 1:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(parts[0]),
                        "-ar", "24000", "-ac", "1", "-b:a", "48k", str(dest)], check=True)
        return len(parts)
    # one short silence between turns, so the voices do not run into each other
    silence = tmp / "gap.mp3"
    if not silence.exists():
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i",
                        "anullsrc=r=24000:cl=mono", "-t", "0.35", "-q:a", "9", str(silence)], check=True)
    listing = tmp / f"{dest.stem}.txt"
    lines = []
    for i, clip in enumerate(parts):
        lines.append(f"file '{clip}'")
        if i < len(parts) - 1:
            lines.append(f"file '{silence}'")
    listing.write_text("\n".join(lines))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0",
                    "-i", str(listing), "-ar", "24000", "-ac", "1", "-b:a", "48k", str(dest)], check=True)
    master(dest)
    return len(parts)


# Every new clip leaves with the same loudness treatment as the existing bank:
# -16 LUFS integrated, a -1.5 dB true-peak ceiling, and a small lift in the
# consonant band so speech stays clear on a phone speaker. Duration untouched.
MASTER_FILTER = ("highpass=f=70,equalizer=f=2600:width_type=q:w=1.4:g=2.5,"
                 "loudnorm=I=-16:TP=-1.5:LRA=11")


def master(path):
    tmp = path.with_suffix(".master.mp3")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(path),
                    "-af", MASTER_FILTER, "-ac", "1", "-ar", "24000", "-b:a", "48k", str(tmp)], check=True)
    tmp.replace(path)


async def main_async(args):
    queue = json.loads(args.queue.read_text())
    wanted = [row for row in queue if not args.only or pathlib.Path(row["src"]).stem in args.only.split(",")]
    args.output.mkdir(parents=True, exist_ok=True)
    done = []
    limit = asyncio.Semaphore(max(1, args.workers))

    async def one(row, tmp):
        name = pathlib.Path(row["src"]).stem
        dest = args.output / f"{name}.mp3"
        if dest.exists() and not args.force:
            return (name, "skipped")
        async with limit:
            try:
                count = await build(row, dest, args.rate, tmp)
                print(f"OK {name}: {count} turns -> {dest}", flush=True)
                return (name, f"ok ({count} turns)")
            except Exception as exc:  # noqa: BLE001 - one bad text must not stop the batch
                print(f"FAIL {name}: {exc}", flush=True)
                return (name, f"failed: {exc}")

    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = pathlib.Path(tmpdir)
        tasks = [one(row, tmp) for row in wanted]
        for coro in asyncio.as_completed(tasks):
            done.append(await coro)

    print(json.dumps({"recorded": sum(1 for _, s in done if s.startswith('ok')),
                      "failed": [n for n, s in done if s.startswith('failed')],
                      "skipped": [n for n, s in done if s == 'skipped']}, ensure_ascii=False))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--queue", required=True, type=pathlib.Path)
    ap.add_argument("--output", required=True, type=pathlib.Path)
    ap.add_argument("--only", default="")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--rate", default=RATE)
    ap.add_argument("--workers", type=int, default=1)
    args = ap.parse_args()
    asyncio.run(main_async(args))


if __name__ == "__main__":
    main()
