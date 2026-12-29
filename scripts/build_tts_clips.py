"""Pre-record every fixed German line so a tap never waits for a server.

The runtime voice (/api/tts) takes about two seconds, which is felt as a lag on
the first tap. The lines the platform knows in advance — word examples, task
sentences — are recorded once here, stored as mp3 under public/audio/tts, and
listed in a manifest the browser reads. A line in the manifest plays instantly;
anything else still goes to /api/tts.

    python3 scripts/build_tts_clips.py --texts texts.json --out public/audio/tts
"""
import argparse
import os
import asyncio
import hashlib
import json
import pathlib
import subprocess

import edge_tts

CLIP_VERSION = os.environ.get("CLIP_VERSION", "4")
VOICE = "de-DE-ChristophNeural"
RATE = os.environ.get("CLIP_RATE", "-10%")
FILTER = ("silenceremove=start_periods=1:start_duration=0:start_threshold=-45dB,"
          "highpass=f=70,equalizer=f=2600:width_type=q:w=1.4:g=2.5,"
          "loudnorm=I=-16:TP=-1.5:LRA=11,"
          "silenceremove=stop_periods=-1:stop_duration=0.05:stop_threshold=-45dB,"
          "afade=t=in:st=0:d=0.015")


def key_for(text: str) -> str:
    # Short, stable, and identical in the browser: the first 16 hex of a sha1.
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:16]


async def one(text: str, out: pathlib.Path, limit: asyncio.Semaphore) -> str | None:
    name = key_for(text)
    dest = out / f"{name}.mp3"
    if dest.exists():
        return name
    async with limit:
        raw = out / f"{name}.raw.mp3"
        try:
            await edge_tts.Communicate(text, VOICE, rate=RATE).save(str(raw))
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(raw), "-af", FILTER,
                            "-ac", "1", "-ar", "24000", "-b:a", "48k", str(dest)], check=True)
            return name
        except Exception as exc:  # noqa: BLE001
            print("FAIL", name, exc, flush=True)
            return None
        finally:
            raw.unlink(missing_ok=True)


async def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--texts", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--workers", type=int, default=16)
    args = ap.parse_args()

    texts = json.loads(pathlib.Path(args.texts).read_text())
    out = pathlib.Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    limit = asyncio.Semaphore(args.workers)

    results = await asyncio.gather(*(one(t, out, limit) for t in texts))
    # Merge with whatever is already published: a run for one bank must not drop
    # the clips of the banks before it.
    manifest_path = out / "manifest.json"
    manifest = {}
    if manifest_path.exists():
        try:
            manifest = json.loads(manifest_path.read_text())
        except ValueError:
            manifest = {}
    # The files keep their names when they are re-cut, so the URL carries a
    # version: a phone that cached the old bytes fetches the new ones instead.
    manifest.update({key_for(t): f"/audio/tts/{key_for(t)}.mp3?v={CLIP_VERSION}" for t, key in zip(texts, results) if key})
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False))
    print(json.dumps({"texts": len(texts), "clips": len(manifest)}))
    return 0


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
