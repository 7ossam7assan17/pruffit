// One guided session ("حصة") built from the course: a short rule, then a question
// on it, then the correction, in a single line with no page changes. The content
// comes from the lessons themselves, so a session teaches what the book teaches.

import { KURS_LEKTIONEN } from "./kurs";

export type HisseSchritt =
  | {
      art: "erklaerung";
      titel: string;
      text: string;
      beispielDe?: string;
      beispielAr?: string;
      lektion: string;
    }
  | {
      art: "frage";
      frage: string;
      options: string[];
      optionsAr?: string[];
      richtig: number;
      erklaerung: string;
      lektion: string;
      thema: string;
    };

export type HissePool = Record<string, HisseSchritt[]>;

const STUFEN = ["A1", "A2", "B1", "B2"] as const;

function korrekturText(frage: { options: string[]; optionsAr?: string[]; correct: number; whyWrong?: string[] }) {
  const zeilen: string[] = [`الإجابة الصحيحة: ${frage.options[frage.correct]}`];
  (frage.whyWrong ?? []).forEach((grund, i) => {
    if (i === frage.correct || !grund) return;
    zeilen.push(`${frage.options[i]}: ${grund}`);
  });
  return zeilen.join(" · ");
}

export function hissePool(): HissePool {
  const pool: HissePool = {};
  for (const stufe of STUFEN) {
    const lektionen = KURS_LEKTIONEN.filter((l) => l.id.startsWith(stufe.toLowerCase()));
    const schritte: HisseSchritt[] = [];
    for (const lektion of lektionen) {
      const regel = (lektion.abschnitte ?? [])[0];
      if (regel) {
        schritte.push({
          art: "erklaerung",
          titel: lektion.titelAr,
          text: regel.punktAr,
          beispielDe: regel.beispiele?.[0]?.de,
          beispielAr: regel.beispiele?.[0]?.ar,
          lektion: lektion.id,
        });
      }
      for (const frage of (lektion.fragen ?? []).slice(0, 3)) {
        schritte.push({
          art: "frage",
          frage: frage.q,
          options: frage.options,
          optionsAr: frage.optionsAr,
          richtig: frage.correct,
          erklaerung: korrekturText(frage),
          lektion: lektion.id,
          thema: lektion.titelAr,
        });
      }
    }
    pool[stufe] = schritte;
  }
  return pool;
}
