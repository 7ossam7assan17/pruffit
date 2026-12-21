// Compares the content against the snapshot taken before the chapter restructure.
// Counts are not enough: every old lesson id and every reading text id must still
// be there. Run after each stage of the restructure.
import { readFileSync } from "node:fs";
import { buildSync } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const snap = JSON.parse(readFileSync("docs/content-ids.json", "utf8"));
const out = join(mkdtempSync(join(tmpdir(), "chk-")), "d.mjs");
buildSync({ entryPoints: ["lib/kurs.ts"], bundle: true, platform: "node", format: "esm", outfile: out, logLevel: "silent" });
const { KURS_LEKTIONEN } = await import(pathToFileURL(out).href);
const nowLessons = new Set(KURS_LEKTIONEN.map((l) => l.id));
const missing = snap.lessons.filter((l) => !nowLessons.has(l.id)).map((l) => l.id);
const reading = new Set();
for (const f of readFileSync("app/lesen/page.tsx", "utf8").matchAll(/BANK\d*_LESEN|BANK_LESEN/g)) reading.add(f[0]);
const nowReading = new Set();
const fs = await import("node:fs");
for (const f of fs.readdirSync("lib").filter((f) => /^bank.*lesen\.ts$/.test(f))) {
  const src = fs.readFileSync("lib/" + f, "utf8");
  const i = src.indexOf("= [") + 2, j = src.lastIndexOf("];");
  for (const t of JSON.parse(src.slice(i, j + 1).replace(/,\s*\]/g, "]"))) nowReading.add(t.id);
}
const missingReading = snap.reading.filter((t) => !nowReading.has(t.id)).map((t) => t.id);
console.log(`lessons before ${snap.lessons.length}, now ${nowLessons.size}, missing ${missing.length}`);
console.log(`reading before ${snap.reading.length}, now ${nowReading.size}, missing ${missingReading.length}`);
if (missing.length) console.log("missing lessons:", missing.slice(0, 20).join(","));
if (missingReading.length) console.log("missing reading:", missingReading.slice(0, 20).join(","));
process.exit(missing.length || missingReading.length ? 1 : 0);
