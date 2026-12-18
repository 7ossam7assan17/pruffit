// The parts of a paper that carry no answer key: timings, writing tasks and
// the speaking parts. Kept apart from exam-paper.ts so a client page can import
// them without dragging the reading and listening data (and its key) along.
import { SCHREIBEN_TASKS, type SchreibenTask } from "./schreiben-data";
import { SCHREIBEN_TASKS_2 } from "./schreiben-2";

export type PaperModel = "1" | "2";
export type PaperLevel = "B1" | "B2";
const HOEREN_TOTAL_MINUTES = 40;
const SCHREIBEN_MINUTES: Record<PaperLevel, number> = { B1: 60, B2: 75 };
const SPRECHEN_MINUTES = 15;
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

export interface SpeakingPart {
  key: string;
  titleAr: string;
  titleDe: string;
  noteAr: string;
  // What the virtual examiner asks in this part, in German. The browser reads
  // them aloud, so the student practises answering a person, not a screen.
  examiner_de: string[];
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
        "بتخطط مع زميلك حاجة مشتركة في حوالي ٣ دقايق: بتقترح، وبتاخد رأيه، وبتوصلوا لقرار مع بعض. (التقديم القصير في أول الامتحان موجود في الإجراء بس مش بيتحسب في الدرجة.)",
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
      titleAr: "الجزء 3 — علّق على عرض الشريك واسأل سؤال",
      titleDe: "Teil 3 — Die Präsentation der Partnerin kommentieren und eine Frage stellen",
      noteAr:
        "بعد عرض زميلك، بتعلّق على عرضه في حوالي دقيقتين: إيه اللي عجبك فيه، وإيه اللي كنت هتعمله غير كده، وبعدها بتسأله سؤال واحد عن الموضوع.",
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
export const MODEL_LABEL_AR: Record<PaperModel, string> = {
  "1": "نموذج 1",
  "2": "نموذج 2",
};
