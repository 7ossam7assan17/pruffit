
// A ten-minute placement test: a small bank per level, an adaptive walk up and
// down it, and a verdict read off the answers actually given. No model call and
// no hidden score: the verdict is the highest level answered well enough.

export type PlacementLevel = "A1" | "A2" | "B1" | "B2";
export const LEVELS: PlacementLevel[] = ["A1", "A2", "B1", "B2"];
export const MAX_QUESTIONS = 15;
export const TIME_LIMIT_SECONDS = 10 * 60;

export type PlacementSkill = "grammatik" | "wortschatz" | "lesen";

export interface PlacementQuestion {
  id: string;
  level: PlacementLevel;
  prompt: string;
  options: string[];
  optionsAr?: string[];
  correctIndex: number;
  topic: string;
  skill: PlacementSkill;
  /** Why the other options are wrong, in one short Arabic sentence. */
  explanationAr: string;
}

// The bank itself lives in lib/placement-bank.ts, which only the server imports:
// everything here is pure logic that works on whatever bank it is handed.


// What the browser is allowed to hold: the question without its answer.
export type BankQuestion = Pick<PlacementQuestion, "id" | "level" | "prompt" | "options" | "topic" | "skill">;

export interface AnsweredQuestion {
  id: string;
  level: PlacementLevel;
  correct: boolean;
}

export function questionById(bank: BankQuestion[], id: string): BankQuestion | undefined {
  return bank.find((question) => question.id === id);
}

// Picks the next question at the requested level, then widens the search to the
// nearest levels so a short bank never ends the test early.
// A small deterministic PRNG, seeded by the attempt, so two runs of the same
// test pick different questions while a re-render never changes the pick.
function attemptRandom(seed: string, salt: string): number {
  let value = 2166136261;
  const text = seed + "|" + salt;
  for (let i = 0; i < text.length; i += 1) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 16777619) >>> 0;
  }
  return value / 4294967296;
}

function pickUnasked(pool: BankQuestion[], asked: Set<string>, seed: string, salt: string): BankQuestion | null {
  const open = pool.filter((question) => !asked.has(question.id));
  if (!open.length) return null;
  const index = Math.floor(attemptRandom(seed, salt) * open.length) % open.length;
  return open[index];
}

// The level walk stays fixed (right climbs, wrong drops); only the question
// inside that level is drawn at random, and nothing repeats inside one attempt.
export function nextQuestion(
  bank: BankQuestion[],
  askedIds: string[],
  level: PlacementLevel,
  seed = "default",
): BankQuestion | null {
  const asked = new Set(askedIds);
  const start = LEVELS.indexOf(level);
  for (const distance of [0, 1, 2, 3]) {
    for (const direction of distance === 0 ? [0] : [-1, 1]) {
      const index = start + direction * distance;
      if (index < 0 || index >= LEVELS.length) continue;
      const band = LEVELS[index];
      const candidate = pickUnasked(
        bank.filter((question) => question.level === band),
        asked,
        seed,
        band + ":" + askedIds.length,
      );
      if (candidate) return candidate;
    }
  }
  return null;
}

export function nextLevel(level: PlacementLevel, correct: boolean): PlacementLevel {
  const index = LEVELS.indexOf(level);
  const moved = correct ? index + 1 : index - 1;
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, moved))];
}

export interface LevelStat {
  asked: number;
  correct: number;
}

export interface PlacementVerdict {
  level: PlacementLevel;
  perLevel: Record<PlacementLevel, LevelStat>;
  total: number;
  correct: number;
  enoughData: boolean;
  /** The topics behind the wrong answers, weakest first. */
  weakTopics: { topic: string; level: PlacementLevel }[];
}

// The verdict is the highest level where at least two questions were asked and
// at least 60% were right. With nothing at that bar, A1 is the honest answer.
export function judge(answers: AnsweredQuestion[], bank: BankQuestion[]): PlacementVerdict {
  const perLevel = {
    A1: { asked: 0, correct: 0 },
    A2: { asked: 0, correct: 0 },
    B1: { asked: 0, correct: 0 },
    B2: { asked: 0, correct: 0 },
  } as Record<PlacementLevel, LevelStat>;

  for (const answer of answers) {
    perLevel[answer.level].asked += 1;
    if (answer.correct) perLevel[answer.level].correct += 1;
  }

  // A band counts only when at least three of its questions were asked and 70%
  // of them were right. The level is the highest band that clears it while every
  // band below it is at least half right, so one lucky streak cannot lift a
  // beginner two levels.
  const passes = (band: PlacementLevel) => {
    const stat = perLevel[band];
    return stat.asked >= 3 && stat.correct / stat.asked >= 0.7;
  };
  const atLeastHalf = (band: PlacementLevel) => {
    const stat = perLevel[band];
    return stat.asked === 0 || stat.correct / stat.asked >= 0.5;
  };

  let level: PlacementLevel = "A1";
  for (const candidate of [...LEVELS].reverse()) {
    if (!passes(candidate)) continue;
    const lower = LEVELS.slice(0, LEVELS.indexOf(candidate));
    if (lower.every(atLeastHalf)) {
      level = candidate;
      break;
    }
  }

  const total = answers.length;
  const correct = answers.filter((answer) => answer.correct).length;
  const weakTopics: { topic: string; level: PlacementLevel }[] = [];
  for (const answer of answers) {
    if (answer.correct) continue;
    const question = questionById(bank, answer.id);
    if (!question) continue;
    if (weakTopics.some((item) => item.topic === question.topic)) continue;
    weakTopics.push({ topic: question.topic, level: question.level });
  }
  return { level, perLevel, total, correct, enoughData: total >= 8, weakTopics };
}

export const LEVEL_AR: Record<PlacementLevel, string> = {
  A1: "مبتدئ",
  A2: "أساسي",
  B1: "متوسط",
  B2: "متقدم",
};

function seedFrom(text: string): number {
  let value = 7;
  for (let i = 0; i < text.length; i += 1) value = (value * 31 + text.charCodeAt(i)) & 0x7fffffff;
  return value || 1;
}

// The bank keeps the right answer first for readability in the source; the test
// shuffles the options per question, always the same way for the same question.
// The same shuffle runs here and on the server, so the answer the learner
// picked can be mapped back without shipping the key.
export function presented(optionsIn: string[], seedId: string): { options: string[] } {
  const order = optionsIn.map((text, index) => ({ text, index }));
  let state = seedFrom(seedId);
  const rand = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    return state / 0x7fffffff;
  };
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const swap = order[i];
    order[i] = order[j];
    order[j] = swap;
  }
  return { options: order.map((item) => item.text) };
}

// Server-side only: the shuffled options plus where the right answer landed.
export function presentedKey(question: PlacementQuestion): { options: string[]; correctIndex: number } {
  const order = question.options.map((text, index) => ({ text, index }));
  let state = seedFrom(question.id);
  const rand = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    return state / 0x7fffffff;
  };
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const swap = order[i];
    order[i] = order[j];
    order[j] = swap;
  }
  return {
    options: order.map((item) => item.text),
    correctIndex: order.findIndex((item) => item.index === question.correctIndex),
  };
}

// What the level test left on the device, for the pages that need to know the
// student has actually sat it.
export interface StoredPlacement {
  level: PlacementLevel;
  takenAt: number;
  total: number;
  correct: number;
}

const STORED_KEY = "pruffit.placement.v1";

export function readStoredPlacement(): StoredPlacement | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORED_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredPlacement;
    if (!parsed || typeof parsed.takenAt !== "number" || !LEVELS.includes(parsed.level)) return null;
    return parsed;
  } catch {
    return null;
  }
}
