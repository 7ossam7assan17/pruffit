// The short placement test that opens the new-student path: twenty graded
// questions walking from A2 to B2, then a short writing task. The level and the
// three weak spots are read off the answers actually given — nothing is invented
// and nothing is hidden: the screen shows the count behind every verdict.

export type TestLevel = "A2" | "B1" | "B2";

export interface LevelQuestion {
  id: string;
  level: TestLevel;
  prompt: string;
  options: string[];
  correctIndex: number;
  /** Arabic tag the weakness list is built from. */
  tag: string;
  /** The grammar-map node this tag points at. */
  knoten: string;
}

export const LEVEL_QUESTIONS: LevelQuestion[] = [
  // A2 — seven
  {
    id: "a2-perfekt",
    level: "A2",
    prompt: "Gestern ___ ich einen Film gesehen.",
    options: ["habe", "war", "werde", "bin"],
    correctIndex: 0,
    tag: "الماضي التام (Perfekt)",
    knoten: "perfekt",
  },
  {
    id: "a2-dativprep",
    level: "A2",
    prompt: "Ich fahre ___ dem Bus zur Arbeit.",
    options: ["mit", "in", "auf", "bei"],
    correctIndex: 0,
    tag: "حروف الجر الثابتة",
    knoten: "dativpraepositionen",
  },
  {
    id: "a2-dativpron",
    level: "A2",
    prompt: "Kannst du ___ das Buch geben?",
    options: ["mir", "mich", "ich", "mein"],
    correctIndex: 0,
    tag: "حالة المفعول غير المباشر (Dativ)",
    knoten: "dativ",
  },
  {
    id: "a2-wechsel",
    level: "A2",
    prompt: "Ich hänge das Bild ___ Wand.",
    options: ["an die", "an der", "auf dem", "an dem"],
    correctIndex: 0,
    tag: "حروف الجر المزدوجة",
    knoten: "wechselpraepositionen",
  },
  {
    id: "a2-modal",
    level: "A2",
    prompt: "Du ___ heute länger arbeiten.",
    options: ["musst", "müsst", "musstest", "müssen"],
    correctIndex: 0,
    tag: "الأفعال المساعدة (Modalverben)",
    knoten: "modalverben",
  },
  {
    id: "a2-trennbar",
    level: "A2",
    prompt: "Er ___ heute früh auf.",
    options: ["steht", "aufsteht", "aufstehen", "ansteht"],
    correctIndex: 0,
    tag: "الأفعال المنفصلة",
    knoten: "trennbareverben",
  },
  {
    id: "a2-komparativ",
    level: "A2",
    prompt: "Sie ist ___ als ich.",
    options: ["älter", "alt", "am ältesten", "alte"],
    correctIndex: 0,
    tag: "المقارنة (Komparativ)",
    knoten: "nominativ",
  },

  // B1 — seven
  {
    id: "b1-nebensatz",
    level: "B1",
    prompt: "Ich bleibe zu Hause, weil ich krank ___.",
    options: ["bin", "habe", "sein", "ist"],
    correctIndex: 0,
    tag: "الجملة الثانوية (Nebensatz)",
    knoten: "nebensatz",
  },
  {
    id: "b1-relativ",
    level: "B1",
    prompt: "Das ist der Mann, ___ ich gestern getroffen habe.",
    options: ["den", "der", "dem", "dessen"],
    correctIndex: 0,
    tag: "الجملة الوصفية (Relativsatz)",
    knoten: "relativsatz",
  },
  {
    id: "b1-obwohl",
    level: "B1",
    prompt: "___ es regnete, gingen wir spazieren.",
    options: ["Obwohl", "Trotzdem", "Deshalb", "Weil"],
    correctIndex: 0,
    tag: "التناقض (obwohl / trotzdem)",
    knoten: "obwohl-trotzdem",
  },
  {
    id: "b1-verbprep",
    level: "B1",
    prompt: "Ich interessiere mich ___ Politik.",
    options: ["für", "an", "auf", "über"],
    correctIndex: 0,
    tag: "أفعال بحروف جر",
    knoten: "verbenmitpraeposition",
  },
  {
    id: "b1-hauptsatz",
    level: "B1",
    prompt: "Morgen ___ nach Berlin.",
    options: ["fahre ich", "ich fahre", "ich nach Berlin fahre", "fahren ich"],
    correctIndex: 0,
    tag: "الجملة الرئيسية (Verb Position 2)",
    knoten: "hauptsatz",
  },
  {
    id: "b1-dativ",
    level: "B1",
    prompt: "Ich helfe ___ Frau.",
    options: ["der", "die", "den", "dem"],
    correctIndex: 0,
    tag: "حالة المفعول غير المباشر (Dativ)",
    knoten: "dativ",
  },
  {
    id: "b1-umzu",
    level: "B1",
    prompt: "Ich spreche langsam, ___ du mich verstehst.",
    options: ["damit", "um", "um zu", "deshalb"],
    correctIndex: 0,
    tag: "الهدف (um … zu / damit)",
    knoten: "umzu-damit",
  },

  // B2 — six
  {
    id: "b2-passiv",
    level: "B2",
    prompt: "Das Haus ___ 1990 gebaut.",
    options: ["wurde", "wird", "hat", "werden"],
    correctIndex: 0,
    tag: "المبني للمجهول (Passiv)",
    knoten: "passiv",
  },
  {
    id: "b2-konjunktiv",
    level: "B2",
    prompt: "Wenn ich Zeit ___, würde ich mehr lesen.",
    options: ["hätte", "habe", "haben", "hat"],
    correctIndex: 0,
    tag: "صيغة الشرط (Konjunktiv II)",
    knoten: "konjunktiv2",
  },
  {
    id: "b2-genitiv",
    level: "B2",
    prompt: "Trotz ___ Regens gingen wir spazieren.",
    options: ["des", "dem", "der", "den"],
    correctIndex: 0,
    tag: "حالة الملكية (Genitiv)",
    knoten: "genitiv",
  },
  {
    id: "b2-plusquam",
    level: "B2",
    prompt: "Nachdem er ___, ging er schlafen.",
    options: ["gegessen hatte", "essen", "isst", "gegessen hat"],
    correctIndex: 0,
    tag: "الماضي الأسبق (Plusquamperfekt)",
    knoten: "plusquamperfekt",
  },
  {
    id: "b2-relativ",
    level: "B2",
    prompt: "Die Maßnahme, ___ die Regierung beschlossen hat, ist umstritten.",
    options: ["die", "der", "den", "das"],
    correctIndex: 0,
    tag: "الجملة الوصفية (Relativsatz)",
    knoten: "relativsatz",
  },
  {
    id: "b2-tekomolo",
    level: "B2",
    prompt: "Er kommt ___.",
    options: ["heute mit dem Zug aus Hamburg", "aus Hamburg heute mit dem Zug", "mit dem Zug heute aus Hamburg", "heute aus Hamburg mit dem Zug"],
    correctIndex: 0,
    tag: "ترتيب التفاصيل (TeKaMoLo)",
    knoten: "tekomolo",
  },
];

export const WRITING_TASK = {
  promptAr: "اكتب ٤ لـ٦ جمل عن يومك: إيه اللي بتعمله الصبح، وإيه اللي هتعمله بكرة. استخدم فعلين في الماضي وفعل في المستقبل.",
  promptDe: "Schreib 4–6 Sätze über deinen Tag: Was machst du morgens, und was machst du morgen?",
  minWords: 30,
};

export interface WeakSpot {
  tag: string;
  knoten: string;
  correct: number;
  total: number;
  pct: number;
}

export interface LevelVerdict {
  level: TestLevel;
  correct: number;
  total: number;
  perLevel: Record<TestLevel, { correct: number; total: number }>;
  weakSpots: WeakSpot[];
  reasonAr: string;
}

// The level is the highest band answered well enough, read off the counts.
export function judgeLevel(answers: Record<string, number>): LevelVerdict {
  const perLevel: Record<TestLevel, { correct: number; total: number }> = {
    A2: { correct: 0, total: 0 },
    B1: { correct: 0, total: 0 },
    B2: { correct: 0, total: 0 },
  };
  const byTag = new Map<string, WeakSpot>();
  let correct = 0;

  for (const question of LEVEL_QUESTIONS) {
    const given = answers[question.id];
    const isCorrect = given === question.correctIndex;
    perLevel[question.level].total += 1;
    if (isCorrect) {
      perLevel[question.level].correct += 1;
      correct += 1;
    }
    const spot = byTag.get(question.tag) ?? {
      tag: question.tag,
      knoten: question.knoten,
      correct: 0,
      total: 0,
      pct: 0,
    };
    spot.total += 1;
    if (isCorrect) spot.correct += 1;
    byTag.set(question.tag, spot);
  }

  let level: TestLevel = "A2";
  let reasonAr = "أجوبتك في مستوى A2 — هنبدأ من الأساسيات ونبني عليها.";
  if (perLevel.B1.correct >= 5 && perLevel.B2.correct >= 4) {
    level = "B2";
    reasonAr = `جاوبت ${perLevel.B2.correct} من ${perLevel.B2.total} في أسئلة B2 و${perLevel.B1.correct} من ${perLevel.B1.total} في B1، فمستوى البداية B2.`;
  } else if (perLevel.B1.correct >= 4) {
    level = "B1";
    reasonAr = `جاوبت ${perLevel.B1.correct} من ${perLevel.B1.total} في أسئلة B1، فمستوى البداية B1.`;
  } else {
    reasonAr = `جاوبت ${perLevel.A2.correct} من ${perLevel.A2.total} في أسئلة A2 و${perLevel.B1.correct} من ${perLevel.B1.total} في B1، فمستوى البداية A2.`;
  }

  const weakSpots = [...byTag.values()]
    .map((spot) => ({ ...spot, pct: spot.total > 0 ? Math.round((spot.correct / spot.total) * 100) : 0 }))
    .sort((a, b) => a.pct - b.pct || a.tag.localeCompare(b.tag))
    .slice(0, 3);

  return { level, correct, total: LEVEL_QUESTIONS.length, perLevel, weakSpots, reasonAr };
}
