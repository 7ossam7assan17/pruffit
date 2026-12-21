import { buildSync } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const out = join(mkdtempSync(join(tmpdir(), "c-")), "c.mjs");
buildSync({ entryPoints: ["/home/sandbox/pruffit/lib/wortbilder-data.ts"], bundle: true, platform: "node", format: "esm", outfile: out, logLevel: "silent", absWorkingDir: "/home/sandbox/pruffit" });
const { ALL_WORTBILDER } = await import(pathToFileURL(out).href);
const m = new Map();
for (const c of ALL_WORTBILDER) {
  const k = c.wort.toLowerCase();
  if (!m.has(k)) m.set(k, []);
  m.get(k).push(c);
}
let shown = 0;
for (const [k, g] of m) {
  if (g.length < 2) continue;
  console.log(g.map(c => `${c.id}: "${c.wort}" ${c.niveau} → ${c.arabisch} | ${c.beispiel}`).join("\n  "));
  console.log("---");
  if (++shown >= 5) break;
}
