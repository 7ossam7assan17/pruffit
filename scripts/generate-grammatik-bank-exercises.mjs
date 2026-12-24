// Puts the grammar bank the app already shows on /grammatik into the exercises
// table, five questions per card, grouped by level and rule.
import fs from "node:fs";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const quelle = flag("--quelle") ?? "/tmp/gb.cjs";
const out = flag("--out") ?? "/tmp/gb-rows.json";
const PRO_ZEILE = 5;

const { GRAMMATIK_BANK } = await import(quelle);

const gruppen = new Map();
for (const frage of GRAMMATIK_BANK) {
  const key = `${frage.level}|${frage.regel}`;
  if (!gruppen.has(key)) gruppen.set(key, []);
  gruppen.get(key).push(frage);
}

const rows = [];
for (const [key, fragen] of [...gruppen.entries()].sort()) {
  const [level] = key.split("|");
  for (let i = 0; i < fragen.length; i += PRO_ZEILE) {
    const block = fragen.slice(i, i + PRO_ZEILE);
    if (block.length < 3) continue;
    rows.push({
      level,
      section: "grammatik",
      part: Math.floor(i / PRO_ZEILE) + 1,
      title: "Was passt in die Lücke?",
      payload: {
        items: block.map((frage) => ({
          question: frage.frage,
          options: frage.options,
          correctIndex: frage.correctIndex,
          explanation_ar: frage.erklaerung_ar,
        })),
      },
      published: true,
      position: i / PRO_ZEILE + 1,
      created_by: "grammatik-bank",
    });
  }
}

fs.writeFileSync(out, JSON.stringify(rows));
console.log(
  JSON.stringify({
    rows: rows.length,
    questions: rows.reduce((sum, row) => sum + row.payload.items.length, 0),
    file: out,
  }),
);
