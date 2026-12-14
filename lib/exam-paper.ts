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
// Goethe gives an approximate clock per task for Sprechen (B1: 3+3+2, B2: 4+5
// minutes, bfu.goethe.de Modellsatz pages), so these are the official figures,
// not our own division.
export const SPRECHEN_PART_MINUTES: Record<PaperLevel, number[]> = {
  B1: [3, 3, 2],
  B2: [4, 5],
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
  // Texts whose recording is not uploaded yet. The browser reads them with the
  // device's German voice instead, so they are scored like any other text and
  // this list only drives the "we read it to you" note on screen.
  voiceOnly: string[];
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
      titleAr: "الجزء 1 — التخطيط المشترك",
      titleDe: "Teil 1 — Gemeinsam etwas planen",
      noteAr:
        "بتخطط مع زميلك حاجة مشتركة في حوالي ٣ دقايق: بتقترح، وبتاخد رأيه، وبتوصلوا لقرار مع بعض. (تقديم نفسك مش جزء رسمي في B1.)",
      examiner_de: [
        "Wir möchten für unseren Deutschkurs etwas planen. Wann und wo sollen wir uns treffen?",
        "Was sollen wir mitbringen, und wer kümmert sich um was?",
        "Was meinen Sie zu meinem Vorschlag?",
        "Sind Sie damit einverstanden, oder haben Sie eine andere Idee?",
      ],
    },
    {
      key: "b1-s2",
      titleAr: "الجزء 2 — عرض موضوع",
      titleDe: "Teil 2 — Ein Thema präsentieren",
      noteAr: "بتختار موضوع وتقدم عنه عرض قصير في حوالي ٣ دقايق، وبعدها بتجاوب على أسئلة.",
      examiner_de: [
        "Präsentieren Sie bitte Ihr Thema. Wie heißt Ihr Thema?",
        "Warum haben Sie dieses Thema gewählt?",
        "Welche Erfahrungen haben Sie damit?",
        "Was ist in Ihrem Land typisch für dieses Thema?",
      ],
    },
    {
      key: "b1-s3",
      titleAr: "الجزء 3 — عن موضوع زميلك",
      titleDe: "Teil 3 — Über das Thema der Partnerin sprechen",
      noteAr: "بتتكلم عن موضوع زميلك في حوالي دقيقتين: بتقول رأيك، وبتدّي ملاحظة، وبتجاوب على أسئلته.",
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
      noteAr: "عرض في حوالي ٤ دقايق عن موضوع من قايمة، بترتيب ثابت: مقدمة، خبرات، بلدك، إيجابيات وسلبيات، خاتمة، وبعدها بتتكلم مع زميلك عن موضوعك.",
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
      noteAr: "مناقشة مع زميل في حوالي ٥ دقايق: بتتفق وبتختلف وبتدعم رأيك بأمثلة.",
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
