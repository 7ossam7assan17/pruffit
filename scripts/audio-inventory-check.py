"""Compare the fixed German lines of every audio surface with the stored clips.

    node /tmp/inv.cjs > /tmp/inv.json && python3 scripts/audio-inventory-check.py /tmp/inv.json

A line counts as instant when its key is in public/audio/tts/manifest.json: the
browser then plays a file and never calls /api/tts. Anything listed under
"missing" has to be recorded with scripts/build_tts_clips.py.
"""
import hashlib
import json
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
manifest = json.loads((root / "public/audio/tts/manifest.json").read_text())


def key(text: str) -> str:
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:16]


def from_component(path: str, name: str) -> list[str]:
    src = (root / path).read_text(encoding="utf-8")
    block = re.search(r"const " + name + r"[^=]*=\s*\[(.*?)\n\];", src, re.S)
    return re.findall(r'de:\s*"([^"]+)"', block.group(1)) if block else []


def main() -> int:
    data = json.loads(pathlib.Path(sys.argv[1]).read_text()) if len(sys.argv) > 1 else json.load(sys.stdin)
    tafel = "app/kurs/[slug]/A1BasisTafel.tsx"
    src = (root / tafel).read_text(encoding="utf-8")
    letters = src.split("const PRONOMEN")[0].split("const BUCHSTABEN")[1]
    data["tafel_buchstaben"] = re.findall(r'"([A-ZÄÖÜß])",', letters)
    data["tafel_pronomen"] = from_component(tafel, "PRONOMEN")
    data["tafel_zahlen"] = from_component(tafel, "ZAHLEN")
    sprechen = (root / "app/sprechen/SprechenClient.tsx").read_text(encoding="utf-8")
    task = re.search(r'const TASK_DE =\s*\n?\s*"([^"]+)"', sprechen)
    data["sprechen_task"] = [task.group(1)] if task else []

    print(f"{'surface':22}{'unique':>8}{'stored':>8}{'missing':>8}")
    total = missing = 0
    gaps = {}
    for name, texts in data.items():
        unique = sorted({text.strip() for text in texts if text.strip()})
        gap = [text for text in unique if key(text) not in manifest]
        print(f"{name:22}{len(unique):>8}{len(unique) - len(gap):>8}{len(gap):>8}")
        total += len(unique)
        missing += len(gap)
        if gap:
            gaps[name] = gap
    print(f"{'TOTAL':22}{total:>8}{total - missing:>8}{missing:>8}")
    if gaps:
        pathlib.Path("/tmp/audio-missing.json").write_text(json.dumps(gaps, ensure_ascii=False))
        print("missing written to /tmp/audio-missing.json")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
