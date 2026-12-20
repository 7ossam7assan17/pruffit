import { KURS_LEKTIONEN, type KursFrage } from "./kurs";

export const LEVELS = ["A1", "A2", "B1", "B2"] as const;
export type KursLevel = (typeof LEVELS)[number];
export const BESTEHEN = 60;
export const FRAGEN_ZAHL = 25;

export interface ExamFrage extends KursFrage {
  lektion: string;
  nummer: number;
}

export function levelFragen(level: KursLevel): ExamFrage[] {
  const pool: ExamFrage[] = [];
  for (const lektion of KURS_LEKTIONEN) {
    if (!lektion.id.startsWith(level.toLowerCase())) continue;
    lektion.fragen.forEach((frage, index) =>
      pool.push({ ...frage, lektion: lektion.titelAr, nummer: index }),
    );
  }
  return pool;
}

// Same paper for the same level: every nth question of the level's pool, so the
// exam never asks only the first lessons and never changes between two visits.
export function examPapier(level: KursLevel): ExamFrage[] {
  const pool = levelFragen(level);
  if (pool.length <= FRAGEN_ZAHL) return pool;
  const step = pool.length / FRAGEN_ZAHL;
  return Array.from({ length: FRAGEN_ZAHL }, (_, i) => pool[Math.floor(i * step)]);
}

export function vorherigesLevel(level: KursLevel): KursLevel | null {
  const index = LEVELS.indexOf(level);
  return index > 0 ? LEVELS[index - 1] : null;
}
