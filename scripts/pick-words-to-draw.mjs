// Which words deserve a drawing first: the ones a student meets most often in
// the platform's own German, weighted towards the lower levels, and only words
// that have no drawing yet.
import { buildSync } from "esbuild";
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const out = join(mkdtempSync(join(tmpdir(), "pick-")), "cards.mjs");
buildSync({ entryPoints: ["lib/wortbilder-data.ts"], bundle: true, platform: "node", format: "esm", outfile: out, logLevel: "silent" });
const { ALL_WORTBILDER } = await import(pathToFileURL(out).href);

// Every German string in the data files is a place a student meets a word.
const corpus = readdirSync("lib")
  .filter((name) => name.endsWith(".ts"))
  .map((name) => readFileSync(`lib/${name}`, "utf8"))
  .join("\n")
  .toLowerCase();

const LEVEL_WEIGHT = { A1: 1, A2: 0.8, B1: 0.6, B2: 0.4 };
// Everyday life and the exam weigh more than office paperwork. A word a student
// meets on a menu, a sign or a form comes before one from a tax letter.
const THEME_WEIGHT = {
  essen: 1, wohnen: 1, kleidung: 1, koerper: 1, haushalt: 1, einkaufen: 1, familie: 1, alltag: 1,
  verkehr: 0.9, gesundheit: 0.9, stadt: 0.85, arbeit: 0.85, schule: 0.85, telefon: 0.85, tiere: 0.8,
  reisen: 0.75, wetter: 0.75, sport: 0.7, natur: 0.7, medien: 0.7, beruf: 0.7,
  amt: 0.55, bank: 0.55, umwelt: 0.5,
};
// Words that name a thing you can draw come first; the rest stay emoji.
const NOT_DRAWABLE = /^(morgen|tag|woche|monat|jahr|stunde|minute|abend|nacht|treffen|gespraech|gespräch|gruss|gruß|fest|ort|miete|mensch|gast|art|teil|anfang|ende|artikel|gruppe|wort|frage|thema|text|beispiel|teil|zeit|arbeit|meinung|möglichkeit|grund|art|weise|seite|stelle|sache|situation|information|problem|idee|ziel|wert|kraft|ruhe|angst|freude|hilfe|antwort|lösung|vorteil|nachteil|unterschied|anfang|ende|mitte|hälfte|menge|zahl|preis|kosten|betrag|summe|rest|teil)$/i;
// Whole words only: "Ei" inside "Beispiel" is not the word Ei.
const count = (needle) => {
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return (corpus.match(new RegExp(`(^|[^a-zäöüß])${escaped}([^a-zäöüß]|$)`, "g")) ?? []).length;
};

// A picture card is for things you can draw, so the nouns come first.
const candidates = ALL_WORTBILDER
  .filter((card) => card.artikel && !NOT_DRAWABLE.test(card.wort) && !existsSync(`public/wortbilder/${card.icon}.svg`))
  .map((card) => {
    const lemma = card.wort.toLowerCase();
    const plural = (card.plural ?? "").toLowerCase();
    const seen = count(lemma) + (plural && plural !== "-" ? count(plural) : 0);
    const weight = (LEVEL_WEIGHT[card.niveau] ?? 0.3) * (THEME_WEIGHT[card.thema] ?? 0.5);
    return { card, seen, score: weight * 1000 + Math.min(seen, 200) };
  });

candidates.sort((a, b) => b.score - a.score || b.seen - a.seen);

// Spread across the levels the way a learner climbs them, instead of letting A1
// fill the whole list.
const QUOTA = { A1: 200, A2: 150, B1: 100, B2: 50 };
const chosen = [];
for (const level of ["A1", "A2", "B1", "B2"]) {
  chosen.push(...candidates.filter(({ card }) => card.niveau === level).slice(0, QUOTA[level]));
}
for (const candidate of candidates) {
  if (chosen.length >= 500) break;
  if (!chosen.includes(candidate)) chosen.push(candidate);
}

const picked = chosen.slice(0, 500).map(({ card, seen, score }, index) => ({
  rank: index + 1,
  id: card.id,
  wort: card.wort,
  artikel: card.artikel ?? null,
  arabisch: card.arabisch,
  niveau: card.niveau,
  thema: card.thema,
  seen,
  score: Math.round(score * 10) / 10,
}));

writeFileSync("/downloads/pruffit-words-to-draw.json", JSON.stringify(picked, null, 1));
const byLevel = picked.reduce((acc, word) => ({ ...acc, [word.niveau]: (acc[word.niveau] ?? 0) + 1 }), {});
console.log(JSON.stringify({ candidates: candidates.length, picked: picked.length, byLevel, top: picked.slice(0, 15).map((w) => `${w.wort} (${w.niveau}, ${w.seen})`) }, null, 1));
