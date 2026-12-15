import { spreadOptions } from "./option-order";

// A ten-minute placement test: a small bank per level, an adaptive walk up and
// down it, and a verdict read off the answers actually given. No model call and
// no hidden score: the verdict is the highest level answered well enough.

export type PlacementLevel = "A1" | "A2" | "B1" | "B2";
export const LEVELS: PlacementLevel[] = ["A1", "A2", "B1", "B2"];
export const MAX_QUESTIONS = 15;
export const TIME_LIMIT_SECONDS = 10 * 60;

export interface PlacementQuestion {
  id: string;
  level: PlacementLevel;
  prompt: string;
  options: string[];
  correctIndex: number;
  topic: string;
}

const RAW_QUESTIONS: PlacementQuestion[] = [
  // A1
  { id: "a1-1", level: "A1", prompt: "Ich ___ aus Ägypten.", options: ["komme", "kommt", "kommen", "kommst"], correctIndex: 0, topic: "تصريف الفعل" },
  { id: "a1-2", level: "A1", prompt: "Das ist ___ Buch.", options: ["ein", "eine", "einen", "einem"], correctIndex: 0, topic: "أدوات النكرة" },
  { id: "a1-3", level: "A1", prompt: "___ heißt du?", options: ["Wie", "Wo", "Was", "Wer"], correctIndex: 0, topic: "أدوات السؤال" },
  { id: "a1-4", level: "A1", prompt: "Ich habe zwei ___.", options: ["Kinder", "Kind", "Kindes", "Kindern"], correctIndex: 0, topic: "الجمع" },
  { id: "a1-5", level: "A1", prompt: "Wir ___ am Montag in Berlin.", options: ["sind", "ist", "bin", "seid"], correctIndex: 0, topic: "فعل sein" },
  { id: "a1-6", level: "A1", prompt: "Das Gegenteil von „groß“ ist ___.", options: ["klein", "lang", "alt", "neu"], correctIndex: 0, topic: "المفردات" },

  // A2
  { id: "a2-1", level: "A2", prompt: "Gestern ___ ich einen Film gesehen.", options: ["habe", "bin", "war", "hatte"], correctIndex: 0, topic: "الماضي التام" },
  { id: "a2-2", level: "A2", prompt: "Ich fahre ___ dem Bus zur Arbeit.", options: ["mit", "in", "auf", "bei"], correctIndex: 0, topic: "حروف الجر" },
  { id: "a2-3", level: "A2", prompt: "Kannst du ___ das Buch geben?", options: ["mir", "mich", "ich", "mein"], correctIndex: 0, topic: "الضمائر" },
  { id: "a2-4", level: "A2", prompt: "Sie ist ___ als ich.", options: ["älter", "alt", "am ältesten", "alte"], correctIndex: 0, topic: "المقارنة" },
  { id: "a2-5", level: "A2", prompt: "Wenn ich Zeit ___, komme ich mit.", options: ["habe", "hat", "haben", "hätte"], correctIndex: 0, topic: "الجمل الشرطية" },
  { id: "a2-6", level: "A2", prompt: "Er wohnt ___ Berlin.", options: ["in", "nach", "zu", "bei"], correctIndex: 0, topic: "حروف الجر" },

  // B1
  { id: "b1-1", level: "B1", prompt: "Ich interessiere mich ___ Politik.", options: ["für", "an", "auf", "über"], correctIndex: 0, topic: "حروف الجر مع الأفعال" },
  { id: "b1-2", level: "B1", prompt: "Obwohl es regnete, ___ wir spazieren.", options: ["gingen", "gehen", "gegangen", "ging"], correctIndex: 0, topic: "الروابط" },
  { id: "b1-3", level: "B1", prompt: "Das ist der Mann, ___ ich gestern getroffen habe.", options: ["den", "der", "dem", "dessen"], correctIndex: 0, topic: "الجملة الوصلية" },
  { id: "b1-4", level: "B1", prompt: "Ich lasse mein Auto ___.", options: ["reparieren", "repariert", "repariere", "zu reparieren"], correctIndex: 0, topic: "lassen" },
  { id: "b1-5", level: "B1", prompt: "Sie hat sich ___ die Prüfung vorbereitet.", options: ["auf", "für", "an", "über"], correctIndex: 0, topic: "حروف الجر مع الأفعال" },
  { id: "b1-6", level: "B1", prompt: "Er tut so, ___ er alles wüsste.", options: ["als", "wie", "wenn", "dass"], correctIndex: 0, topic: "als / wie" },

  // B2
  { id: "b2-1", level: "B2", prompt: "Es wäre besser, ___ wir früher anfangen.", options: ["wenn", "dass", "als", "ob"], correctIndex: 0, topic: "Konjunktiv II" },
  { id: "b2-2", level: "B2", prompt: "Die Maßnahme, ___ die Regierung beschlossen hat, ist umstritten.", options: ["die", "der", "den", "das"], correctIndex: 0, topic: "الجملة الوصلية" },
  { id: "b2-3", level: "B2", prompt: "Er hätte das ___ können.", options: ["machen", "gemacht", "macht", "mache"], correctIndex: 0, topic: "الأفعال الشرطية" },
  { id: "b2-4", level: "B2", prompt: "Je mehr ich lerne, ___ besser verstehe ich.", options: ["desto", "umso mehr", "wie", "so"], correctIndex: 0, topic: "je … desto" },
  { id: "b2-5", level: "B2", prompt: "Trotz ___ Regens gingen wir spazieren.", options: ["des", "dem", "der", "den"], correctIndex: 0, topic: "حروف الجر + Genitiv" },
  { id: "b2-6", level: "B2", prompt: "Er ist nicht so erfahren, ___ er behauptet.", options: ["wie", "als", "dass", "ob"], correctIndex: 0, topic: "als / wie" },
];

// The answer positions are spread so "always the first option" is not a strategy.
export const QUESTIONS: PlacementQuestion[] = spreadOptions(RAW_QUESTIONS);


export interface AnsweredQuestion {
  id: string;
  level: PlacementLevel;
  correct: boolean;
}

export function questionById(id: string): PlacementQuestion | undefined {
  return QUESTIONS.find((question) => question.id === id);
}

// Picks the next question at the requested level, then widens the search to the
// nearest levels so a short bank never ends the test early.
export function nextQuestion(askedIds: string[], level: PlacementLevel): PlacementQuestion | null {
  const asked = new Set(askedIds);
  const start = LEVELS.indexOf(level);
  for (const distance of [0, 1, 2, 3]) {
    for (const direction of distance === 0 ? [0] : [-1, 1]) {
      const index = start + direction * distance;
      if (index < 0 || index >= LEVELS.length) continue;
      const candidate = QUESTIONS.find((question) => question.level === LEVELS[index] && !asked.has(question.id));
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
export function judge(answers: AnsweredQuestion[]): PlacementVerdict {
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
    const question = questionById(answer.id);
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
export function presented(question: PlacementQuestion): { options: string[]; correctIndex: number } {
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
