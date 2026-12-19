"""Record a listening text with as few TTS requests as possible.

The app route accepts a two-speaker dialogue in ONE request when the text is at
most 600 characters, so a whole question-and-answer exchange costs one request
instead of one per turn. That is the difference between ~10 requests a day and
~30 texts a day inside the free quota.

Usage:
    python3 scripts/record_multispeaker.py --queue queue.json --output rec_ms \
        --only gb2-h-b2-01 [--max-requests 8] [--dry-run]

Every chunk is cached under <output>/chunks, so a run that stops on a 429 picks
up where it left off. The finished recording is <output>/<name>.wav; it is never
published here.
"""
import argparse
import hashlib
import io
import json
import pathlib
import re
import sys
import time
import urllib.error
import urllib.request
import wave

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from record_extra import VOICES, pcm  # noqa: E402

TURN = re.compile(r'(?:^|[ \n])(' + '|'.join(map(re.escape, VOICES)) + r'): ')
MAX_CHARS = 560          # the route hard-caps at 600; leave room for the label text
GAP_SECONDS = 0.25


def turns_of(transcript):
    """[(speaker name or None, line), ...] — None when the text is a monologue."""
    matches = list(TURN.finditer(transcript))
    if not matches or matches[0].start() != 0:
        return [(None, transcript.strip())]
    out = []
    for i, m in enumerate(matches):
        end = matches[i + 1].start() if i + 1 < len(matches) else len(transcript)
        out.append((m.group(1), transcript[m.end():end].strip()))
    return out


def split_long(name, line, limit):
    """Break one speaker's long line into pieces that still fit a single request."""
    pieces, rest = [], line.strip()
    while len(rest) > limit:
        cut = max((m.end() for m in re.finditer(r'[.!?]\s+', rest[:limit])), default=0)
        if not cut:
            cut = max(rest.rfind(', ', 0, limit), rest.rfind(' ', 0, limit))
        if cut <= 0:
            cut = limit
        pieces.append(rest[:cut].strip())
        rest = rest[cut:].strip()
    if rest:
        pieces.append(rest)
    return [(name, piece) for piece in pieces]


def chunk(turns):
    """Group consecutive turns into requests of at most MAX_CHARS characters."""
    chunks, current = [], []
    expanded = []
    for name, line in turns:
        label = len(name) + 2 if name else 0
        if len(line) + label > MAX_CHARS - 10:
            expanded.extend(split_long(name, line, MAX_CHARS - label - 10))
        else:
            expanded.append((name, line))
    for name, line in expanded:
        trial = current + [(name, line)]
        size = len(" ".join(f"{n}: {l}" if n else l for n, l in trial))
        if current and size > MAX_CHARS:
            chunks.append(current)
            current = [(name, line)]
        else:
            current = trial
    if current:
        chunks.append(current)
    return chunks


def speak(chunk_turns, endpoint, model=None):
    names = [n for n, _ in chunk_turns if n]
    text = " ".join(f"{n}: {l}" if n else l for n, l in chunk_turns)
    payload = {"text": text}
    if len(set(names)) == 2:
        payload["speakers"] = [{"name": n, "voice": VOICES[n]} for n in dict.fromkeys(names)]
    elif len(set(names)) == 1:
        payload["voice"] = VOICES[names[0]]
    else:
        payload["voice"] = "Kore"
    if model:
        payload["model"] = model
    req = urllib.request.Request(endpoint, data=json.dumps(payload).encode(),
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=90) as response:
        return response.headers.get("X-Speech-Model"), response.read()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--queue", required=True, type=pathlib.Path)
    ap.add_argument("--output", required=True, type=pathlib.Path)
    ap.add_argument("--only", default="")
    ap.add_argument("--max-requests", type=int, default=0)
    ap.add_argument("--endpoint", default="https://pruffit.vercel.app/api/tts")
    ap.add_argument("--wait", type=float, default=30.0)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    queue = json.loads(args.queue.read_text())
    wanted = [row for row in queue if not args.only or pathlib.Path(row["src"]).stem in args.only.split(",")]
    args.output.mkdir(parents=True, exist_ok=True)
    cache = args.output / "chunks"
    cache.mkdir(parents=True, exist_ok=True)
    made = 0
    results = []

    for row in wanted:
        name = pathlib.Path(row["src"]).stem
        chunks = chunk(turns_of(row["transcript"]))
        print(f"{name}: {len(chunks)} request(s)", flush=True)
        if args.dry_run:
            for i, c in enumerate(chunks, 1):
                print(f"  {i}: {len(' '.join(l for _, l in c))} chars, speakers={sorted({n for n, _ in c if n})}")
            continue
        frames, rate, ok = [], None, True
        for index, chunk_turns in enumerate(chunks, 1):
            key = hashlib.sha256(json.dumps(chunk_turns, ensure_ascii=False).encode()).hexdigest()[:16]
            clip = cache / f"{name}-{index:02d}-{key}.wav"
            if clip.exists():
                body = clip.read_bytes()
            else:
                if args.max_requests and made >= args.max_requests:
                    print(f"STOP quota budget reached before {name} chunk {index}", flush=True)
                    results.append((name, "pending"))
                    ok = False
                    break
                body = None
                for attempt in range(4):
                    try:
                        _model, body = speak(chunk_turns, args.endpoint)
                        made += 1
                        pcm(body)
                        clip.write_bytes(body)
                        break
                    except urllib.error.HTTPError as e:
                        print(f"  HTTP {e.code} on {name} chunk {index}", flush=True)
                        if e.code == 429:
                            time.sleep(args.wait)
                            continue
                        body = None
                        break
                    except (OSError, ValueError, wave.Error) as e:
                        print(f"  {e} on {name} chunk {index}", flush=True)
                        body = None
                        time.sleep(3)
                if body is None:
                    results.append((name, "failed"))
                    ok = False
                    break
            clip_rate, raw = pcm(body)
            if rate and rate != clip_rate:
                print(f"FAIL {name}: sampling rate changed", flush=True)
                ok = False
                break
            rate = clip_rate
            if frames:
                frames.append(b"\0" * (2 * int(rate * GAP_SECONDS)))
            frames.append(raw)
        if ok and rate:
            dest = args.output / f"{name}.wav"
            with wave.open(str(dest), "wb") as f:
                f.setparams((1, 2, rate, 0, "NONE", "not compressed"))
                f.writeframes(b"".join(frames))
            print(dest, flush=True)
            results.append((name, "done"))

    print(json.dumps({"requests": made, "results": results}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
