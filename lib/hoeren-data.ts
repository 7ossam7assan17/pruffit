// Listening exercises, shared by the Hören page and the timed mock exam.
export interface HoerenItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation_ar: string;
}

export interface HoerenText {
  id: string;
  title: string;
  audioSrc: string;
  transcript_de: string;
  items: HoerenItem[];
}

// Goethe B1 Hören Teil 1: five short texts, each played twice, two items per text.
export const TEXTS: HoerenText[] = [
  {
    id: "t1",
    title: "Text 1 — Ansage am Bahnhof",
    audioSrc: "/audio/hoeren/b1-teil1-1.mp3",
    transcript_de:
      "Liebe Fahrgäste, der ICE 574 nach Hamburg fährt heute nicht von Gleis 7, sondern von Gleis 12 ab. Der Zug hat außerdem zwanzig Minuten Verspätung. Fahrgäste nach Bremen können in Hannover umsteigen.",
    items: [
      {
        id: "t1-a",
        question: "Der Zug fährt heute von Gleis 7 ab.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — الإعلان بيقول إن القطر هيمشي من رصيف ١٢ مش ٧.",
      },
      {
        id: "t1-b",
        question: "Wie viel Verspätung hat der Zug?",
        options: ["a) zehn Minuten", "b) zwanzig Minuten", "c) dreißig Minuten"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الإعلان قال zwanzig Minuten Verspätung.",
      },
    ],
  },
  {
    id: "t2",
    title: "Text 2 — Gespräch in der Sprachschule",
    audioSrc: "/audio/hoeren/b1-teil1-2.mp3",
    transcript_de:
      "Frau Berger: Guten Tag, ich möchte mich für einen Deutschkurs anmelden. Herr Klein: Gerne. Der Abendkurs beginnt am dritten September und ist zweimal pro Woche, dienstags und donnerstags, von 18 bis 19.30 Uhr. Frau Berger: Und was kostet der Kurs? Herr Klein: Zweihundertfünfzig Euro für drei Monate. Das Buch müssen Sie selbst kaufen.",
    items: [
      {
        id: "t2-a",
        question: "Der Kurs findet dreimal pro Woche statt.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — الكورس مرتين في الأسبوع: الثلاثاء والخميس (zweimal pro Woche).",
      },
      {
        id: "t2-b",
        question: "Was muss Frau Berger selbst kaufen?",
        options: ["a) das Buch", "b) die Fahrkarte", "c) den Kurs"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الموظف قال: Das Buch müssen Sie selbst kaufen.",
      },
    ],
  },
  {
    id: "t3",
    title: "Text 3 — Ansage im Geschäft",
    audioSrc: "/audio/hoeren/b1-teil1-3.mp3",
    transcript_de:
      "Liebe Kundinnen und Kunden, unser Geschäft schließt heute wegen einer Schulung schon um 18 Uhr. Ab morgen sind wir wieder wie gewohnt von 9 bis 20 Uhr für Sie da. Die Bäckerei im Erdgeschoss bleibt heute den ganzen Tag geschlossen.",
    items: [
      {
        id: "t3-a",
        question: "Das Geschäft schließt heute früher als sonst.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — المحل بيقفل الساعة ٦ النهارده بدل ٨.",
      },
      {
        id: "t3-b",
        question: "Warum schließt das Geschäft früher?",
        options: ["a) wegen eines Feiertags", "b) wegen einer Schulung", "c) wegen eines Umbaus"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — wegen einer Schulung (بسبب تدريب للعاملين).",
      },
    ],
  },
  {
    id: "t4",
    title: "Text 4 — Nachricht auf dem Anrufbeantworter",
    audioSrc: "/audio/hoeren/b1-teil1-4.mp3",
    transcript_de:
      "Hallo Sara, hier ist Nadia. Ich kann leider morgen nicht zum Sport kommen, weil ich zum Arzt muss. Können wir uns am Donnerstag treffen? Ich schicke dir später noch eine Nachricht. Tschüss!",
    items: [
      {
        id: "t4-a",
        question: "Nadia sagt das Treffen für morgen ab.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — قالت إنها مش هتقدر تيجي بكرة.",
      },
      {
        id: "t4-b",
        question: "Warum kann Nadia nicht kommen?",
        options: ["a) Sie muss zum Arzt.", "b) Sie muss arbeiten.", "c) Sie fährt in den Urlaub."],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — weil ich zum Arzt muss (عندها موعد مع الدكتور).",
      },
    ],
  },
  {
    id: "t5",
    title: "Text 5 — Verkehrsmeldung im Radio",
    audioSrc: "/audio/hoeren/b1-teil1-5.mp3",
    transcript_de:
      "Und nun der Verkehr: Auf der A3 zwischen Nürnberg und Würzburg gibt es einen Stau von etwa acht Kilometern Länge. Ursache ist ein Unfall. Wenn Sie in Richtung Frankfurt fahren, empfehlen wir die Umleitung über die B8. Der Stau löst sich wahrscheinlich erst am frühen Abend auf.",
    items: [
      {
        id: "t5-a",
        question: "Der Stau ist etwa acht Kilometer lang.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — sagte acht Kilometern Länge.",
      },
      {
        id: "t5-b",
        question: "Was empfiehlt der Sprecher den Fahrern nach Frankfurt?",
        options: ["a) eine Pause", "b) die Umleitung über die B8", "c) die Fahrt am Abend"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — نصح بالتحويلة عن طريق B8.",
      },
    ],
  },
];

export const ALL_ITEMS = TEXTS.flatMap((text) => text.items);
