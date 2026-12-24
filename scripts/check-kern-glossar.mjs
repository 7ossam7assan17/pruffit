// Every word a lesson teaches (`kern`) should come from the book chapter the
// lesson follows. This compares the two, using a local word index built from the
// publisher's free chapter glossaries (see the note at the bottom of this file).
//
//   node --experimental-strip-types --import <ts-loader> scripts/check-kern-glossar.mjs [index.json]
//
// The index is NOT kept in this repository: it is the publisher's glossary, and
// this repo is public. Regenerate it where you work, keep it outside the repo.
import fs from "node:fs";

const indexPath = process.argv[2] ?? "/workspace/pruffit-wortliste/wortliste.json";
const levels = JSON.parse(fs.readFileSync(indexPath, "utf8"));

const base = (word) => word.toLowerCase().trim()
  .replace(/^(der\/die\/das|der|die|das)\s+/, "")
  .split(",")[0]
  .replace(/\s*\(.*?\)\s*/g, "")
  .replace(/[|ßäöü]/g, (c) => ({ "|": "", "ß": "ss", "ä": "a", "ö": "o", "ü": "u" }[c]))
  .split("/")[0]
  .replace(/\s+/g, "")
  .replace(/^[.,;:]+|[.,;:]+$/g, "");

const sets = Object.fromEntries(Object.entries(levels).map(([lvl, words]) => [lvl, new Set(words.map(base))]));
const order = ["a1", "a2", "b1", "b2"];
const cumulative = {};
let acc = new Set();
for (const lvl of order) { acc = new Set([...acc, ...(sets[lvl] ?? [])]); cumulative[lvl] = acc; }

const known = (word, set) => {
  const b = base(word);
  if (!b) return true;
  if (set.has(b)) return true;
  const stem = b.slice(0, Math.max(4, b.length - 2));
  for (const entry of set) {
    if (Math.abs(entry.length - b.length) > 3) continue;
    if (entry === b || entry.startsWith(stem) || b.startsWith(entry.slice(0, Math.max(4, entry.length - 2)))) return true;
  }
  return false;
};

const { KURS_LEKTIONEN } = await import("../lib/kurs.ts");
let total = 0, outside = 0;
const rows = [];
for (const lesson of KURS_LEKTIONEN) {
  const level = lesson.id.split("-")[0];
  const set = cumulative[level] ?? new Set();
  const missing = (lesson.kern ?? []).filter((word) => !known(word, set));
  total += (lesson.kern ?? []).length;
  outside += missing.length;
  rows.push({ id: lesson.id, words: lesson.kern.length, outside: missing.length, missing });
}
rows.sort((a, b) => b.outside / b.words - a.outside / a.words);
console.log(`kern words: ${total}, outside the book glossary: ${outside} (${Math.round(100 * outside / total)}%)`);
for (const row of rows) console.log(`${row.id} ${row.outside}/${row.words}  ${row.missing.slice(0, 8).join(", ")}`);

// How the index was built (once, outside the repo):
//   1. Klett free chapter vocabularies: Netzwerk neu A1 (download 22483), A2 (24281),
//      B1 (26852), Aspekte neu B2 (klett-sprachen.de/download/7059/...).
//   2. A1/A2/B1 ship as image pages, so OCR them: pdftoppm -r 170 -png, then
//      tesseract -l deu. B2 has a text layer, use pdftotext.
//   3. Parse each line into one headword: drop articles, the ", -en" ending,
//      brackets and exercise numbers; keep lower case, umlauts folded.
