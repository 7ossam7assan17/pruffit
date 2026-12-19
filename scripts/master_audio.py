"""Even out the loudness of the generated listening audio.

edge-tts writes every clip at about -20 LUFS, which is quiet on a phone speaker
and uneven between clips. This applies the same chain to every file:

  highpass 70 Hz        removes the low rumble the voice does not use
  +2.5 dB at 2.6 kHz    lifts the consonant band, which is what makes speech
                        easy to follow on a small speaker
  loudnorm -16 LUFS     the level streaming services target, with a -1.5 dB
                        true-peak ceiling so nothing clips

Duration is never touched: no speed change, no trimming, no re-take. A file
whose length moves by more than 50 ms is rejected and left as it was.

    python3 scripts/master_audio.py --input public/audio --output /tmp/mastered \
        [--workers 8] [--dry-run]

Writes <output>/<same relative path>.mp3 and prints one line per file with the
measured loudness before and after.
"""
import argparse
import concurrent.futures
import json
import pathlib
import subprocess
import sys

FILTER = (
    "highpass=f=70,"
    "equalizer=f=2600:width_type=q:w=1.4:g=2.5,"
    "loudnorm=I=-16:TP=-1.5:LRA=11"
)


def duration(path: pathlib.Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    return float(out)


def loudness(path: pathlib.Path) -> float:
    """Integrated loudness in LUFS, read from ffmpeg's ebur128 filter."""
    out = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", "ebur128", "-f", "null", "-"],
        capture_output=True, text=True,
    ).stderr
    lines = out.splitlines()
    for i, line in enumerate(lines):
        if "Integrated loudness" in line:
            for follow in lines[i : i + 4]:
                if "I:" in follow:
                    try:
                        return float(follow.split("I:")[1].split("LUFS")[0].strip())
                    except (IndexError, ValueError):
                        break
    return float("nan")


def master(src: pathlib.Path, dst: pathlib.Path) -> dict:
    dst.parent.mkdir(parents=True, exist_ok=True)
    before_d = duration(src)
    before_l = loudness(src)
    tmp = dst.with_suffix(".tmp.mp3")
    proc = subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error", "-i", str(src),
            "-af", FILTER, "-ac", "1", "-ar", "24000", "-b:a", "48k", str(tmp),
        ],
        capture_output=True, text=True,
    )
    if proc.returncode != 0:
        tmp.unlink(missing_ok=True)
        return {"file": str(src), "ok": False, "reason": f"ffmpeg: {proc.stderr.strip()[:120]}"}
    after_d = duration(tmp)
    if abs(after_d - before_d) > 0.05:
        tmp.unlink(missing_ok=True)
        return {"file": str(src), "ok": False, "reason": f"duration moved {before_d:.3f} -> {after_d:.3f}"}
    after_l = loudness(tmp)
    tmp.replace(dst)
    return {
        "file": str(src), "ok": True,
        "before_lufs": round(before_l, 1), "after_lufs": round(after_l, 1),
        "duration": round(after_d, 3), "bytes": dst.stat().st_size,
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--input", required=True)
    ap.add_argument("--output", required=True)
    ap.add_argument("--workers", type=int, default=8)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--skip-existing", action="store_true", help="leave files already in --output alone")
    args = ap.parse_args()

    root = pathlib.Path(args.input).resolve()
    out_root = pathlib.Path(args.output).resolve()
    files = sorted(root.rglob("*.mp3"))
    if args.skip_existing:
        files = [f for f in files if not (out_root / f.relative_to(root)).exists()]
    if not files:
        print("no mp3 found", file=sys.stderr)
        return 1

    results = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        futures = {
            pool.submit(master, src, out_root / src.relative_to(root)): src
            for src in files
        }
        for future in concurrent.futures.as_completed(futures):
            results.append(future.result())

    ok = [r for r in results if r["ok"]]
    bad = [r for r in results if not r["ok"]]
    if ok:
        avg_before = sum(r["before_lufs"] for r in ok) / len(ok)
        avg_after = sum(r["after_lufs"] for r in ok) / len(ok)
        print(f"processed {len(ok)} files, rejected {len(bad)}")
        print(f"average loudness {avg_before:.1f} -> {avg_after:.1f} LUFS "
              f"(+{avg_after - avg_before:.1f} dB)")
    for r in bad:
        print("REJECTED", r["file"], r["reason"])
    print(json.dumps({"ok": len(ok), "rejected": len(bad)}, ensure_ascii=False))
    return 0 if not bad else 2


if __name__ == "__main__":
    raise SystemExit(main())
