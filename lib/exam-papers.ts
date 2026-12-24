// Which paper the full exam runs. Model 1 is the first set of texts, model 2 the
// second; both follow the official structure and share nothing.
import { READING_TESTS, type ReadingPart } from "./lesen-data";
import { READING_TESTS_2 } from "./lesen-2";
import { READING_TESTS_2_B2 } from "./lesen-2-b2";
import { textsForLevel, type HoerenText } from "./hoeren-data";
import { HOEREN_B1_2 } from "./hoeren-2";
import { HOEREN_B2_2 } from "./hoeren-2-b2";
import { SCHREIBEN_TASKS, type SchreibenTask } from "./schreiben-data";
import { SCHREIBEN_TASKS_2 } from "./schreiben-2";
import { hoerenPool, lesenPool, schreibenPool } from "./exam-pools-a1-a2";
import type { PaperLevel } from "./exam-plan";

export type ModelId = "1" | "2";
export type ExamLevelId = PaperLevel;

export const MODEL_LABEL_AR: Record<ModelId, string> = {
  "1": "نموذج 1",
  "2": "نموذج 2",
};

// One place decides which reading texts a paper runs. exam-paper.ts imports
// this instead of keeping a second copy of the same rule.
export function readingPool(level: ExamLevelId, model: ModelId): ReadingPart[] {
  if (level === "A1" || level === "A2") return lesenPool(level, model);
  if (model === "1") return READING_TESTS.filter((test) => test.level === level);
  return level === "B1" ? READING_TESTS_2 : READING_TESTS_2_B2;
}

export function readingPart(level: ExamLevelId, model: ModelId): ReadingPart {
  const pool = readingPool(level, model);
  return pool.find((test) => test.part === 1) ?? pool[0];
}

export function readingPartsCount(level: ExamLevelId, model: ModelId): number {
  return new Set(readingPool(level, model).map((test) => test.part)).size;
}

export function listeningTexts(level: ExamLevelId, model: ModelId, take = 2): HoerenText[] {
  if (level === "A1" || level === "A2") return hoerenPool(level, model).slice(0, take);
  if (model === "1") return textsForLevel(level).slice(0, take);
  const pool = level === "B1" ? HOEREN_B1_2 : HOEREN_B2_2;
  return pool.slice(0, take);
}

export function listeningTotal(level: ExamLevelId, model: ModelId): number {
  if (level === "A1" || level === "A2") return hoerenPool(level, model).length;
  return model === "1"
    ? textsForLevel(level).length
    : (level === "B1" ? HOEREN_B1_2 : HOEREN_B2_2).length;
}

export function writingTask(level: ExamLevelId, model: ModelId): SchreibenTask | undefined {
  if (level === "A1" || level === "A2") return schreibenPool(level, model)[0];
  const pool = model === "1" ? SCHREIBEN_TASKS : SCHREIBEN_TASKS_2;
  return pool.find((task) => task.level === level);
}

// The whole writing section of a paper. A1 and A2 take theirs from the bank, so
// the two models get two different pairs of tasks.
export function writingTasks(level: ExamLevelId, model: ModelId): SchreibenTask[] {
  if (level === "A1" || level === "A2") return schreibenPool(level, model);
  const pool = model === "1" ? SCHREIBEN_TASKS : SCHREIBEN_TASKS_2;
  const wanted = level === "B1" ? 3 : 2;
  return pool.filter((task) => task.level === level).slice(0, wanted);
}
