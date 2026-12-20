import { KURS_LEKTIONEN, type KursFrage } from "./kurs";

export const LEVELS = ["A1", "A2", "B1", "B2"] as const;
export type KursLevel = (typeof LEVELS)[number];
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

export function vorherigesLevel(level: KursLevel): KursLevel | null {
  const index = LEVELS.indexOf(level);
  return index > 0 ? LEVELS[index - 1] : null;
}
