// The free weekly exam: the same paper for everyone, reset every Monday, built
// from the bank so it needs no authoring each week and no database to assemble.

import { BANK_LESEN } from "./bank-lesen";
import { BANK_HOEREN } from "./bank-hoeren";
import { BANK_GRAMMATIK } from "./bank-grammatik";

export type WochenFrage = {
  id: string;
  /** Lesen/Hören group: the passage or the recording is sent once per group. */
  teilId: string;
  teil: "Lesen" | "Hören" | "Sprachbausteine";
  frage: string;
  options: string[];
  correct: number;
  /** Lesen: the passage the question belongs to. Hören: the audio file. */
  text?: string;
  audio?: string;
  punkte: number;
};

export type Wochenpruefung = {
  woche: string;
  titel: string;
  fragen: WochenFrage[];
};

const mix = (seed: number) => (a: number, b: number) => {
  const x = Math.sin(seed * 9301 + a * 49297 + b * 233280) * 10000;
  return (x - Math.floor(x)) - 0.5;
};

export function wochenSchluessel(datum = new Date()): string {
  const d = new Date(Date.UTC(datum.getFullYear(), datum.getMonth(), datum.getDate()));
  const tag = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - tag);
  const jahrStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const woche = Math.ceil(((d.getTime() - jahrStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(woche).padStart(2, "0")}`;
}

// Option order is shuffled per question so the right answer is not always in the
// same place; Richtig/Falsch pairs keep their fixed order, as in the real paper.
function mischenOptionen(
  options: string[],
  correct: number,
  zufall: () => number,
): { options: string[]; correct: number } {
  if (options.length < 3) return { options, correct };
  // The bank writes "a) …", "b) …": the letters belong to the position, not to
  // the text, so they are stripped before shuffling and re-applied afterwards.
  const texte = options.map((o) => o.replace(/^[a-d]\)\s*/i, ""));
  const plaetze = texte.map((_, i) => i);
  for (let i = plaetze.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.abs(zufall()) * (i + 1)) % (i + 1);
    [plaetze[i], plaetze[j]] = [plaetze[j], plaetze[i]];
  }
  const buchstabe = ["a", "b", "c", "d"];
  return {
    options: plaetze.map((i, stelle) => `${buchstabe[stelle]}) ${texte[i]}`),
    correct: plaetze.indexOf(correct),
  };
}

export function baueWochenpruefung(datum = new Date()): Wochenpruefung {
  const woche = wochenSchluessel(datum);
  const seed = Number(woche.replace(/\D/g, "")) || 1;
  const mischen = mix(seed);

  const lesen = BANK_LESEN.filter((p) => p.level === "B1");
  const hoeren = BANK_HOEREN.filter((p) => p.level === "B1");
  const grammatik = BANK_GRAMMATIK.filter((p) => p.level === "B1");

  const fragen: WochenFrage[] = [];

  lesen
    .slice()
    .sort((a, b) => mischen(a.part, a.questions.length) - mischen(b.part, b.questions.length))
    .slice(0, 2)
    .forEach((teil) => {
      teil.questions.slice(0, 5).forEach((q, i) => {
        fragen.push({
          id: `${teil.id}-${i}`,
          teilId: teil.id,
          teil: "Lesen",
          frage: q.text,
          options: q.options,
          correct: q.correctIndex,
          // The passage travels once per part, not once per question.
          text: i === 0 ? teil.passage : undefined,
          punkte: 1,
        });
      });
    });

  hoeren
    .slice()
    .sort((a, b) => mischen(a.part, 7) - mischen(b.part, 7))
    .slice(0, 2)
    .forEach((teil) => {
      (teil.items ?? []).slice(0, 4).forEach((item: any, i: number) => {
        fragen.push({
          id: `${teil.id}-${i}`,
          teilId: teil.id,
          teil: "Hören",
          frage: item.question ?? item.frage ?? item.text ?? "",
          options: item.options ?? [],
          correct: item.correctIndex ?? item.correct ?? 0,
          audio: i === 0 ? teil.audioSrc : undefined,
          punkte: 1,
        });
      });
    });

  grammatik
    .slice()
    .sort((a, b) => mischen(a.gruppe?.length ?? 1, a.frage.length) - mischen(b.gruppe?.length ?? 1, b.frage.length))
    .slice(0, 7)
    .forEach((g) => {
      fragen.push({
        id: g.id,
        teilId: g.id,
        teil: "Sprachbausteine",
        frage: g.frage,
        options: g.options,
        correct: g.correctIndex,
        punkte: 1,
      });
    });

  // The paper is always 25 questions: whatever Hören or Lesen did not supply is
  // topped up from the grammar bank, so the length never drifts week to week.
  const benutzt = new Set(fragen.map((f) => f.id));
  for (const g of grammatik) {
    if (fragen.length >= 25) break;
    if (benutzt.has(g.id)) continue;
    fragen.push({
      id: g.id,
      teilId: g.id,
      teil: "Sprachbausteine",
      frage: g.frage,
      options: g.options,
      correct: g.correctIndex,
      punkte: 1,
    });
  }

  const fertig = fragen.slice(0, 25).map((frage, i) => {
    const gemischt = mischenOptionen(frage.options, frage.correct, () => mischen(i, frage.options.length));
    return { ...frage, options: gemischt.options, correct: gemischt.correct };
  });

  return { woche, titel: `امتحان الأسبوع · ${woche} · B1`, fragen: fertig };
}
