// Lists every fixed German line the site can play, per surface, and prints how
// many of them already have a stored clip under public/audio/tts. Run it after
// adding content to see what still has to be recorded:
//
//   node_modules/.bin/esbuild scripts/audio-inventory.ts --bundle --platform=node \
//     --format=cjs --outfile=/tmp/inv.cjs && node /tmp/inv.cjs > /tmp/inv.json
//
// The JSON is keyed by surface; scripts/audio-inventory-check.py compares it
// with the manifest.
import { ALL_WORTBILDER } from "../lib/wortbilder-data";
import { KURS_LEKTIONEN } from "../lib/kurs";
import { KNOTEN } from "../lib/grammatik";
import { SCENARIOS } from "../lib/gespraech-data";

const out: Record<string, string[]> = {};
out.gespraech_opening = SCENARIOS.map((s) => s.openingDe);
out.cards_word = ALL_WORTBILDER.map((w) => `${w.artikel ? `${w.artikel} ` : ""}${w.wort}`);
out.cards_example = ALL_WORTBILDER.map((w) => w.beispiel);
const PERSONEN = ["ich", "du", "er", "wir", "ihr", "sie"];
out.konj_verb = [];
out.konj_form = [];
for (const l of KURS_LEKTIONEN) {
  for (const v of l.konjugation) {
    out.konj_verb.push(v.verb);
    for (const p of PERSONEN) {
      const f = (v as unknown as Record<string, string>)[p];
      if (f) out.konj_form.push(`${p} ${f}`);
    }
  }
}
out.erklaerung = [];
out.dialog = [];
for (const l of KURS_LEKTIONEN) {
  for (const a of l.abschnitte) for (const b of a.beispiele) out.erklaerung.push(b.de);
  if (l.dialog) for (const z of l.dialog) out.dialog.push(z.de);
  if (l.dialoge) for (const d of l.dialoge) for (const z of d.zeilen) out.dialog.push(z.de);
}
out.grammatik = [];
for (const k of KNOTEN) for (const b of k.beispiele) out.grammatik.push(b.de);
process.stdout.write(JSON.stringify(out));
