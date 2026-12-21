// Two things the audit found in the word banks:
//   1. nouns written with a lowercase first letter ("rechnung" beside "Rechnung"),
//   2. the same word twice because of that.
// This capitalises a noun that carries an article and drops the later copy of a
// word that is already there. Verbs and adjectives are left exactly as they are.
import { readFileSync, writeFileSync } from "node:fs";

const FILES = [
  "lib/bank-wortschatz.ts", "lib/bank2-wortschatz.ts", "lib/bank3-wortschatz.ts",
  "lib/bank4-wortschatz.ts", "lib/bank5-wortschatz.ts", "lib/bank6-wortschatz.ts",
  "lib/bank7-wortschatz.ts", "lib/bank8-wortschatz.ts",
  "lib/wortbilder-data.ts", "lib/wortbilder-extra.ts", "lib/wortbilder-extra-2.ts",
  "lib/wortbilder-haushalt-koerper.ts", "lib/wortbilder-kleidung.ts",
  "lib/wortbilder-natur-tiere.ts", "lib/wortbilder-stadt-umwelt-medien.ts",
];

const seen = new Set();
let capitalised = 0;
let dropped = 0;

for (const file of FILES) {
  const lines = readFileSync(file, "utf8").split("\n");
  const out = [];
  for (const line of lines) {
    if (!/wort:/.test(line) || !/\{/.test(line)) {
      out.push(line);
      continue;
    }
    const wortMatch = line.match(/(?:"wort"|wort):\s*"([^"]*)"/);
    if (!wortMatch) { out.push(line); continue; }
    let wort = wortMatch[1];
    const artikelMatch = line.match(/(?:"artikel"|artikel):\s*"([^"]*)"/);
    const artikel = artikelMatch ? artikelMatch[1] : "";

    if (artikel && /^[a-zäöüß]/.test(wort)) {
      const fixed = wort.charAt(0).toUpperCase() + wort.slice(1);
      line = line.replace(wortMatch[0], wortMatch[0].replace(wort, fixed));
      wort = fixed;
      capitalised += 1;
    }

    // Two cards for the same word are a duplicate only when they mean the same
    // thing; a word with two senses keeps both cards.
    const arabischMatch = line.match(/(?:"arabisch"|arabisch):\s*"([^"]*)"/);
    const key = `${wort.toLowerCase()}|${arabischMatch ? arabischMatch[1].trim() : ""}`;
    if (seen.has(key)) { dropped += 1; continue; }
    seen.add(key);
    out.push(line);
  }
  writeFileSync(file, out.join("\n"), "utf8");
}

console.log(JSON.stringify({ capitalised, dropped }));
