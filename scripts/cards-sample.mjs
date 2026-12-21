// Print a random spread of cards for a human read-through.
import { buildSync } from "esbuild";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const out = join(mkdtempSync(join(tmpdir(), "sample-")), "cards.mjs");
buildSync({ entryPoints: ["lib/wortbilder-data.ts"], bundle: true, platform: "node", format: "esm", outfile: out, logLevel: "silent" });
const { ALL_WORTBILDER } = await import(pathToFileURL(out).href);

const count = Number(process.argv[2] ?? 12);
const seed = Number(process.argv[3] ?? 3);
let state = seed;
const rnd = (n) => { state = (state * 1103515245 + 12345) % 2147483648; return state % n; };

const picked = new Set();
while (picked.size < Math.min(count, ALL_WORTBILDER.length)) picked.add(rnd(ALL_WORTBILDER.length));
for (const index of picked) {
  const card = ALL_WORTBILDER[index];
  console.log(`${card.niveau} ${card.artikel ?? "-"} ${card.wort} (Pl. ${card.plural ?? "-"}) = ${card.arabisch}\n   ${card.beispiel}\n   ${card.beispielAr}\n`);
}
