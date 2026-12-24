// One guided session ("حصة"): a short rule from the lesson, the words it teaches,
// then questions on it, each corrected on the spot. The content comes from the
// course itself, so a session teaches what the book's chapter teaches.

import { KURS_LEKTIONEN } from "./kurs";
import { BANK_WORTSCHATZ } from "./bank-wortschatz";
import { BANK2_WORTSCHATZ } from "./bank2-wortschatz";
import { BANK3_WORTSCHATZ } from "./bank3-wortschatz";
import { BANK4_WORTSCHATZ } from "./bank4-wortschatz";
import { BANK5_WORTSCHATZ } from "./bank5-wortschatz";
import { BANK6_WORTSCHATZ } from "./bank6-wortschatz";
import { BANK7_WORTSCHATZ } from "./bank7-wortschatz";
import { BANK8_WORTSCHATZ } from "./bank8-wortschatz";
import { BANK9_WORTSCHATZ } from "./bank9-wortschatz";

export type HisseWort = { de: string; ar: string };

export type HisseFrage = {
  q: string;
  options: string[];
  optionsAr?: string[];
  correct: number;
  whyWrong: string[];
  thema: string;
  lektion: string;
};

export type HisseLektion = {
  id: string;
  titel: string;
  regel: { text: string; beispielDe?: string; beispielAr?: string };
  woerter: HisseWort[];
  fragen: HisseFrage[];
};

export type HissePool = Record<string, HisseLektion[]>;

const STUFEN = ["A1", "A2", "B1", "B2"] as const;

const WOERTER = [
  ...BANK_WORTSCHATZ,
  ...BANK2_WORTSCHATZ,
  ...BANK3_WORTSCHATZ,
  ...BANK4_WORTSCHATZ,
  ...BANK5_WORTSCHATZ,
  ...BANK6_WORTSCHATZ,
  ...BANK7_WORTSCHATZ,
  ...BANK8_WORTSCHATZ,
  ...BANK9_WORTSCHATZ,
];

const arabisch = new Map<string, string>();
for (const karte of WOERTER) {
  const schluessel = `${karte.artikel ?? ""} ${karte.wort}`.trim().toLowerCase();
  if (!arabisch.has(schluessel)) arabisch.set(schluessel, karte.arabisch);
  if (!arabisch.has(karte.wort.toLowerCase())) arabisch.set(karte.wort.toLowerCase(), karte.arabisch);
}

function woerterFuer(kern: string[]): HisseWort[] {
  const raus: HisseWort[] = [];
  for (const wort of kern) {
    const treffer =
      arabisch.get(wort.toLowerCase()) ??
      arabisch.get(wort.replace(/^(der|die|das)\s+/i, "").toLowerCase());
    if (treffer) raus.push({ de: wort, ar: treffer });
    if (raus.length === 3) break;
  }
  return raus;
}

export function hissePool(): HissePool {
  const pool: HissePool = {};
  for (const stufe of STUFEN) {
    const lektionen: HisseLektion[] = [];
    // The alphabet lesson opens the level but teaches no words, so a session
    // starts from the first lesson that carries a rule and words of its own.
    for (const lektion of KURS_LEKTIONEN.filter(
      (l) => l.id.startsWith(stufe.toLowerCase()) && !l.id.endsWith("-00") && (l.kern ?? []).length >= 5,
    )) {
      const regel = (lektion.abschnitte ?? [])[0];
      const fragen = (lektion.fragen ?? []).slice(0, 4).map((frage) => ({
        q: frage.q,
        options: frage.options,
        optionsAr: frage.optionsAr,
        correct: frage.correct,
        whyWrong: frage.whyWrong,
        thema: lektion.titelAr,
        lektion: lektion.id,
      }));
      if (!regel || fragen.length === 0) continue;
      lektionen.push({
        id: lektion.id,
        titel: lektion.titelAr,
        regel: {
          text: regel.punktAr,
          beispielDe: regel.beispiele?.[0]?.de,
          beispielAr: regel.beispiele?.[0]?.ar,
        },
        woerter: woerterFuer(lektion.kern ?? []),
        fragen,
      });
    }
    pool[stufe] = lektionen;
  }
  return pool;
}
