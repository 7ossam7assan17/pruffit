// A number in the German example has to be the same number in the Arabic one.
// "650 Euro" with "٥٠٠" underneath is the kind of mistake a learner spots at once.
import { buildSync } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const out = join(mkdtempSync(join(tmpdir(), "numbers-")), "cards.mjs");
buildSync({ entryPoints: ["lib/wortbilder-data.ts"], bundle: true, platform: "node", format: "esm", outfile: out, logLevel: "silent" });
const { ALL_WORTBILDER } = await import(pathToFileURL(out).href);

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const numbers = (text) =>
  (String(text).match(/[0-9٠-٩]+(?:[.,][0-9٠-٩]+)?/g) ?? [])
    .map((value) => value.replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit))))
    .map((value) => value.replace(/[.,]00$/, ""))
    .filter(Boolean);

const problems = [];
for (const card of ALL_WORTBILDER) {
  const german = numbers(card.beispiel);
  if (!german.length) continue;
  const arabic = numbers(card.beispielAr);
  const missing = german.filter((value) => !arabic.includes(value));
  if (missing.length) problems.push(`${card.id}: ${card.wort} — German says ${german.join(", ")}, Arabic says ${arabic.join(", ") || "nothing"}`);
}

// Reported, not failed: Arabic often writes the number as a word (تمانينة وتلاتين)
// and a 24-hour time is the same time as its 12-hour form (22 Uhr / ١٠ بالليل),
// so every hit needs an eye before it counts as a bug.
console.log(JSON.stringify({ cards: ALL_WORTBILDER.length, review: problems.length, sample: problems.slice(0, 10) }, null, 1));
