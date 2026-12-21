import { buildSync } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const out = join(mkdtempSync(join(tmpdir(), "k-")), "k.mjs");
buildSync({ entryPoints: ["lib/kurs.ts"], bundle: true, platform: "node", format: "esm", outfile: out, logLevel: "silent" });
const mod = await import(pathToFileURL(out).href);
console.log(Object.keys(mod));
const all = mod.KURS_LEKTIONEN;
if (Array.isArray(all)) {
  console.log("lessons", all.length);
  const first = all[0];
  console.log(Object.keys(first));
  console.log(JSON.stringify(first).slice(0, 700));
}
