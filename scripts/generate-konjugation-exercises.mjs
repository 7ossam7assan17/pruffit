// Verb-form drills from the conjugation tables the lessons already carry: the
// infinitive and the person are given, the answer is the form stored in the
// table. The two other options are other forms of the same verb, so the question
// cannot be answered from a different verb's pattern.
import fs from "node:fs";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const quelle = flag("--quelle") ?? "/tmp/konj.cjs";
const out = flag("--out") ?? "/tmp/konj-rows.json";
const sample = Number(flag("--sample") ?? 0);

const { KONJUGATIONEN } = await import(quelle);

const PERSONEN = [
  ["ich", "ich"],
  ["du", "du"],
  ["er", "er/sie/es"],
  ["wir", "wir"],
  ["ihr", "ihr"],
  ["sie", "sie/Sie"],
];
const PRO_ZEILE = 5;
const gesehen = new Set();
const items = [];

for (const zeile of KONJUGATIONEN) {
  if (!zeile.level || !zeile.verb) continue;
  const formen = PERSONEN.map(([key]) => zeile[key]).filter(Boolean);
  if (new Set(formen).size < 2) continue;
  for (const [key, label] of PERSONEN) {
    const richtig = zeile[key];
    if (!richtig) continue;
    const andere = [...new Set(formen.filter((form) => form !== richtig))];
    if (andere.length < 2) continue;
    const a = andere[(zeile.verb.length + key.length) % andere.length];
    const b = andere[(zeile.verb.length * 3 + key.length + 1) % andere.length];
    if (!a || !b || a === b) continue;
    const frage = `${zeile.verb} — ${label} ___`;
    if (gesehen.has(frage)) continue;
    gesehen.add(frage);
    const options = [richtig, a, b];
    const start = (zeile.verb.length + key.length) % 3;
    const gemischt = [...options.slice(start), ...options.slice(0, start)];
    items.push({
      level: zeile.level,
      frage,
      options: gemischt,
      correctIndex: gemischt.indexOf(richtig),
      erklaerung_ar: `${zeile.verb} مع ${label} بتبقى ${richtig}.`,
    });
  }
}

const rows = [];
const proLevel = new Map();
for (const item of items) {
  if (!proLevel.has(item.level)) proLevel.set(item.level, []);
  proLevel.get(item.level).push(item);
}
for (const [level, liste] of [...proLevel.entries()].sort()) {
  for (let i = 0; i < liste.length; i += PRO_ZEILE) {
    const block = liste.slice(i, i + PRO_ZEILE);
    if (block.length < 3) continue;
    rows.push({
      level,
      section: "grammatik",
      part: Math.floor(i / PRO_ZEILE) + 1,
      title: "Welche Verbform passt?",
      payload: {
        items: block.map((item) => ({
          question: item.frage,
          options: item.options,
          correctIndex: item.correctIndex,
          explanation_ar: item.erklaerung_ar,
        })),
      },
      published: true,
      position: i / PRO_ZEILE + 1,
      created_by: "konjugation-generator",
    });
  }
}

if (sample > 0) {
  for (const row of rows.slice(0, sample)) {
    console.log(row.level, row.title);
    for (const item of row.payload.items) console.log("  ", item.question, "|", item.options.join(" / "), "|", item.correctIndex);
  }
} else {
  fs.writeFileSync(out, JSON.stringify(rows));
  const fragen = rows.reduce((sum, row) => sum + row.payload.items.length, 0);
  const proLevelCount = {};
  for (const row of rows) proLevelCount[row.level] = (proLevelCount[row.level] ?? 0) + row.payload.items.length;
  console.log(JSON.stringify({ rows: rows.length, questions: fragen, proLevelCount, file: out }));
}
