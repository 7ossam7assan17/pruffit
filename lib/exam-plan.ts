// The parts of a paper that carry no answer key: timings, writing tasks and
// the speaking parts. Kept apart from exam-paper.ts so a client page can import
// them without dragging the reading and listening data (and its key) along.
import { SCHREIBEN_TASKS, type SchreibenTask } from "./schreiben-data";
import { SCHREIBEN_TASKS_2 } from "./schreiben-2";
import { SPEAKING_A1_1, SPEAKING_A1_2, SPEAKING_A2_1, SPEAKING_A2_2 } from "./sprechen-a1-a2";

export type PaperModel = "1" | "2";
export type PaperLevel = "A1" | "A2" | "B1" | "B2";
// Official module clocks (Goethe Modellsatz / Durchführungsbestimmungen):
// A1 Lesen 25, Hören 20, Schreiben 20, Sprechen 15 — A2 Lesen 30, Hören 30,
// Schreiben 30, Sprechen 15 — B1 65/40/60/15 — B2 65/40/75/15.
const HOEREN_MINUTES: Record<PaperLevel, number> = { A1: 20, A2: 30, B1: 40, B2: 40 };
const LESEN_MINUTES: Record<PaperLevel, number> = { A1: 25, A2: 30, B1: 65, B2: 65 };
const SCHREIBEN_MINUTES: Record<PaperLevel, number> = { A1: 20, A2: 30, B1: 60, B2: 75 };
const SPRECHEN_MINUTES = 15;
// Goethe publishes the total per module, not a clock per part. For A1 and A2
// these are our division of the official total; the B1/B2 rows are the official
// per-task figures.
export const SCHREIBEN_PART_MINUTES: Record<PaperLevel, number[]> = {
  A1: [10, 10],
  A2: [10, 20],
  B1: [20, 20, 20],
  B2: [50, 25],
};
// Goethe gives an approximate clock per task for Sprechen (B1: 3+3+2, B2: 4+5
// minutes, bfu.goethe.de Modellsatz pages), so these are the official figures,
// not our own division.
export const SPRECHEN_PART_MINUTES: Record<PaperLevel, number[]> = {
  A1: [5, 5, 5],
  A2: [5, 5, 5],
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
  A1: SPEAKING_A1_1,
  A2: SPEAKING_A2_1,
  B1: [
    {
      key: "b1-s1",
      titleAr: "الجزء 1 — التخطيط المشترك",
      titleDe: "Teil 1 — Gemeinsam etwas planen",
      noteAr:
        "تخطط مع زميلك حاجة مشتركة في حوالي ٣ دقائق: تقترح، وتأخذ رأيه، وتوصلوا لقرار مع بعض. (التقديم القصير في أول الامتحان موجود في الإجراء فقط ولا يُحتسب في الدرجة.)",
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
      noteAr: "تختار موضوع وتقدم عنه عرض قصير في حوالي ٣ دقائق، وبعدها تجاوب على أسئلة.",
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
        "بعد عرض زميلك، تعلّق على عرضه في حوالي دقيقتين: ما الذي أعجبك فيه، وما الذي كنت ستعمله غير ذلك، ثم تسأله سؤالًا واحدًا عن الموضوع.",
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
      noteAr: "عرض في حوالي ٤ دقائق عن موضوع من قايمة، ترتيب ثابت: مقدمة، خبرات، بلدك، إيجابيات وسلبيات، خاتمة، وبعدها تتكلم مع زميلك عن موضوعك.",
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
      noteAr: "مناقشة مع زميل في حوالي ٥ دقائق: تتفق وتختلف وتدعم رأيك بأمثلة.",
      examiner_de: [
        "Was denken Sie über diesen Vorschlag?",
        "Stimmen Sie zu oder nicht? Warum?",
        "Welche Lösung schlagen Sie vor?",
      ],
    },
  ],
};

export const MODULE_MINUTES: Record<
  PaperLevel,
  { lesen: number; hoeren: number; schreiben: number; sprechen: number }
> = {
  A1: { lesen: LESEN_MINUTES.A1, hoeren: HOEREN_MINUTES.A1, schreiben: SCHREIBEN_MINUTES.A1, sprechen: SPRECHEN_MINUTES },
  A2: { lesen: LESEN_MINUTES.A2, hoeren: HOEREN_MINUTES.A2, schreiben: SCHREIBEN_MINUTES.A2, sprechen: SPRECHEN_MINUTES },
  B1: { lesen: LESEN_MINUTES.B1, hoeren: HOEREN_MINUTES.B1, schreiben: SCHREIBEN_MINUTES.B1, sprechen: SPRECHEN_MINUTES },
  B2: { lesen: LESEN_MINUTES.B2, hoeren: HOEREN_MINUTES.B2, schreiben: SCHREIBEN_MINUTES.B2, sprechen: SPRECHEN_MINUTES },
};

// A1 and A2 carry a second set of speaking tasks so the two papers do not ask
// the same topics; B1 and B2 run the same speaking parts in both models.
export function speakingParts(level: PaperLevel, model: PaperModel): SpeakingPart[] {
  if (level === "A1") return model === "1" ? SPEAKING_A1_1 : SPEAKING_A1_2;
  if (level === "A2") return model === "1" ? SPEAKING_A2_1 : SPEAKING_A2_2;
  return SPEAKING_PARTS[level];
}
export const MODEL_LABEL_AR: Record<PaperModel, string> = {
  "1": "نموذج 1",
  "2": "نموذج 2",
};
