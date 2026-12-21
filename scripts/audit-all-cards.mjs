import { buildSync } from "esbuild";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const out = join(mkdtempSync(join(tmpdir(), "cards-")), "c.mjs");
buildSync({ entryPoints: ["lib/wortbilder-data.ts"], bundle: true, platform: "node", format: "esm", outfile: out, logLevel: "silent" });
const { ALL_WORTBILDER } = await import(pathToFileURL(out).href);

const AR = /[\u0600-\u06FF]/;
const LATIN = /[A-Za-z]/;
const problems = { article: [], plural: [], arabic: [], latin: [], dup: [], level: [], example: [], spelling: [] };
const seen = new Map();

for (const c of ALL_WORTBILDER) {
  const w = (c.wort || "").trim();
  const a = (c.artikel || "").trim();
  const p = (c.plural || "").trim();
  const ar = (c.arabisch || "").trim();
  if (seen.has(w)) problems.dup.push(`${w} (${c.id} / ${seen.get(w)})`);
  seen.set(w, c.id);
  if (!["A1", "A2", "B1", "B2"].includes(c.niveau)) problems.level.push(`${w}: ${c.niveau}`);
  if (!ar) problems.arabic.push(w);
  else if (LATIN.test(ar)) problems.latin.push(`${w}: ${ar}`);
  const noun = /^[A-ZÄÖÜ]/.test(w);
  if (noun) {
    if (!["der", "die", "das"].includes(a)) problems.article.push(`${w}: ${JSON.stringify(a)}`);
    if (!p) problems.plural.push(w);
  } else if (a) {
    problems.article.push(`${w}: article on a non-noun (${a})`);
  }
  if (/[a-zäöüß]/.test(w) && /^[A-ZÄÖÜ]/.test(w) === false && c.niveau === "A1" && /^[A-Z]/.test(w) === false) { /* fine */ }
  if (w.includes(" ") && !c.thema) problems.spelling.push(`${w}: multiword`);
  const ex = (c.beispiel || "").trim();
  if (ex) {
    const stem = w.toLowerCase().replace(/(e|en|er|n|s)$/,"").slice(0, 6);
    if (stem.length >= 4 && !ex.toLowerCase().includes(stem)) problems.example.push(`${w}: ${ex.slice(0, 60)}`);
  }
}
for (const [k, v] of Object.entries(problems)) {
  console.log(k, v.length);
  for (const item of v.slice(0, 8)) console.log("   ", item);
}
console.log("total cards", ALL_WORTBILDER.length);
