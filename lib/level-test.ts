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

export type GroupId = "zeiten" | "kasus" | "praepositionen" | "wortstellung" | "verben";

export interface GroupDef {
  id: GroupId;
  ar: string;
  de: string;
}

// Five big groups, four questions each: a weakness is only reported for a group
// with at least three answers behind it, never for a single question.
export const GROUPS: GroupDef[] = [
  { id: "zeiten", ar: "الأزمنة", de: "Zeiten" },
  { id: "kasus", ar: "الحالات", de: "Kasus" },
  { id: "praepositionen", ar: "حروف الجر", de: "Präpositionen" },
  { id: "wortstellung", ar: "ترتيب الجملة", de: "Wortstellung" },
  { id: "verben", ar: "الأفعال", de: "Verben" },
];

export interface LevelQuestion {
  id: string;
  level: TestLevel;
  group: GroupId;
  prompt: string;
  options: string[];
  correctIndex: number;
  /** The sub-point inside the group (Arabic). */
  tag: string;
  /** The grammar-map node this sub-point points at. */
  knoten: string;
}

export const LEVEL_QUESTIONS: LevelQuestion[] = [
  // Zeiten — 4
  {
    id: "z-perfekt",
    level: "A2",
    group: "zeiten",
    prompt: "Gestern ___ ich einen Film gesehen.",
    options: ["habe", "war", "werde", "bin"],
    correctIndex: 0,
    tag: "الماضي التام (Perfekt)",
    knoten: "perfekt",
  },
  {
    id: "z-praeteritum",
    level: "A2",
    group: "zeiten",
    prompt: "Als Kind ___ ich oft im See.",
    options: ["schwamm", "schwimme", "geschwommen", "schwimmen"],
    correctIndex: 0,
    tag: "الماضي البسيط (Präteritum)",
    knoten: "praeteritum",
  },
  {
    id: "z-futur",
    level: "B1",
    group: "zeiten",
    prompt: "Nächste Woche ___ wir umziehen.",
    options: ["werden", "sind", "haben", "wird"],
    correctIndex: 0,
    tag: "المستقبل (Futur I)",
    knoten: "futur1",
  },
  {
    id: "z-plusquam",
    level: "B2",
    group: "zeiten",
    prompt: "Nachdem er ___, ging er schlafen.",
    options: ["gegessen hatte", "essen", "isst", "gegessen hat"],
    correctIndex: 0,
    tag: "الماضي الأسبق (Plusquamperfekt)",
    knoten: "plusquamperfekt",
  },

  // Kasus — 4
  {
    id: "k-nominativ",
    level: "A2",
    group: "kasus",
    prompt: "___ Mann dort ist mein Lehrer.",
    options: ["Der", "Den", "Dem", "Des"],
    correctIndex: 0,
    tag: "حالة الفاعل (Nominativ)",
    knoten: "nominativ",
  },
  {
    id: "k-akkusativ",
    level: "A2",
    group: "kasus",
    prompt: "Ich sehe ___ Hund jeden Tag.",
    options: ["den", "der", "dem", "des"],
    correctIndex: 0,
    tag: "حالة المفعول (Akkusativ)",
    knoten: "akkusativ",
  },
  {
    id: "k-dativ",
    level: "B1",
    group: "kasus",
    prompt: "Ich helfe ___ Frau.",
    options: ["der", "die", "den", "dem"],
    correctIndex: 0,
    tag: "المفعول غير المباشر (Dativ)",
    knoten: "dativ",
  },
  {
    id: "k-genitiv",
    level: "B2",
    group: "kasus",
    prompt: "Trotz ___ Regens gingen wir spazieren.",
    options: ["des", "dem", "der", "den"],
    correctIndex: 0,
    tag: "الملكية (Genitiv)",
    knoten: "genitiv",
  },

  // Präpositionen — 4
  {
    id: "p-dativ",
    level: "A2",
    group: "praepositionen",
    prompt: "Ich fahre ___ dem Bus zur Arbeit.",
    options: ["mit", "in", "auf", "bei"],
    correctIndex: 0,
    tag: "حروف الجر الثابتة",
    knoten: "dativpraepositionen",
  },
  {
    id: "p-wechsel-akk",
    level: "A2",
    group: "praepositionen",
    prompt: "Ich hänge das Bild ___ Wand.",
    options: ["an die", "an der", "auf dem", "an dem"],
    correctIndex: 0,
    tag: "حروف الجر المزدوجة + حركة",
    knoten: "wechselpraepositionen",
  },
  {
    id: "p-wechsel-dat",
    level: "B1",
    group: "praepositionen",
    prompt: "Die Katze liegt ___ Sofa.",
    options: ["auf dem", "auf das", "auf den", "auf der"],
    correctIndex: 0,
    tag: "حروف الجر المزدوجة + مكان",
    knoten: "wechselpraepositionen",
  },
  {
    id: "p-temporal",
    level: "B1",
    group: "praepositionen",
    prompt: "Der Kurs beginnt ___ neun Uhr.",
    options: ["um", "am", "in", "an"],
    correctIndex: 0,
    tag: "حروف الجر الزمنية",
    knoten: "temporalepraepositionen",
  },

  // Wortstellung — 4
  {
    id: "w-hauptsatz",
    level: "B1",
    group: "wortstellung",
    prompt: "Morgen ___ nach Berlin.",
    options: ["fahre ich", "ich fahre", "ich nach Berlin fahre", "fahren ich"],
    correctIndex: 0,
    tag: "الجملة الرئيسية (Verb Position 2)",
    knoten: "hauptsatz",
  },
  {
    id: "w-nebensatz",
    level: "B1",
    group: "wortstellung",
    prompt: "Ich bleibe zu Hause, weil ich krank ___.",
    options: ["bin", "habe", "sein", "ist"],
    correctIndex: 0,
    tag: "الجملة الثانوية (Nebensatz)",
    knoten: "nebensatz",
  },
  {
    id: "w-obwohl",
    level: "B1",
    group: "wortstellung",
    prompt: "___ es regnete, gingen wir spazieren.",
    options: ["Obwohl", "Trotzdem", "Deshalb", "Weil"],
    correctIndex: 0,
    tag: "التناقض (obwohl / trotzdem)",
    knoten: "obwohl-trotzdem",
  },
  {
    id: "w-tekomolo",
    level: "B2",
    group: "wortstellung",
    prompt: "Er kommt ___.",
    options: ["heute mit dem Zug aus Hamburg", "aus Hamburg heute mit dem Zug", "mit dem Zug heute aus Hamburg", "heute aus Hamburg mit dem Zug"],
    correctIndex: 0,
    tag: "ترتيب التفاصيل (TeKaMoLo)",
    knoten: "tekomolo",
  },

  // Verben — 4
  {
    id: "v-modal",
    level: "A2",
    group: "verben",
    prompt: "Du ___ heute länger arbeiten.",
    options: ["musst", "müsst", "musstest", "müssen"],
    correctIndex: 0,
    tag: "الأفعال المساعدة (Modalverben)",
    knoten: "modalverben",
  },
  {
    id: "v-trennbar",
    level: "A2",
    group: "verben",
    prompt: "Er ___ heute früh auf.",
    options: ["steht", "aufsteht", "aufstehen", "ansteht"],
    correctIndex: 0,
    tag: "الأفعال المنفصلة",
    knoten: "trennbareverben",
  },
  {
    id: "v-passiv",
    level: "B2",
    group: "verben",
    prompt: "Das Haus ___ 1990 gebaut.",
    options: ["wurde", "wird", "hat", "werden"],
    correctIndex: 0,
    tag: "المبني للمجهول (Passiv)",
    knoten: "passiv",
  },
  {
    id: "v-konjunktiv",
    level: "B2",
    group: "verben",
    prompt: "Wenn ich Zeit ___, würde ich mehr lesen.",
    options: ["hätte", "habe", "haben", "hat"],
    correctIndex: 0,
    tag: "صيغة الشرط (Konjunktiv II)",
    knoten: "konjunktiv2",
  },
];

export const WRITING_TASK = {
  promptAr: "اكتب ٤ لـ٦ جمل عن يومك: إيه اللي بتعمله الصبح، وإيه اللي هتعمله بكرة. استخدم فعلين في الماضي وفعل في المستقبل.",
  promptDe: "Schreib 4–6 Sätze über deinen Tag: Was machst du morgens, und was machst du morgen?",
  minWords: 30,
};

export interface SubPoint {
  tag: string;
  knoten: string;
  correct: number;
  total: number;
  pct: number;
}

export interface GroupStat {
  id: GroupId;
  ar: string;
  de: string;
  correct: number;
  total: number;
  pct: number | null;
  /** At least three answers behind it: below that a percentage would be noise. */
  measured: boolean;
  subPoints: SubPoint[];
}

export interface BandResult {
  band: TestLevel;
  correct: number;
  total: number;
  required: number;
  qualifies: boolean;
}

export interface LevelVerdict {
  level: TestLevel;
  bands: BandResult[];
  correct: number;
  total: number;
  perLevel: Record<TestLevel, { correct: number; total: number }>;
  groups: GroupStat[];
  weakestGroup: GroupStat | null;
  weakSpots: SubPoint[];
  reasonAr: string;
}

export const MIN_EVIDENCE = 3;
/** A band counts only when at least this share of it was answered correctly. */
export const BAND_THRESHOLD_PCT = 80;

export function requiredCorrect(total: number): number {
  return Math.ceil((total * BAND_THRESHOLD_PCT) / 100);
}

// The level is the highest band answered well enough; the weakness is the group
// with the lowest measured score, and the plan follows that group.
export function judgeLevel(answers: Record<string, number>): LevelVerdict {
  const perLevel: Record<TestLevel, { correct: number; total: number }> = {
    A2: { correct: 0, total: 0 },
    B1: { correct: 0, total: 0 },
    B2: { correct: 0, total: 0 },
  };
  const groupMap = new Map<GroupId, GroupStat>();
  for (const def of GROUPS) {
    groupMap.set(def.id, { id: def.id, ar: def.ar, de: def.de, correct: 0, total: 0, pct: null, measured: false, subPoints: [] });
  }
  let correct = 0;

  for (const question of LEVEL_QUESTIONS) {
    const given = answers[question.id];
    const isCorrect = given === question.correctIndex;
    perLevel[question.level].total += 1;
    if (isCorrect) {
      perLevel[question.level].correct += 1;
      correct += 1;
    }
    const group = groupMap.get(question.group);
    if (!group) continue;
    group.total += 1;
    if (isCorrect) group.correct += 1;
    const sub = group.subPoints.find((point) => point.tag === question.tag);
    if (sub) {
      sub.total += 1;
      if (isCorrect) sub.correct += 1;
      sub.pct = Math.round((sub.correct / sub.total) * 100);
    } else {
      group.subPoints.push({
        tag: question.tag,
        knoten: question.knoten,
        correct: isCorrect ? 1 : 0,
        total: 1,
        pct: isCorrect ? 100 : 0,
      });
    }
  }

  const groups = [...groupMap.values()].map((group) => ({
    ...group,
    pct: group.total > 0 ? Math.round((group.correct / group.total) * 100) : null,
    measured: group.total >= MIN_EVIDENCE,
    subPoints: [...group.subPoints].sort((a, b) => a.pct - b.pct),
  }));

  // The threshold is explicit and shown on screen: a band counts when at least
  // 80% of its questions are right. The level is the highest band that clears it.
  const bands: BandResult[] = (["B2", "B1", "A2"] as const).map((band) => {
    const stat = perLevel[band];
    const required = requiredCorrect(stat.total);
    return { band, correct: stat.correct, total: stat.total, required, qualifies: stat.correct >= required };
  });

  let level: TestLevel = "A2";
  for (const band of bands) {
    if (band.qualifies) {
      level = band.band;
      break;
    }
  }
  // Highest band that clears the threshold wins; if none does, A2 is the floor.

  const reasonAr = `الشريحة بتتحسب لو جاوبت ${BAND_THRESHOLD_PCT}٪ على الأقل. أعلى شريحة عدّت العتبة هي ${level}، فمستوى البداية ${level}.`;

  // A group only counts as a weakness when it has enough answers behind it and
  // is not already perfect.
  const measuredGroups = groups.filter((group) => group.measured && group.pct !== null);
  const weakestGroup =
    measuredGroups
      .filter((group) => (group.pct ?? 100) < 100)
      .sort((a, b) => (a.pct ?? 100) - (b.pct ?? 100))[0] ?? null;

  const weakSpots = weakestGroup
    ? weakestGroup.subPoints.filter((point) => point.pct < 100).slice(0, 3)
    : [];

  return { level, bands, correct, total: LEVEL_QUESTIONS.length, perLevel, groups, weakestGroup, weakSpots, reasonAr };
}
