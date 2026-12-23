import { TEXTS_B2_FULL } from "./hoeren-b2-extra";
import { TEXTS_EXTRA_2 } from "./hoeren-extra-2";
import { TEXTS_EXTRA_3 } from "./hoeren-extra-3";
// Listening exercises, shared by the Hören page and the timed mock exam.
export interface HoerenItem {
  id: string;
  question: string;
  options: string[];
  optionsAr?: string[];
  correctIndex: number;
  explanation_ar: string;
}

export interface HoerenText {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  part: number;
  title: string;
  titleAr?: string;
  audioSrc: string;
  // The text is written and its questions exist, but the recording is not on
  // the site yet. Kept explicit so every screen can say so instead of offering
  // a play button that does nothing.
  audioPending?: boolean;
  transcript_de: string;
  items: HoerenItem[];
}

// Goethe B1 Hören Teil 1: five short texts, each played twice, two items per text.
export const TEXTS: HoerenText[] = [
  {
    level: "B1",
    part: 1,
    id: "t1",
    title: "Text 1 — Ansage am Bahnhof",
    audioSrc: "/audio/hoeren/b1-teil1-1.mp3",
    transcript_de:
      "Liebe Fahrgäste, der ICE 574 nach Hamburg fährt heute nicht von Gleis 7, sondern von Gleis 12 ab. Der Zug hat außerdem zwanzig Minuten Verspätung. Fahrgäste nach Bremen können in Hannover umsteigen.",
    items: [
      {
        id: "t1-a",
        question: "Der Zug fährt heute von Gleis 7 ab.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — الإعلان يقول إن القطار سيمشي من رصيف ١٢ لا ٧.",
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
    level: "B1",
    part: 1,
    id: "t2",
    title: "Text 2 — Gespräch in der Sprachschule",
    audioSrc: "/audio/hoeren/b1-teil1-2.mp3",
    transcript_de:
      "Frau Berger: Guten Tag, ich möchte mich für einen Deutschkurs anmelden. Herr Klein: Gerne. Der Abendkurs beginnt am dritten September und ist zweimal pro Woche, dienstags und donnerstags, von 18 bis 19.30 Uhr. Frau Berger: Und was kostet der Kurs? Herr Klein: Zweihundertfünfzig Euro für drei Monate. Das Buch müssen Sie selbst kaufen.",
    items: [
      {
        id: "t2-a",
        question: "Der Kurs findet dreimal pro Woche statt.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — الدورة مرتين في الأسبوع: الثلاثاء والخميس (zweimal pro Woche).",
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
    level: "B1",
    part: 1,
    id: "t3",
    title: "Text 3 — Ansage im Geschäft",
    audioSrc: "/audio/hoeren/b1-teil1-3.mp3",
    transcript_de:
      "Liebe Kundinnen und Kunden, unser Geschäft schließt heute wegen einer Schulung schon um 18 Uhr. Ab morgen sind wir wieder wie gewohnt von 9 bis 20 Uhr für Sie da. Die Bäckerei im Erdgeschoss bleibt heute den ganzen Tag geschlossen.",
    items: [
      {
        id: "t3-a",
        question: "Das Geschäft schließt heute früher als sonst.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — المتجر يغلق الساعة ٦ اليوم بدل ٨.",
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
    level: "B1",
    part: 1,
    id: "t4",
    title: "Text 4 — Nachricht auf dem Anrufbeantworter",
    audioSrc: "/audio/hoeren/b1-teil1-4.mp3",
    transcript_de:
      "Hallo Sara, hier ist Nadia. Ich kann leider morgen nicht zum Sport kommen, weil ich zum Arzt muss. Können wir uns am Donnerstag treffen? Ich schicke dir später noch eine Nachricht. Tschüss!",
    items: [
      {
        id: "t4-a",
        question: "Nadia sagt das Treffen für morgen ab.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — قالت إنها لن تتمكن من الحضور غدًا.",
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
    level: "B1",
    part: 1,
    id: "t5",
    title: "Text 5 — Verkehrsmeldung im Radio",
    audioSrc: "/audio/hoeren/b1-teil1-5.mp3",
    transcript_de:
      "Und nun der Verkehr: Auf der A3 zwischen Nürnberg und Würzburg gibt es einen Stau von etwa acht Kilometern Länge. Ursache ist ein Unfall. Wenn Sie in Richtung Frankfurt fahren, empfehlen wir die Umleitung über die B8. Der Stau löst sich wahrscheinlich erst am frühen Abend auf.",
    items: [
      {
        id: "t5-a",
        question: "Der Stau ist etwa acht Kilometer lang.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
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

// B2 listening practice: three short texts in the style of the exam's short
// items. The official B2 Hören has its own part structure, so these are
// labelled as practice texts, not as a reproduction of a specific Teil.
export const TEXTS_B2: HoerenText[] = [
  {
    id: "b2-1",
    level: "B2",
    part: 1,
    title: "Ansage im Fitnessstudio",
    audioSrc: "/audio/hoeren/b2-1.mp3",
    transcript_de:
      "Liebe Mitglieder, ab dem ersten Oktober ändern sich unsere Öffnungszeiten: Wir öffnen montags bis freitags bereits um sechs Uhr und schließen erst um dreiundzwanzig Uhr. Am Wochenende bleibt es bei neun bis zwanzig Uhr. Außerdem ist der Kursraum am Samstag wegen Renovierung geschlossen; die Yoga-Kurse finden stattdessen im Raum zwei im ersten Stock statt.",
    items: [
      {
        id: "b2-1-a",
        question: "Am Wochenende öffnet das Studio schon um sechs Uhr.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — في نهاية الأسبوع المواعيد كما هي: من ٩ إلى ٢٠. الساعة ٦ هذه في أيام الأسبوع فقط.",
      },
      {
        id: "b2-1-b",
        question: "Wo finden die Yoga-Kurse am Samstag statt?",
        options: ["a) im Kursraum", "b) im Raum zwei im ersten Stock", "c) im Garten"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — قال الإعلان إن قاعة الدورات مغلقة للترميم واليوجا ستكون في الغرفة ٢ الدور الأول.",
      },
    ],
  },
  {
    id: "b2-2",
    level: "B2",
    part: 2,
    title: "Radiobeitrag über das Fahrradfahren",
    audioSrc: "/audio/hoeren/b2-2.mp3",
    transcript_de:
      "Immer mehr Menschen in deutschen Städten fahren Fahrrad, nicht nur in der Freizeit, sondern auch zur Arbeit. Eine neue Studie zeigt: Wer mit dem Rad pendelt, ist im Durchschnitt zufriedener mit seinem Arbeitsweg als Autofahrer. Kritiker weisen jedoch darauf hin, dass viele Städte noch keine sicheren Radwege haben. Die Stadt Freiburg hat deshalb beschlossen, bis 2030 jede Hauptstraße mit einem geschützten Radstreifen auszustatten.",
    items: [
      {
        id: "b2-2-a",
        question: "Was zeigt die neue Studie?",
        options: ["a) Radfahrer sind mit ihrem Arbeitsweg zufriedener als Autofahrer.", "b) Autofahrer kommen im Durchschnitt schneller zur Arbeit.", "c) Immer weniger Menschen fahren mit dem Rad zur Arbeit."],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — النص يقول إن من يذهب بالدراجة أكثر رضًا عن طريقه من سائقي السيارات.",
      },
      {
        id: "b2-2-b",
        question: "Was hat die Stadt Freiburg beschlossen?",
        options: [
          "a) Autos aus der Innenstadt zu verbannen",
          "b) bis 2030 geschützte Radstreifen an Hauptstraßen zu bauen",
          "c) den Nahverkehr kostenlos zu machen",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — قررت فرايبورغ إنشاء حارات دراجات محمية في كل شارع رئيسي حتى ٢٠٣٠.",
      },
      {
        id: "b2-2-c",
        question: "Worauf weisen Kritiker hin?",
        options: ["a) auf fehlende sichere Radwege", "b) auf zu hohe Preise für Fahrräder", "c) auf zu wenige Parkplätze"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — يقول النقاد إن مدنًا كثيرة ما زالت بلا مسارات دراجات آمنة.",
      },
    ],
  },
  {
    id: "b2-3",
    level: "B2",
    part: 1,
    title: "Gespräch im Büro",
    audioSrc: "/audio/hoeren/b2-3.mp3",
    transcript_de:
      "Frau Sommer: Herr Yilmaz, haben Sie die Unterlagen für das Meeting morgen vorbereitet? Herr Yilmaz: Die Präsentation ist fertig, aber die Zahlen von der Buchhaltung fehlen noch. Frau Sommer: Dann rufen Sie dort bitte heute noch an. Und verschieben Sie das Gespräch mit dem Kunden auf Donnerstag, wir schaffen das morgen nicht.",
    items: [
      {
        id: "b2-3-a",
        question: "Die Präsentation ist noch nicht fertig.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — العرض جاهز، والناقص فقط أرقام المحاسبة.",
      },
      {
        id: "b2-3-b",
        question: "Was soll Herr Yilmaz mit dem Kundengespräch machen?",
        options: ["a) absagen", "b) auf Donnerstag verschieben", "c) heute führen"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — بما أن الصباح لن يكفي، تُؤجل إلى الخميس.",
      },
    ],
  },
];


// Teil 2 practice: a longer announcement and a phone call, two items each.
export const TEXTS_TEIL2: HoerenText[] = [
  {
    id: "b1t2-1",
    level: "B1",
    part: 2,
    title: "Text 6 — Durchsage im Kaufhaus",
    audioSrc: "/audio/hoeren/b1-teil2-1.mp3",
    transcript_de:
      "Liebe Kundinnen und Kunden, wir möchten Sie daran erinnern, dass unser Kaufhaus heute wegen einer Inventur bereits um achtzehn Uhr schließt. Die Kassen in der zweiten Etage schließen eine halbe Stunde früher. Wenn Sie noch etwas umtauschen möchten, gehen Sie bitte zur Information im Erdgeschoss. Ab morgen gelten außerdem wieder unsere normalen Öffnungszeiten bis zwanzig Uhr.",
    items: [
      {
        id: "b1t2-1-a",
        question: "Warum schließt das Kaufhaus heute früher?",
        options: ["a) wegen eines Feiertags", "b) wegen einer Inventur", "c) wegen eines Stromausfalls"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b): الإعلان قال wegen einer Inventur، أي جرد.",
      },
      {
        id: "b1t2-1-b",
        question: "Wo kann man heute noch etwas umtauschen?",
        options: ["a) an der Kasse in der zweiten Etage", "b) bei der Information im Erdgeschoss", "c) gar nicht mehr"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الاستبدال في مكتب الاستعلامات في الدور الأرضي، وصندوق الدور الثاني يغلق مبكرًا.",
      },
      {
        id: "b1t2-1-c",
        question: "Bis wann hat das Kaufhaus ab morgen geöffnet?",
        options: ["a) bis 18 Uhr", "b) bis 19 Uhr", "c) bis 20 Uhr"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — من غدٍ المواعيد المعتادة حتى الساعة ٢٠:٠٠.",
      },
    ],
  },
  {
    id: "b1t2-2",
    level: "B1",
    part: 2,
    title: "Text 7 — Telefonat mit dem Friseur",
    audioSrc: "/audio/hoeren/b1-teil2-2.mp3",
    transcript_de:
      "Friseursalon Schnipp Schnapp, guten Tag. Kundin: Hallo, ich möchte einen Termin für einen Haarschnitt machen. Haben Sie diese Woche noch etwas frei? Friseur: Donnerstag um zehn Uhr wäre möglich, aber nur bei meiner Kollegin. Kundin: Donnerstag passt mir nicht, ich arbeite vormittags. Friseur: Dann Samstag um neun Uhr? Da ist es noch ruhig. Kundin: Ja, das nehme ich. Und was kostet ein Haarschnitt bei Ihnen? Friseur: Fünfundzwanzig Euro, Waschen inklusive.",
    items: [
      {
        id: "b1t2-2-a",
        question: "Warum nimmt die Kundin den Donnerstagstermin nicht?",
        options: ["a) Sie arbeitet vormittags.", "b) Der Termin ist zu teuer.", "c) Sie ist an dem Tag verreist."],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — قالت إنها تعمل صباحًا فالخميس غير مناسب.",
      },
      {
        id: "b1t2-2-b",
        question: "Was kostet der Haarschnitt?",
        options: ["a) 15 Euro ohne Waschen", "b) 25 Euro mit Waschen", "c) 30 Euro mit Waschen"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — ٢٥ يورو والغسيل داخل في السعر (Waschen inklusive).",
      },
    ],
  },
];

// Teil 3 practice: two short announcements, two items each. The official part
// asks more items per text; these are practice in the same style.
export const TEXTS_TEIL3: HoerenText[] = [
  {
    id: "b1t3-1",
    level: "B1",
    part: 3,
    title: "Text 8 — Nachricht auf dem Anrufbeantworter",
    audioSrc: "/audio/hoeren/b1-teil3-1.mp3",
    transcript_de:
      "Hallo, hier ist Nadja. Ich wollte nur sagen, dass ich morgen leider nicht zum Treffen kommen kann. Mein Chef ist krank geworden und ich muss die Frühschicht übernehmen. Können wir uns stattdessen am Freitag um sechs im Café am Markt treffen? Schreib mir bitte kurz, ob das für dich passt.",
    items: [
      {
        id: "b1t3-1-a",
        question: "Nadja kann morgen nicht zum Treffen kommen, weil sie krank ist.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — مديرها هو المريض، وهي ستأخذ الوردية الصباحية.",
      },
      {
        id: "b1t3-1-b",
        question: "Nadja schlägt Freitag um sechs im Café am Markt vor.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — اقترحت الجمعة الساعة ستة في المقهى الذي بجوار السوق.",
      },
      {
        id: "b1t3-1-c",
        question: "Nadja möchte das Treffen in der Sprachschule machen.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — قالت Café am Markt، لا المدرسة.",
      },
    ],
  },
  {
    id: "b1t3-2",
    level: "B1",
    part: 3,
    title: "Text 9 — Ansage im Schwimmbad",
    audioSrc: "/audio/hoeren/b1-teil3-2.mp3",
    transcript_de:
      "Liebe Gäste, das Schwimmbad schließt heute ausnahmsweise schon um neunzehn Uhr, weil das Wasser gewechselt wird. Bitte verlassen Sie das Becken fünfzehn Minuten vorher. Das Sportbecken bleibt morgen früh geschlossen, das Lehrbecken ist ab sieben Uhr wieder geöffnet. Ihre Jahreskarten verlieren dadurch keine Gültigkeit.",
    items: [
      {
        id: "b1t3-2-a",
        question: "Das Schwimmbad schließt heute ausnahmsweise schon um 19 Uhr.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — الإعلان يقول إنه يغلق اليوم مبكرًا الساعة السابعة.",
      },
      {
        id: "b1t3-2-b",
        question: "Die Gäste müssen das Becken zehn Minuten vorher verlassen.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — مطلوب يسيبوا الحوض قبلها بخمس عشرة دقيقة.",
      },
      {
        id: "b1t3-2-c",
        question: "Die Jahreskarten verlieren ihre Gültigkeit.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — الإعلان يطمئن أن البطاقات السنوية لن تتأثر.",
      },
      {
        id: "b1t3-2-d",
        question: "Das Sportbecken ist morgen früh geöffnet.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — حوض الرياضة مغلق صباحًا، والذي يفتح الساعة سبعة هو حوض التعليم.",
      },
    ],
  },
];

// Goethe B1 Hören Teil 4: a talk and an interview, practice items in the exam
// style (the official recordings are not ours to publish).
export const TEXTS_TEIL4: HoerenText[] = [
  {
    id: "b1t4-1",
    level: "B1",
    part: 4,
    title: "Text 10 — Vortrag: Gesund arbeiten im Büro",
    audioSrc: "/audio/hoeren/b1-teil4-1.mp3",
    transcript_de:
      "Guten Abend, mein Name ist Dr. Keller, ich arbeite bei der Krankenkasse in Nürnberg. Viele von Ihnen sitzen acht Stunden am Schreibtisch, und das merkt der Körper. Wer den ganzen Tag sitzt, sollte mindestens einmal pro Stunde aufstehen, auch wenn es nur zwei Minuten sind. Wichtig ist außerdem, dass der Bildschirm auf Augenhöhe steht, sonst entstehen Nackenschmerzen. Am größten ist das Problem aber nicht im Büro, sondern auf dem Weg dorthin: Wer mit dem Auto fährt, bewegt sich oft gar nicht. Nehmen Sie deshalb für kurze Strecken das Fahrrad oder gehen Sie zu Fuß. Und noch ein Tipp: Trinken Sie Wasser statt Kaffee, zwei Liter am Tag reichen.",
    items: [
      {
        id: "b1t4-1-a",
        question: "Was empfiehlt der Vortrag für Menschen, die viel sitzen?",
        options: ["a) mindestens einmal pro Stunde aufzustehen", "b) nur noch im Stehen zu arbeiten", "c) jeden Tag eine Stunde Sport zu machen"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — النص ينصح بالوقوف مرة على الأقل كل ساعة.",
      },
      {
        id: "b1t4-1-b",
        question: "Was empfiehlt der Vortrag für kurze Wege?",
        options: ["a) das Auto", "b) das Fahrrad oder zu Fuß gehen", "c) den Bus"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — نصح بأن تُقطع المسافات القصيرة بالمشي أو الدراجة، لا بالسيارة.",
      },
      {
        id: "b1t4-1-c",
        question: "Wie lange sitzen viele Menschen am Schreibtisch?",
        options: ["a) vier Stunden", "b) sechs Stunden", "c) acht Stunden"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — الدكتور قال acht Stunden am Schreibtisch.",
      },
      {
        id: "b1t4-1-d",
        question: "Wie viel Wasser soll man pro Tag trinken?",
        options: ["a) einen Liter", "b) zwei Liter", "c) drei Liter"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — zwei Liter am Tag reichen.",
      },
    ],
  },
  {
    id: "b1t4-2",
    level: "B1",
    part: 4,
    title: "Text 11 — Interview: Fahrrad statt Auto",
    audioSrc: "/audio/hoeren/b1-teil4-2.mp3",
    transcript_de:
      "Frau Albrecht, Sie fahren seit einem Jahr mit dem Fahrrad zur Arbeit. Wie kam das? Ich wohne neun Kilometer vom Büro entfernt, und mit dem Bus habe ich jeden Morgen fünfzig Minuten gebraucht. Mit dem Rad bin ich in fünfunddreißig Minuten da, und ich spare mir das Fitnessstudio. Und wie ist es im Winter? Der erste Winter war schwer, das gebe ich zu. Ich habe mir dann gute Handschuhe und ein Licht für den Helm gekauft. Seitdem fahre ich auch bei Regen. Was sagen Ihre Kollegen? Am Anfang haben sie gelacht, aber jetzt fahren drei von ihnen auch mit dem Rad.",
    items: [
      {
        id: "b1t4-2-a",
        question: "Wie kommt Frau Albrecht zur Arbeit?",
        options: ["a) schneller mit dem Rad als mit dem Bus", "b) mit dem Bus, weil das schneller ist", "c) zu Fuß"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — تقول إن الدراجة أسرع لها من الحافلة.",
      },
      {
        id: "b1t4-2-b",
        question: "Was sagen ihre Kollegen heute?",
        options: ["a) Sie lachen noch immer.", "b) Drei von ihnen fahren jetzt auch mit dem Rad.", "c) Sie finden das Fahrrad gefährlich."],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — في البداية ضحكوا، والآن ثلاثة منهم يذهبون بالدراجة.",
      },
      {
        id: "b1t4-2-c",
        question: "Wie weit wohnt Frau Albrecht vom Büro entfernt?",
        options: ["a) fünf Kilometer", "b) neun Kilometer", "c) fünfzehn Kilometer"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تسكن على بعد ٩ كيلومتر من المكتب.",
      },
      {
        id: "b1t4-2-d",
        question: "Was hat sie sich für den Winter gekauft?",
        options: ["a) Handschuhe und ein Licht für den Helm", "b) eine neue Jacke", "c) Winterreifen"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — اشترت قفازًا ونورًا للخوذة لتستطيع المتابعة بالدراجة في الشتاء.",
      },
    ],
  },
];

// Two more B2 practice texts in the exam style (part 0 = practice, not an
// official part number).
export const TEXTS_B2_EXTRA: HoerenText[] = [
  {
    id: "b2-4",
    level: "B2",
    part: 4,
    title: "Vortrag: Ehrenamt und Zeit",
    audioSrc: "/audio/hoeren/b2-4.mp3",
    transcript_de:
      "Viele Menschen sagen, sie hätten keine Zeit für ein Ehrenamt. Dabei zeigen Umfragen ein anderes Bild: Wer sich regelmäßig engagiert, berichtet oft, dass er seine Zeit besser einteilt als vorher. Entscheidend ist nämlich nicht die Menge der freien Stunden, sondern die Regelmäßigkeit. Wer einmal pro Woche zwei Stunden in einem Verein hilft, empfindet das selten als Belastung. Schwierig wird es erst, wenn das Engagement unverbindlich bleibt: Ohne festen Termin verschiebt man es immer wieder. Mein Rat ist deshalb, sich für ein halbes Jahr zu verpflichten und danach ehrlich zu prüfen, ob es noch passt.",
    items: [
      {
        id: "b2-4-a",
        question: "Was sagt der Redner über die Zeit von Freiwilligen?",
        options: ["a) Den meisten Menschen fehlt vor allem freie Zeit.", "b) Entscheidend ist die Regelmäßigkeit, nicht die Menge der freien Stunden.", "c) Wer sich engagiert, hat danach mehr Freizeit."],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — يقول إن المهم ليس عدد الساعات الفارغة، بل الانتظام.",
      },
      {
        id: "b2-4-b",
        question: "Was empfiehlt der Redner?",
        options: [
          "a) möglichst viele Stunden pro Woche zu helfen",
          "b) sich für einen festen Zeitraum zu verpflichten",
          "c) nur in der Freizeit zu helfen, wenn Zeit bleibt",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — نصحه بالالتزام لمدة نصف سنة، ثم يراجع بصراحة إن كان ما زال مناسبًا.",
      },
      {
        id: "b2-4-c",
        question: "Was ist laut Vortrag entscheidend für ein Ehrenamt?",
        options: ["a) die Menge der freien Stunden", "b) die Regelmäßigkeit", "c) die Bezahlung"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — المهم الانتظام لا عدد الساعات الفارغة.",
      },
      {
        id: "b2-4-d",
        question: "Wie oft nennt der Redner als Beispiel?",
        options: ["a) einmal pro Woche zwei Stunden", "b) jeden Tag eine Stunde", "c) einmal im Monat fünf Stunden"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — مرة في الأسبوع ساعتان في جمعية، وهذا لا يُحس كعبء.",
      },
      {
        id: "b2-4-e",
        question: "Wann wird das Engagement schwierig?",
        options: ["a) wenn es zu oft ist", "b) wenn es unverbindlich bleibt", "c) wenn es im Verein stattfindet"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — دون موعد ثابت يُؤجل دائمًا.",
      },
      {
        id: "b2-4-f",
        question: "Was berichten Menschen, die sich regelmäßig engagieren?",
        options: ["a) dass sie weniger Freizeit haben", "b) dass sie ihre Zeit besser einteilen als vorher", "c) dass sie mehr Geld brauchen"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تقول الاستطلاعات إنهم أصبحوا ينظمون وقتهم أفضل من قبل.",
      },
      {
        id: "b2-4-g",
        question: "Für wie lange empfiehlt der Redner eine Verpflichtung?",
        options: ["a) für ein halbes Jahr", "b) für ein Jahr", "c) für drei Monate"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — نصف سنة، وبعد ذلك يراجع بصراحة.",
      },
      {
        id: "b2-4-h",
        question: "Was soll man nach diesem Zeitraum tun?",
        options: ["a) sofort aufhören", "b) ehrlich prüfen, ob es noch passt", "c) mehr Stunden übernehmen"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — يراجع بصدق إن كان ما زال مناسبًا لوقته.",
      },
    ],
  },
  {
    id: "b2-5",
    level: "B2",
    part: 2,
    title: "Interview: Verpackungen im Supermarkt",
    audioSrc: "/audio/hoeren/b2-5.mp3",
    transcript_de:
      "Frau Sommer, Sie beraten Supermärkte zum Thema Verpackungen. Was hat sich in den letzten Jahren verändert? Viel, aber langsamer als erhofft. Viele Ketten testen offene Regale, in denen Kundinnen und Kunden ihre eigenen Behälter füllen können. Das funktioniert gut bei Nüssen und Müsli, schwierig ist es bei Fleisch und Milchprodukten, weil dort strenge Hygieneregeln gelten. Und was erwarten die Kunden? Sie wollen weniger Plastik, aber sie wollen nicht mehr bezahlen und nicht länger anstehen. Genau da liegt das Problem: Wer Verpackungen spart, muss am Anfang mehr Personal einsetzen. Deshalb rechnet sich das Modell erst, wenn es genug Kunden nutzen.",
    items: [
      {
        id: "b2-5-a",
        question: "Bei welchen Produkten funktionieren die offenen Regale gut?",
        options: ["a) bei Fleisch und Milchprodukten", "b) bei Nüssen und Müsli", "c) bei allen Produkten gleich gut"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تقول إنها تنجح مع المكسرات والجرانولا، وتصعب مع اللحم والألبان.",
      },
      {
        id: "b2-5-b",
        question: "Warum rechnet sich das Modell oft noch nicht?",
        options: [
          "a) weil die Kunden mehr bezahlen wollen",
          "b) weil am Anfang mehr Personal nötig ist",
          "c) weil die Supermärkte kein Interesse haben",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تقليل البلاستيك يحتاج عمالة أكثر في البداية، فيضبط الحساب حين يزيد العملاء.",
      },
      {
        id: "b2-5-c",
        question: "Bei welchen Produkten ist das Selbstabfüllen schwierig?",
        options: ["a) bei Nüssen und Müsli", "b) bei Fleisch und Milchprodukten", "c) bei Getränken"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — اللحمة والألبان فيها قواعد نظافة صارمة.",
      },
    ],
  },
];

// The page and the drill both read this: B1 Teil 1, then the B2 practice texts.
export const ALL_TEXTS: HoerenText[] = [...TEXTS, ...TEXTS_TEIL2, ...TEXTS_TEIL3, ...TEXTS_TEIL4, ...TEXTS_B2, ...TEXTS_B2_EXTRA, ...TEXTS_B2_FULL];

// The practice page shows the extra recordings too; the timed exam keeps its own
// paper, so ALL_TEXTS stays exactly the bank the exam paper was built from.
export const PRACTICE_TEXTS: HoerenText[] = [...ALL_TEXTS, ...TEXTS_EXTRA_2, ...TEXTS_EXTRA_3];

// The B2 practice texts are grouped by the official part number, but the array
// keeps them in the order they were written, so sort for display.
export function textsForLevel(level: "B1" | "B2"): HoerenText[] {
  const list = ALL_TEXTS.filter((text) => text.level === level);
  return list
    .map((text, index) => ({ text, index }))
    .sort((a, b) => a.text.part - b.text.part || a.index - b.index)
    .map((entry) => entry.text);
}
