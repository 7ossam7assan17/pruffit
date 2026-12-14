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

export type ModelId = "1" | "2";
export type ExamLevelId = "B1" | "B2";

export const MODEL_LABEL_AR: Record<ModelId, string> = {
  "1": "نموذج 1",
  "2": "نموذج 2",
};

function readingPool(level: ExamLevelId, model: ModelId): ReadingPart[] {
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

// Only texts whose recording exists may be used in a timed run: playing nothing
// would be worse than a shorter exam. The B2 model 2 list is trimmed while the
// speech service is unavailable.
const AUDIO_READY_B2_2 = new Set(["m2-b2-1", "m2-b2-2", "m2-b2-3", "m2-b2-4"]);

export function listeningTexts(level: ExamLevelId, model: ModelId, take = 2): HoerenText[] {
  if (model === "1") return textsForLevel(level).slice(0, take);
  const pool = level === "B1" ? HOEREN_B1_2 : HOEREN_B2_2.filter((text) => AUDIO_READY_B2_2.has(text.id));
  return pool.slice(0, take);
}

export function listeningTotal(level: ExamLevelId, model: ModelId): number {
  return model === "1"
    ? textsForLevel(level).length
    : (level === "B1" ? HOEREN_B1_2 : HOEREN_B2_2.filter((text) => AUDIO_READY_B2_2.has(text.id))).length;
}

export function writingTask(level: ExamLevelId, model: ModelId): SchreibenTask | undefined {
  const pool = model === "1" ? SCHREIBEN_TASKS : SCHREIBEN_TASKS_2;
  return pool.find((task) => task.level === level);
}
