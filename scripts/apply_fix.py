import json
import pathlib
import random

root = pathlib.Path.home() / "pruffit"
data = json.loads(pathlib.Path("/downloads/file-c3a6f4a5.json").read_text(encoding="utf-8"))
levels = {row["id"]: row["niveau"] for row in data["levels"]}
emoji = dict(data["emoji"])

# Where the returned emoji still reads the letters instead of the meaning, the
# fix is made here rather than asking for another round.
OVERRIDES = {
    "Abdeckplane": "⛺",
    "Biolebensmittel": "🥗",
    "Dachdecker": "🔨",
    "Abflugbereich": "✈️",
    "Displayfolie": "📱",
    "Dienstsiegel": "📜",
    "Bankkarte": "💳",
    "EC-Karte": "💳",
    "Debitkarte": "💳",
    "Bordkarte": "✈️",
    "Bibliothekskarte": "📚",
    "Aufenthaltskarte": "🪪",
    "Abstellraum": "📦",
    "Aktenschrank": "🗄️",
    "Besenschrank": "🧹",
    "Ballungsraum": "🏙️",
    "Antragseingang": "📨",
}
emoji.update(OVERRIDES)

# --- rewrite the bank with the corrected levels
path = root / "lib/bank6-wortschatz.ts"
lines = path.read_text(encoding="utf-8").split("\n")
out = []
changed = 0
for line in lines:
    s = line.strip()
    if s.startswith("{") and '"id"' in s:
        trailing = s.endswith(",")
        body = s[:-1] if trailing else s
        row = json.loads(body)
        new = levels.get(row["id"])
        if new and new != row["niveau"]:
            row["niveau"] = new
            changed += 1
        out.append("  " + json.dumps(row, ensure_ascii=False) + ("," if trailing else ""))
    else:
        out.append(line)
path.write_text("\n".join(out), encoding="utf-8")
print("levels written:", changed)

# --- the word -> emoji map the card falls back to
entries = ",\n".join(
    f"  {json.dumps(word, ensure_ascii=False)}: {json.dumps(value, ensure_ascii=False)}"
    for word, value in sorted(emoji.items())
)
(root / "lib/wort-emoji-map.ts").write_text(
    "// One emoji per word, chosen for the word's meaning rather than its letters.\n"
    "// Checked before the keyword rules in wort-emoji.ts.\n"
    "export const WORD_EMOJI_MAP: Record<string, string> = {\n" + entries + ",\n};\n",
    encoding="utf-8",
)
print("emoji map entries:", len(emoji))

# --- eye check sample: 20 random words per level
bank = []
for line in path.read_text(encoding="utf-8").split("\n"):
    s = line.strip()
    if s.startswith("{") and '"id"' in s:
        if s.endswith(","):
            s = s[:-1]
        bank.append(json.loads(s))

random.seed(7)
report = {}
for level in ("A1", "A2", "B1", "B2"):
    words = [w for w in bank if w["niveau"] == level]
    sample = random.sample(words, min(20, len(words)))
    report[level] = [(w["wort"], emoji.get(w["wort"], "?")) for w in sample]
pathlib.Path("/tmp/review_sample.json").write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")
for level, rows in report.items():
    print(level, ", ".join(f"{w}{e}" for w, e in rows))
