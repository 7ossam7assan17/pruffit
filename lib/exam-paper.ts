import type { PaperLevel, PaperModel } from "./exam-plan";

// The full paper, assembled the way the official exam is built: every part of
// every module, with the suggested working time per part where Goethe publishes
// one. Anything we cannot fill yet is returned with a `missing` note instead of
// being silently dropped, so the screen can say what is not there.
import { READING_TESTS, type ReadingPart } from "./lesen-data";
import { READING_TESTS_2 } from "./lesen-2";
import { READING_TESTS_2_B2 } from "./lesen-2-b2";
import { textsForLevel, type HoerenText } from "./hoeren-data";
import { HOEREN_B1_2 } from "./hoeren-2";
import { HOEREN_B2_2 } from "./hoeren-2-b2";


// Re-exported so server code keeps one import, while the browser imports
// lib/exam-plan.ts directly and never sees the reading/listening data.
export {
  MODULE_MINUTES,
  SCHREIBEN_PART_MINUTES,
  SPEAKING_PARTS,
  SPRECHEN_PART_MINUTES,
  writingTasksAll,
  MODEL_LABEL_AR,
} from "./exam-plan";
export type { PaperLevel, PaperModel, SpeakingPart } from "./exam-plan";

// Suggested working time per Lesen part, from the official Modellsatz pages
// (bfu.goethe.de/b1_mod/lesen.php and /b2_mod_2MX6/lesen.php).
const LESEN_MINUTES: Record<PaperLevel, number[]> = {
  B1: [10, 20, 10, 15, 10],
  B2: [18, 12, 12, 17, 6],
};

// Hören is played, not read: the real exam gives no per-part clock, the audio
// sets the pace. The module total is 40 minutes at both levels.
const HOEREN_TOTAL_MINUTES = 40;
const SCHREIBEN_MINUTES: Record<PaperLevel, number> = { B1: 60, B2: 75 };
const SPRECHEN_MINUTES = 15;

// Goethe publishes the module total for Schreiben and Sprechen, not a clock per
// task, so these splits are our division of that official total (recorded in the
// build report).
export interface ReadingPartGroup {
  part: number;
  minutes: number;
  texts: ReadingPart[];
  itemCount: number;
  missing?: string;
}

export interface ListeningPartGroup {
  part: number;
  texts: HoerenText[];
  itemCount: number;
  // Texts whose recording is not uploaded yet. The browser reads them with the
  // device's German voice instead, so they are scored like any other text and
  // this list only drives the "we read it to you" note on screen.
  voiceOnly: string[];
  missing?: string;
}

function readingPool(level: PaperLevel, model: PaperModel): ReadingPart[] {
  if (model === "1") return READING_TESTS.filter((test) => test.level === level);
  return level === "B1" ? READING_TESTS_2 : READING_TESTS_2_B2;
}

export function readingGroups(level: PaperLevel, model: PaperModel): ReadingPartGroup[] {
  const pool = readingPool(level, model);
  return [1, 2, 3, 4, 5].map((part) => {
    const texts = pool.filter((test) => test.part === part);
    const itemCount = texts.reduce((sum, text) => sum + text.questions.length, 0);
    return {
      part,
      minutes: LESEN_MINUTES[level][part - 1],
      texts,
      itemCount,
      missing: texts.length === 0 ? `الجزء ${part} مش موجود في النموذج ده` : undefined,
    };
  });
}

export function readingItemTotal(level: PaperLevel, model: PaperModel): number {
  return readingGroups(level, model).reduce((sum, group) => sum + group.itemCount, 0);
}

function listeningPool(level: PaperLevel, model: PaperModel): HoerenText[] {
  if (model === "1") return textsForLevel(level);
  return level === "B1" ? HOEREN_B1_2 : HOEREN_B2_2;
}

export function listeningGroups(level: PaperLevel, model: PaperModel): ListeningPartGroup[] {
  const pool = listeningPool(level, model);
  return [1, 2, 3, 4].map((part) => {
    const texts = pool.filter((text) => text.part === part);
    const itemCount = texts.reduce((sum, text) => sum + text.items.length, 0);
    const voiceOnly = texts
      .filter((text) => !text.audioSrc || text.audioPending)
      .map((text) => text.id);
    return {
      part,
      texts,
      itemCount,
      voiceOnly,
      missing: texts.length === 0 ? `الجزء ${part} مش موجود في النموذج ده` : undefined,
    };
  });
}

export function listeningItemTotal(level: PaperLevel, model: PaperModel): number {
  return listeningGroups(level, model).reduce((sum, group) => sum + group.itemCount, 0);
}

