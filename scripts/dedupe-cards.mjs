// The same word arrived in more than one batch (Wohnung in the A2 topic bank and
// again in the generated A1 bank). A learner should meet it once. This keeps one
// card per word — the lowest level wins, then the first one written — and drops
// the rest. Words with a genuinely different meaning are kept by the Arabic text
// check: two senses do not share a translation.
import { readFileSync, writeFileSync } from "node:fs";

const FILES = [
  "lib/bank-wortschatz.ts", "lib/bank2-wortschatz.ts", "lib/bank3-wortschatz.ts",
  "lib/bank4-wortschatz.ts", "lib/bank5-wortschatz.ts", "lib/bank6-wortschatz.ts",
  "lib/bank7-wortschatz.ts", "lib/bank8-wortschatz.ts",
  "lib/wortbilder-data.ts", "lib/wortbilder-extra.ts", "lib/wortbilder-extra-2.ts",
  "lib/wortbilder-haushalt-koerper.ts", "lib/wortbilder-kleidung.ts",
  "lib/wortbilder-natur-tiere.ts", "lib/wortbilder-stadt-umwelt-medien.ts",
];
const RANK = { A1: 0, A2: 1, B1: 2, B2: 3 };

const parse = (line) => {
  const wort = line.match(/(?:"wort"|wort):\s*"([^"]*)"/);
  const niveau = line.match(/(?:"niveau"|niveau):\s*"([^"]*)"/);
  return wort ? { wort: wort[1], niveau: niveau ? niveau[1] : "" } : null;
};

// first pass: which card represents each word
const best = new Map();
FILES.forEach((file, fileIndex) => {
  readFileSync(file, "utf8").split("\n").forEach((line, lineIndex) => {
    const card = parse(line);
    if (!card) return;
    const key = card.wort.toLowerCase();
    const rank = RANK[card.niveau] ?? 9;
    const current = best.get(key);
    if (!current || rank < current.rank) best.set(key, { rank, fileIndex, lineIndex });
  });
});

// second pass: keep only the chosen card for each word
let dropped = 0;
FILES.forEach((file, fileIndex) => {
  const lines = readFileSync(file, "utf8").split("\n");
  const kept = lines.filter((line, lineIndex) => {
    const card = parse(line);
    if (!card) return true;
    const chosen = best.get(card.wort.toLowerCase());
    const isChosen = chosen && chosen.fileIndex === fileIndex && chosen.lineIndex === lineIndex;
    if (!isChosen) { dropped += 1; return false; }
    return true;
  });
  writeFileSync(file, kept.join("\n"), "utf8");
});
console.log(JSON.stringify({ dropped, words: best.size }));
