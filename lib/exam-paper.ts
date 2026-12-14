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
import { SCHREIBEN_TASKS, type SchreibenTask } from "./schreiben-data";
import { SCHREIBEN_TASKS_2 } from "./schreiben-2";

export type PaperModel = "1" | "2";
export type PaperLevel = "B1" | "B2";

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
export const SCHREIBEN_PART_MINUTES: Record<PaperLevel, number[]> = {
  B1: [20, 20, 20],
  B2: [50, 25],
};
export const SPRECHEN_PART_MINUTES: Record<PaperLevel, number[]> = {
  B1: [3, 7, 5],
  B2: [8, 7],
};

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
  // Texts that exist in the paper but have no audio yet. They stay on the
  // screen as "not available" instead of disappearing, so a student never
  // thinks the part was fully covered.
  unavailable: { id: string; title: string }[];
  // Items that exist in the paper but cannot be answered until the recording
  // is uploaded. Shown, never scored.
  pendingItems: number;
  missing?: string;
}

export interface SpeakingPart {
  key: string;
  titleAr: string;
  titleDe: string;
  noteAr: string;
  // What the virtual examiner asks in this part, in German. The browser reads
  // them aloud, so the student practises answering a person, not a screen.
  examiner_de: string[];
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
    const all = pool.filter((text) => text.part === part);
    const playable = all.filter((text) => text.audioSrc && !text.audioPending);
    const itemCount = playable.reduce((sum, text) => sum + text.items.length, 0);
    const pendingTexts = all.filter((text) => !text.audioSrc || text.audioPending);
    const unavailable = pendingTexts.map((text) => ({ id: text.id, title: text.title }));
    const pendingItems = pendingTexts.reduce((sum, text) => sum + text.items.length, 0);
    return {
      part,
      texts: playable,
      itemCount,
      pendingItems,
      unavailable,
      missing:
        playable.length === 0
          ? `الجزء ${part} مش متاح في النموذج ده لحد ما يتسجل صوته${unavailable.length ? ` (${unavailable.length} ملف)` : ""}`
          : undefined,
    };
  });
}

export function listeningItemTotal(level: PaperLevel, model: PaperModel): number {
  return listeningGroups(level, model).reduce((sum, group) => sum + group.itemCount, 0);
}

export function writingTasksAll(level: PaperLevel, model: PaperModel): SchreibenTask[] {
  const pool = model === "1" ? SCHREIBEN_TASKS : SCHREIBEN_TASKS_2;
  const wanted = level === "B1" ? 3 : 2;
  const tasks = pool.filter((task) => task.level === level).slice(0, wanted);
  return tasks;
}

export const SPEAKING_PARTS: Record<PaperLevel, SpeakingPart[]> = {
  B1: [
    {
      key: "b1-s1",
      titleAr: "الجزء 1 — تقديم نفسك",
      titleDe: "Teil 1 — Sich vorstellen",
      noteAr: "بتقدم نفسك في دقيقة ونص: الاسم، المكان، الشغل أو الدراسة، الهوايات.",
      examiner_de: [
        "Guten Tag. Wie heißen Sie?",
        "Woher kommen Sie?",
        "Was machen Sie beruflich oder was studieren Sie?",
        "Was machen Sie gern in Ihrer Freizeit?",
      ],
    },
    {
      key: "b1-s2",
      titleAr: "الجزء 2 — عرض موضوع",
      titleDe: "Teil 2 — Etwas präsentieren",
      noteAr: "بتختار موضوع وتقدم عنه عرض قصير، وبعدها بتجاوب على سؤالين.",
      examiner_de: [
        "Präsentieren Sie bitte Ihr Thema. Wie heißt Ihr Thema?",
        "Warum haben Sie dieses Thema gewählt?",
        "Welche Erfahrungen haben Sie damit?",
        "Was ist in Ihrem Land typisch für dieses Thema?",
      ],
    },
    {
      key: "b1-s3",
      titleAr: "الجزء 3 — رد فعل ومناقشة",
      titleDe: "Teil 3 — Feedback geben",
      noteAr: "بتسمع عرض زميلك وبتديه ملاحظة، وبعدها بتجاوب على سؤال.",
      examiner_de: [
        "Was hat Ihnen am Vortrag Ihrer Partnerin gefallen?",
        "Was würden Sie anders machen?",
        "Haben Sie noch eine Frage an Ihre Partnerin?",
      ],
    },
  ],
  B2: [
    {
      key: "b2-s1",
      titleAr: "الجزء 1 — عرض قصير",
      titleDe: "Teil 1 — Kurzvortrag",
      noteAr: "عرض من ٤ دقايق عن موضوع من قايمة، بترتيب ثابت: مقدمة، خبرات، بلدك، إيجابيات وسلبيات، خاتمة.",
      examiner_de: [
        "Stellen Sie Ihr Thema kurz vor.",
        "Welche Erfahrungen haben Sie mit diesem Thema gemacht?",
        "Wie ist die Situation in Ihrem Heimatland?",
        "Welche Vor- und Nachteile sehen Sie?",
        "Wie ist Ihre Meinung dazu?",
      ],
    },
    {
      key: "b2-s2",
      titleAr: "الجزء 2 — مناقشة مع الشريك",
      titleDe: "Teil 2 — Diskussion",
      noteAr: "مناقشة مع زميل: بتتفق وبتختلف وبتدعم رأيك بأمثلة.",
      examiner_de: [
        "Was denken Sie über diesen Vorschlag?",
        "Stimmen Sie zu oder nicht? Warum?",
        "Welche Lösung schlagen Sie vor?",
      ],
    },
  ],
};

export const MODULE_MINUTES = {
  lesen: 65,
  hoeren: HOEREN_TOTAL_MINUTES,
  schreiben: SCHREIBEN_MINUTES,
  sprechen: SPRECHEN_MINUTES,
} as const;
