// Checks every word card before it can be published:
//   1. a noun's article is one of der / die / das,
//   2. the Arabic translation is there and carries no Latin letters,
//   3. a noun carries a plural field, either a form or "-" for words without one,
//   4. no two cards share an id.
// The card data is TypeScript with extension-less imports, so it is bundled with
// the esbuild that already ships with the project before it is read.
// Run with: node scripts/check-cards.mjs

import { buildSync } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const ziel = join(mkdtempSync(join(tmpdir(), "pruffit-cards-")), "cards.mjs");
buildSync({
  entryPoints: ["lib/wortbilder-data.ts"],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: ziel,
  logLevel: "error",
});

const { ALL_WORTBILDER } = await import(pathToFileURL(ziel).href);

const LATIN = /[A-Za-z]/;
const ARTIKEL = new Set(["der", "die", "das"]);

const fehler = [];
const ids = new Map();

for (const karte of ALL_WORTBILDER) {
  const name = `${karte.wort} (${karte.id})`;
  if (ids.has(karte.id)) fehler.push(`${name}: الكارت مكرر مع ${ids.get(karte.id)}`);
  ids.set(karte.id, name);

  if (karte.artikel && !ARTIKEL.has(karte.artikel)) {
    fehler.push(`${name}: أداة تعريف مش من التلاتة (${karte.artikel})`);
  }
  if (karte.artikel && !(karte.plural ?? "").trim()) {
    fehler.push(`${name}: جمع فاضي — لازم صيغة جمع أو "-"`);
  }
  const arabisch = (karte.arabisch ?? "").trim();
  if (!arabisch) fehler.push(`${name}: ترجمة عربية فاضية`);
  else if (LATIN.test(arabisch)) fehler.push(`${name}: حروف لاتيني في الترجمة (${arabisch})`);
}

console.log(JSON.stringify({ cards: ALL_WORTBILDER.length, failed: fehler.length }));
for (const f of fehler.slice(0, 40)) console.log("FAIL", f);
process.exitCode = fehler.length > 0 ? 1 : 0;
