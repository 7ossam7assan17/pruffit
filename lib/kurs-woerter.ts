// The words a lesson names, looked up in the card bank. The lesson page and the
// printable chapter both read the list from here, so the sheet a student prints
// carries exactly the words the lesson shows on screen.

import { ALL_WORTBILDER } from "./wortbilder-data";

export interface KursWortRef {
  id: string;
  wort: string;
  artikel?: string;
  plural?: string;
  arabisch: string;
  beispiel: string;
  beispielAr: string;
  thema: string;
}

export function worteVon(namen: string[]): KursWortRef[] {
  const out: KursWortRef[] = [];
  for (const name of namen) {
    const gesucht = name.toLowerCase().replace(/-$/, "");
    // A stem such as "Lieblings-" is written to be completed by the dictionary, so
    // it may match a longer word. A whole word may not: "schön" must never come
    // back as "Schönwetterphase", and "bar" never as "Bargeld".
    const treffer =
      ALL_WORTBILDER.find((item) => item.wort === name) ??
      ALL_WORTBILDER.find((item) => item.wort.toLowerCase() === gesucht) ??
      (name.endsWith("-") ? ALL_WORTBILDER.find((item) => item.wort.toLowerCase().startsWith(gesucht)) : undefined);
    if (treffer) {
      out.push({
        id: treffer.id,
        wort: treffer.wort,
        artikel: treffer.artikel,
        plural: treffer.plural,
        arabisch: treffer.arabisch,
        beispiel: treffer.beispiel,
        beispielAr: treffer.beispielAr,
        thema: treffer.thema,
      });
    }
  }
  return out;
}
