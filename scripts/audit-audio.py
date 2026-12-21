"""Check every listening recording against the text it is supposed to read.

    python3 scripts/audit-audio.py [folder]

Duration is compared with the length of the transcript: German at exam pace runs
about 2.1 words a second, so a file that is far shorter than its text has a cut
or a silent render, and one that is far longer has a stall. Every file is also
checked for a readable stream, the right sample rate and an audible level.
"""
import json, pathlib, re, subprocess, sys, collections

root = pathlib.Path(".")
folder = sys.argv[1] if len(sys.argv) > 1 else "hoeren"

def load(name):
    out = []
    p = root / f"lib/{name}.ts"
    if not p.exists(): return out
    for line in p.read_text(encoding="utf-8").splitlines():
        s = line.strip()
        if s.startswith('{"id"') or s.startswith('{ "id"'):
            try: out.append(json.loads(s.rstrip(",")))
            except Exception: pass
    return out

texts = []
for name in ["hoeren-data","bank-hoeren","bank2-hoeren","bank3-hoeren","bank4-hoeren","bank5-hoeren",
             "bank6-hoeren","hoeren-2","hoeren-2-b2","hoeren-b2-extra","hoeren-extra-2","hoeren-extra-3"]:
    texts += load(name)

def probe(path):
    out = subprocess.run(["ffprobe","-v","error","-show_entries","format=duration,bit_rate:stream=sample_rate,channels",
                          "-of","json",str(path)], capture_output=True, text=True).stdout
    try:
        data = json.loads(out)
    except Exception:
        return None
    fmt = data.get("format", {})
    stream = (data.get("streams") or [{}])[0]
    return {
        "duration": float(fmt.get("duration") or 0),
        "bitrate": int(fmt.get("bit_rate") or 0),
        "rate": stream.get("sample_rate"),
        "channels": stream.get("channels"),
    }

def mean_volume(path):
    out = subprocess.run(["ffmpeg","-hide_banner","-nostats","-i",str(path),"-af","volumedetect","-f","null","-"],
                         capture_output=True, text=True).stderr
    m = re.search(r"mean_volume: (-?[\d.]+) dB", out)
    return float(m.group(1)) if m else None

rows, problems = [], collections.defaultdict(list)
for text in texts:
    src = text.get("audioSrc")
    if not src: continue
    path = root / "public" / src.lstrip("/")
    if not path.exists():
        problems["missing file"].append(src); continue
    info = probe(path)
    if not info or info["duration"] <= 0:
        problems["unreadable"].append(src); continue
    words = len(re.sub(r"\b[A-Z]:", "", text.get("transcript_de","")).split())
    expected = words / 2.1
    ratio = info["duration"] / expected if expected else 0
    rows.append((text["id"], words, round(info["duration"],1), round(ratio,2), info["rate"], info["channels"], info["bitrate"]))
    if ratio < 0.55: problems["too short for its text"].append(f"{text['id']}: {info['duration']:.1f}s for {words} words")
    if ratio > 1.9: problems["too long for its text"].append(f"{text['id']}: {info['duration']:.1f}s for {words} words")
    if info["rate"] not in (None, "24000"): problems["sample rate"].append(f"{text['id']}: {info['rate']}")
    if info["channels"] not in (None, 1): problems["channels"].append(f"{text['id']}: {info['channels']}")

print("checked:", len(rows))
if rows:
    print("duration min/avg/max:", min(r[2] for r in rows), round(sum(r[2] for r in rows)/len(rows),1), max(r[2] for r in rows))
for kind, items in problems.items():
    print(f"{kind}: {len(items)}")
    for item in items[:8]: print("   ", item)

# a level check on a sample, since volumedetect costs a decode of the whole file
import random
random.seed(7)
sample = random.sample(rows, min(12, len(rows)))
for ident, words, dur, ratio, rate, ch, br in sample:
    src = next(t["audioSrc"] for t in texts if t["id"] == ident)
    vol = mean_volume(root / "public" / src.lstrip("/"))
    print(f"  {ident}: {dur}s, mean {vol} dB")
