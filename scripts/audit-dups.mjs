import { buildSync } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const out = join(mkdtempSync(join(tmpdir(), "cards-")), "c.mjs");
buildSync({ entryPoints: ["lib/wortbilder-data.ts"], bundle: true, platform: "node", format: "esm", outfile: out, logLevel: "silent" });
const { ALL_WORTBILDER } = await import(pathToFileURL(out).href);

const byLower = new Map();
for (const c of ALL_WORTBILDER) {
  const k = (c.wort || "").trim().toLowerCase();
  if (!byLower.has(k)) byLower.set(k, []);
  byLower.get(k).push(c);
}
const groups = [...byLower.values()].filter(g => g.length > 1);
const caseOnly = groups.filter(g => new Set(g.map(c => c.wort)).size === 1);
const different = groups.filter(g => new Set(g.map(c => c.wort)).size > 1);
console.log("groups:", groups.length, "case-only:", caseOnly.length, "different spelling:", different.length);
const banksOf = (id) => id.split("-")[0];
for (const g of different.slice(0, 12)) {
  console.log(g.map(c => `${c.id}="${c.wort}" [${c.niveau}] ${c.arabisch}`).join("  |  "));
}
const bankCount = {};
for (const g of groups) for (const c of g) bankCount[banksOf(c.id)] = (bankCount[banksOf(c.id)] || 0) + 1;
console.log("by bank prefix:", bankCount);
