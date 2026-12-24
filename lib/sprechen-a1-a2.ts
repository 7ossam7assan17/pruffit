// The speaking part of the A1 and A2 papers. The structure is the official one:
// A1 has three parts (sich vorstellen, um Informationen bitten und geben, Bitten
// formulieren), A2 has three parts (Fragen zur Person, von sich erzählen,
// gemeinsam etwas planen) — Goethe Modellsatz A1 (sd_1_modellsatz.pdf) and
// Modellsatz A2 Erwachsene, Kandidatenblätter Sprechen.
//
// Each level gets two sets, one per paper, so the two models do not ask the same
// topics. The examiner's lines are what the browser reads aloud, so the student
// practises answering a person, not a screen.
import type { SpeakingPart } from "./exam-plan";

const A1_TEIL_1 = (key: string): SpeakingPart => ({
  key,
  titleAr: "الجزء 1 — قدّم نفسك",
  titleDe: "Teil 1 — Sich vorstellen",
  noteAr:
    "تقدم نفسك في دقيقة تقريبًا: الاسم، السن، البلد، مكان السكن، اللغات، الشغل، والهواية. جمل قصيرة كاملة، ولو مفهمتش سؤال تقدر تقول Wie bitte?",
  examiner_de: [
    "Guten Tag! Wie heißen Sie?",
    "Wie alt sind Sie?",
    "Woher kommen Sie?",
    "Wo wohnen Sie?",
    "Welche Sprachen sprechen Sie?",
    "Was machen Sie beruflich?",
    "Was ist Ihr Hobby?",
  ],
});

const A1_TEIL_2 = (key: string, themen: string[], noteAr: string): SpeakingPart => ({
  key,
  titleAr: "الجزء 2 — اطلب معلومات وقدّم معلومات",
  titleDe: "Teil 2 — Um Informationen bitten und Informationen geben",
  noteAr,
  examiner_de: themen.flatMap((thema) => [
    `Unser Thema ist ${thema}. Bitte fragen Sie mich.`,
    `Jetzt frage ich Sie: ${thema} — was können Sie mir dazu sagen?`,
  ]),
});

const A1_TEIL_3 = (key: string, bitten: string[], noteAr: string): SpeakingPart => ({
  key,
  titleAr: "الجزء 3 — اطلب طلبًا وردّ على طلب",
  titleDe: "Teil 3 — Bitten formulieren und darauf reagieren",
  noteAr,
  examiner_de: bitten,
});

const A2_TEIL_1 = (key: string, themen: string[], noteAr: string): SpeakingPart => ({
  key,
  titleAr: "الجزء 1 — اسأل عن الشخص ورد على الأسئلة",
  titleDe: "Teil 1 — Fragen zur Person stellen und beantworten",
  noteAr,
  examiner_de: themen.map((thema) => `Sie haben die Karte „${thema}". Stellen Sie bitte eine Frage dazu.`),
});

const A2_TEIL_2 = (key: string, stichwoerter: string[], noteAr: string): SpeakingPart => ({
  key,
  titleAr: "الجزء 2 — احكي عن نفسك",
  titleDe: "Teil 2 — Von sich erzählen",
  noteAr,
  examiner_de: stichwoerter.map((wort) => `Erzählen Sie bitte etwas zu „${wort}".`),
});

const A2_TEIL_3 = (key: string, situation: string, noteAr: string): SpeakingPart => ({
  key,
  titleAr: "الجزء 3 — خططوا حاجة مع بعض",
  titleDe: "Teil 3 — Gemeinsam etwas planen und aushandeln",
  noteAr,
  examiner_de: [
    situation,
    "Wann haben Sie Zeit? Was passt Ihnen am besten?",
    "Was sollen wir mitbringen, und wer macht was?",
    "Sind Sie einverstanden, oder haben Sie einen anderen Vorschlag?",
    "Gut, dann machen wir es so.",
  ],
});

const NOTIZ_A1_2 =
  "الممتحن يحدد الموضوع، وأنت تسأل أسئلة قصيرة عنه (Wo? Wann? Was kostet das? Haben Sie …?), وبعدها يجي دورك تجاوب على أسئلته عن نفس الموضوع. الأسئلة من الحياة اليومية: شراء، أكل، سكن، مواعيد.";
const NOTIZ_A1_3 =
  "تطلب حاجة بجملة قصيرة ومؤدبة (Können Sie mir bitte …? / Haben Sie …?), وزميلك يرد، وبعدها هو يطلب وأنت ترد بموافقة أو اعتذار قصير.";
const NOTIZ_A2_1 =
  "معاك أربع كروت، وكل كارت عليه موضوع. تسأل زميلك سؤال واحد عن كل موضوع، وهو يجاوب، وبعدها بيتبادلكم الدور. الأسئلة بصيغة du أو Sie حسب اللي بيبدأ.";
const NOTIZ_A2_2 =
  "بتتكلم لوحدك دقيقتين تقريبًا عن الموضوع اللي على الكارت: إيه، إمتى، مع مين، وإيه اللي عجبك فيه. مش محتاج معلومات صعبة، محتاج جمل مترابطة.";
const NOTIZ_A2_3 =
  "تخططوا حاجة مشتركة في أربع خمس دقايق: تقترح، وتسأل عن رأي زميلك، وتوصلوا لاتفاق. المهم إنكم تتبادلوا الكلام، مش إن واحد يقرر لوحده.";

export const SPEAKING_A1_1: SpeakingPart[] = [
  A1_TEIL_1("a1-s1"),
  A1_TEIL_2("a1-s2", ["Einkaufen", "Essen und Trinken", "Wohnen"], NOTIZ_A1_2),
  A1_TEIL_3(
    "a1-s3",
    [
      "Bitten Sie um ein Glas Wasser.",
      "Bitten Sie Ihren Partner, das Fenster zu öffnen.",
      "Fragen Sie nach einem Stift.",
      "Bitten Sie um die Uhrzeit.",
      "Fragen Sie, wo die Toilette ist.",
      "Bitten Sie um ein Feuerzeug.",
    ],
    NOTIZ_A1_3,
  ),
];

export const SPEAKING_A1_2: SpeakingPart[] = [
  A1_TEIL_1("a1-s1"),
  A1_TEIL_2("a1-s2", ["Freizeit", "Arbeit und Beruf", "Reisen"], NOTIZ_A1_2),
  A1_TEIL_3(
    "a1-s3",
    [
      "Bitten Sie um den Fahrplan.",
      "Bitten Sie Ihren Partner, langsamer zu sprechen.",
      "Fragen Sie nach dem Weg zum Bahnhof.",
      "Bitten Sie um Hilfe mit dem Koffer.",
      "Fragen Sie, wann der Zug fährt.",
      "Bitten Sie um die Speisekarte.",
    ],
    NOTIZ_A1_3,
  ),
];

export const SPEAKING_A2_1: SpeakingPart[] = [
  A2_TEIL_1("a2-s1", ["Freizeit", "Wohnen", "Arbeit oder Studium", "Familie"], NOTIZ_A2_1),
  A2_TEIL_2("a2-s2", ["Mein Alltag", "Meine Wohnung", "Deutsch lernen"], NOTIZ_A2_2),
  A2_TEIL_3(
    "a2-s3",
    "Wir möchten für eine Kollegin eine Abschiedsfeier machen. Was sollen wir planen?",
    NOTIZ_A2_3,
  ),
];

export const SPEAKING_A2_2: SpeakingPart[] = [
  A2_TEIL_1("a2-s1", ["Essen", "Reisen", "Gesundheit", "Medien"], NOTIZ_A2_1),
  A2_TEIL_2("a2-s2", ["Mein letzter Urlaub", "Meine Arbeit", "Meine Familie"], NOTIZ_A2_2),
  A2_TEIL_3(
    "a2-s3",
    "Am Wochenende möchten wir mit dem Kurs einen Ausflug machen. Was sollen wir planen?",
    NOTIZ_A2_3,
  ),
];
