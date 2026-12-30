import { KURS_LEKTIONEN, type KursFrage } from "./kurs";

// The levels that have an exam: a level joins this list once its chapters are
// written, because the exam is drawn from them.
export const LEVELS = ["A1", "A2", "B1", "B2"] as const;
export type KursLevel = (typeof LEVELS)[number];

// Every level of the course, in the order a learner walks them. C1 is the fifth
// level: its place in the path is settled, its chapters are still being written,
// so it shows its place and waits.
export const ALLE_LEVELS = [...LEVELS, "C1"] as const;
export type AlleLevel = (typeof ALLE_LEVELS)[number];
export const BESTEHEN = 60;
export const FRAGEN_ZAHL = 25;

export interface ExamFrage extends KursFrage {
  lektion: string;
  nummer: number;
  /** Stable id for the rotation memory. */
  key: string;
}

export function levelFragen(level: KursLevel): ExamFrage[] {
  const pool: ExamFrage[] = [];
  for (const lektion of KURS_LEKTIONEN) {
    if (!lektion.id.startsWith(level.toLowerCase())) continue;
    lektion.fragen.forEach((frage, index) =>
      pool.push({ ...frage, lektion: lektion.titelAr, nummer: index, key: `${lektion.id}-${index}` }),
    );
  }
  return pool;
}

export function vorherigesLevel(level: AlleLevel): AlleLevel | null {
  const index = ALLE_LEVELS.indexOf(level);
  return index > 0 ? ALLE_LEVELS[index - 1] : null;
}
