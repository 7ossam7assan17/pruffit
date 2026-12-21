import { buildSync } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const out = join(mkdtempSync(join(tmpdir(), "k4-")), "k.mjs");
buildSync({ entryPoints: ["lib/kurs.ts"], bundle: true, platform: "node", format: "esm", outfile: out, logLevel: "silent" });
const { KURS_LEKTIONEN } = await import(pathToFileURL(out).href);
let seed = 11;
const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
for (let i = 0; i < 8; i++) {
  const lesson = KURS_LEKTIONEN[rnd(KURS_LEKTIONEN.length)];
  const section = lesson.abschnitte[rnd(lesson.abschnitte.length)];
  const example = section.beispiele[rnd(section.beispiele.length)];
  console.log(`[${lesson.id}] ${section.punktAr.slice(0, 30)} | ${JSON.stringify(example).slice(0, 220)}`);
}
