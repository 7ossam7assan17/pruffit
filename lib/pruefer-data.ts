// The examiner simulator follows the official module structure, not an
// invented one: Goethe-Zertifikat B1 Sprechen has three Teile (gemeinsam
// planen ca. 3 Min., ein Thema präsentieren ca. 3 Min., über ein Thema
// sprechen) and B2 has two (Vortrag ca. 4 Min. mit Fragen, Diskussion ca.
// 5 Min.). Source: the official Modellsatz pages on goethe.de.

export type PrueferLevel = "B1" | "B2";

export interface PrueferPhase {
  id: string;
  titleAr: string;
  titleDe: string;
  minutes: number;
  examinerRoleDe: string;
  taskDe: string;
  goalsDe: string[];
  openingDe: string;
  tipsAr: string[];
  /** Other topics for the same part, so practice is not one fixed prompt. */
  altTopicsDe?: string[];
}

export interface PrueferLevelConfig {
  level: PrueferLevel;
  totalMinutes: number;
  noteAr: string;
  phases: PrueferPhase[];
}

export const PRUEFER: Record<PrueferLevel, PrueferLevelConfig> = {
  B1: {
    level: "B1",
    totalMinutes: 15,
    noteAr: "الوحدة الرسمية ١٥ دقيقة لكل اثنين مع بعض. هنا تتدرب لوحدك، فالوقت موزّع على المراحل.",
    phases: [
      {
        id: "b1-teil1",
        titleAr: "Teil 1 — تخطيط مشترك",
        titleDe: "Etwas gemeinsam planen",
        minutes: 3,
        examinerRoleDe:
          "Du bist der Gesprächspartner beim Goethe-Zertifikat B1, Teil 1. Du planst mit dem Kandidaten etwas zusammen (ca. 3 Minuten). Du machst eigene Vorschläge, widersprichst freundlich, wenn du anderer Meinung bist, und fragst nach, wenn der Kandidat nur zustimmt und nichts beiträgt.",
        taskDe:
          "Planen Sie mit Ihrem Partner etwas gemeinsam: Sie möchten für die Klasse ein Abschiedsfest organisieren. Entscheiden Sie zusammen über Ort, Datum, Essen und Aufgaben.",
        goalsDe: [
          "Eigene Vorschläge machen",
          "Auf Vorschläge des Partners eingehen und widersprechen",
          "Sich auf ein Ergebnis einigen",
        ],
        openingDe:
          "Hallo! Wir sollen ja zusammen ein Abschiedsfest für die Klasse planen. Hast du schon eine Idee, wann wir das machen?",
        tipsAr: ["لا تكتفِ بالموافقة، اقترح أنت أيضًا", "لو لم تكن موافقًا، قل لماذا بلطف", "اتفقوا على قرار في الآخر"],
      },
      {
        id: "b1-teil2",
        titleAr: "Teil 2 — تقديم موضوع",
        titleDe: "Ein Thema präsentieren",
        minutes: 3,
        examinerRoleDe:
          "Du bist der Prüfer beim Goethe-Zertifikat B1, Teil 2. Der Kandidat präsentiert ca. 3 Minuten ein Thema. Du hörst zu, nickst, und unterbrichst höchstens einmal kurz mit einer Zwischenfrage, wenn etwas unklar bleibt. Du bewertest noch nicht.",
        taskDe:
          "Präsentieren Sie das Thema „Handy im Alltag“. Sprechen Sie über Ihre eigene Erfahrung, die Situation in Ihrem Heimatland, Vor- und Nachteile, und sagen Sie Ihre Meinung.",
        goalsDe: [
          "Struktur: Einleitung, Erfahrung, Heimatland, Vor- und Nachteile, Meinung",
          "Etwa 3 Minuten durchgehend sprechen",
          "Beispiele nennen",
        ],
        openingDe: "Guten Tag. Sie präsentieren jetzt zum Thema „Handy im Alltag“. Bitte fangen Sie an.",
        tipsAr: ["قسّم كلامك: تجربتك، بلدك، المميزات والعيوب، رأيك", "ادّي مثال", "متقفش لو نسيت — كمّل بجملة بسيطة"],
      },
      {
        id: "b1-teil3",
        titleAr: "Teil 3 — علّق على عرض الشريك واسأل سؤال",
        titleDe: "Die Präsentation der Partnerin kommentieren und eine Frage stellen",
        minutes: 2,
        examinerRoleDe:
          "Du bist der Prüfer beim Goethe-Zertifikat B1, Teil 3. Der Kandidat hat die Präsentation seiner Partnerin gehört. Du achtest darauf, dass er darauf eingeht: Was hat ihm gefallen, was würde er anders machen, und stellt er am Ende eine passende Frage zum Thema.",
        taskDe:
          "Kommentieren Sie die Präsentation Ihrer Partnerin: Was hat Ihnen gefallen, und was würden Sie anders machen? Stellen Sie danach eine Frage zum Thema Ihrer Partnerin.",
        goalsDe: [
          "Auf die Präsentation der Partnerin eingehen",
          "Eine eigene Einschätzung geben und begründen",
          "Eine passende Frage zum Thema stellen",
        ],
        openingDe: "Danke. Ich habe noch zwei Fragen: Wie sehen Sie das selbst — verbringen Sie zu viel Zeit am Handy?",
        tipsAr: ["برّر إجابتك بـ weil", "لو لم تفهم السؤال، اسأل: Können Sie die Frage bitte wiederholen?", "رد على رأيه قبل رأيك"],
      },
    ],
  },
  B2: {
    level: "B2",
    totalMinutes: 15,
    noteAr: "الوحدة الرسمية ١٥ دقيقة + ١٥ دقيقة تحضير قبلها. هنا تتدرب على الجزئين الأساسيين.",
    phases: [
      {
        id: "b2-teil1",
        titleAr: "Teil 1 — محاضرة قصيرة وأسئلة",
        titleDe: "Vortrag halten und Fragen beantworten",
        minutes: 4,
        examinerRoleDe:
          "Du bist der Prüfer beim Goethe-Zertifikat B2, Teil 1. Der Kandidat hält ca. 4 Minuten einen Vortrag. Du unterbrichst einmal kurz, wenn ein Punkt unklar bleibt, und stellst danach zwei Rückfragen, die wirklich nachhaken.",
        taskDe:
          "Halten Sie einen kurzen Vortrag (ca. 4 Minuten) zum Thema „Arbeiten im Homeoffice — Chance oder Risiko?“. Struktur: Einleitung, Situation, Argumente mit Beispielen, eigene Meinung, Schluss. Danach beantworten Sie Rückfragen.",
        goalsDe: [
          "Klare Struktur mit Einleitung und Schluss",
          "Argumente mit Beispielen belegen",
          "Auf Rückfragen präzise antworten",
        ],
        openingDe:
          "Guten Tag. Ihr Vortrag zum Thema „Arbeiten im Homeoffice“ — bitte beginnen Sie mit der Einleitung.",
        tipsAr: ["ابدأ بهيكل واضح", "ادّي مثال لكل حجة", "في الأسئلة جاوب بجملة مباشرة الأول"],
        altTopicsDe: [
          "Halten Sie einen kurzen Vortrag (ca. 4 Minuten) zum Thema „Ehrenamt — Zeit, die sich lohnt?“. Struktur: Einleitung, Situation, Argumente mit Beispielen, eigene Meinung, Schluss.",
          "Halten Sie einen kurzen Vortrag (ca. 4 Minuten) zum Thema „Soziale Medien im Beruf — nützlich oder ablenkend?“. Struktur: Einleitung, Situation, Argumente mit Beispielen, eigene Meinung, Schluss.",
          "Halten Sie einen kurzen Vortrag (ca. 4 Minuten) zum Thema „Leben in der Großstadt oder auf dem Land?“. Struktur: Einleitung, Situation, Argumente mit Beispielen, eigene Meinung, Schluss.",
        ],
      },
      {
        id: "b2-teil2",
        titleAr: "Teil 2 — مناقشة وجهات النظر",
        titleDe: "Argumente pro und contra erörtern",
        minutes: 5,
        examinerRoleDe:
          "Du bist der Gesprächspartner beim Goethe-Zertifikat B2, Teil 2. Ihr diskutiert eine strittige Frage (ca. 5 Minuten). Du vertrittst klar die Gegenposition, unterbrichst den Kandidaten höflich, wenn er ausweicht, und verlangst Belege für Behauptungen.",
        taskDe:
          "Diskutieren Sie die Frage: „Sollten Unternehmen Homeoffice verpflichtend anbieten?“ Vertreten Sie Ihre Position mit Argumenten und Beispielen, gehen Sie auf die Gegenargumente ein und versuchen Sie, sich zu einigen oder klar zu widersprechen.",
        goalsDe: [
          "Eigene Position klar vertreten",
          "Auf Gegenargumente eingehen",
          "Belege oder Beispiele nennen",
          "Höflich widersprechen und nachfragen",
        ],
        openingDe:
          "Ich fange an: Ich finde, Homeoffice sollte Pflicht sein — das ist gut für Familien und für die Umwelt. Was sagen Sie dazu?",
        tipsAr: ["اعترف بوجهة نظر الخصم ثم رد", "استخدم: Das sehe ich anders, weil …", "اطلب توضيح لو الكلام عام"],
        altTopicsDe: [
          "Diskutieren Sie die Frage: „Sollten Studierende für ihr Studium bezahlen?“ Vertreten Sie Ihre Position mit Argumenten und Beispielen und gehen Sie auf die Gegenargumente ein.",
          "Diskutieren Sie die Frage: „Ist es sinnvoll, Autos aus den Innenstädten zu verbannen?“ Vertreten Sie Ihre Position mit Argumenten und Beispielen und gehen Sie auf die Gegenargumente ein.",
          "Diskutieren Sie die Frage: „Sollten Kinder schon in der Grundschule programmieren lernen?“ Vertreten Sie Ihre Position mit Argumenten und Beispielen und gehen Sie auf die Gegenargumente ein.",
        ],
      },
    ],
  },
};

export function prueferFor(level: PrueferLevel): PrueferLevelConfig {
  return PRUEFER[level];
}
