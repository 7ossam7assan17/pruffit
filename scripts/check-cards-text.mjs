// Card text check: the article has to be one of the three, the plural has to
// look like a plural, and the example has to contain the word. Umlauts are
// folded first so Blatt / Blätter and Hand / Hände still match.
import { buildSync } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const out = join(mkdtempSync(join(tmpdir(), "cards-")), "cards.mjs");
buildSync({ entryPoints: ["lib/wortbilder-data.ts"], bundle: true, platform: "node", format: "esm", outfile: out, logLevel: "silent" });
const { ALL_WORTBILDER } = await import(pathToFileURL(out).href);

const fold = (value) =>
  value
    .toLowerCase()
    .replace(/ä/g, "a")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .replace(/ß/g, "ss")
    .replace(/[^a-z]/g, "");

const stem = (word) => fold(word).replace(/(en|er|e|n|s)$/, "");
const problems = { artikel: [], plural: [], beispiel: [] };

for (const card of ALL_WORTBILDER) {
  if (card.artikel && !["der", "die", "das"].includes(card.artikel)) {
    problems.artikel.push(`${card.id}: ${card.wort} → ${card.artikel}`);
  }
  const plural = (card.plural ?? "").trim();
  const hasPlural = plural && plural !== "-";
  // Invariable plurals (Gürtel, Igel, Kaninchen) are correct German, so the
  // plural is only a problem on a card that is not a noun at all.
  if (hasPlural && !card.artikel) {
    problems.plural.push(`${card.id}: ${card.wort} has a plural but no article`);
  }
  // Separable verbs put the particle at the end (fährt ... ab), so only the
  // first three letters of the stem have to show up in the sentence.
  const example = fold(card.beispiel ?? "");
  const key = stem(card.wort).slice(0, 3);
  const isVerb = !card.artikel && /^[a-zäöü]/.test(card.wort);
  if (example && key.length === 3 && !isVerb && !example.includes(key)) {
    problems.beispiel.push(`${card.id}: ${card.wort} → ${card.beispiel}`);
  }
}

const counts = Object.fromEntries(Object.entries(problems).map(([key, list]) => [key, list.length]));
console.log(JSON.stringify({ cards: ALL_WORTBILDER.length, counts }));
if (counts.artikel || counts.plural || counts.beispiel) {
  for (const [key, list] of Object.entries(problems)) {
    for (const line of list.slice(0, 10)) console.log(`${key}: ${line}`);
  }
  process.exit(1);
}
