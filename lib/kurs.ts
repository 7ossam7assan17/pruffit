// The beginner path: German from zero, in the order a person actually needs it.
// Every lesson reuses what the platform already has — the A1 vocabulary cards,
// the grammar map, the listening and reading banks — instead of writing a second
// copy of the same words. A lesson adds only what a beginner needs on top: a
// goal, a short teacher explanation, a rule, and a five-question check.

export interface KursSatz {
  de: string;
  ar: string;
}

export interface KursQuizFrage {
  frage: string;
  options: string[];
  correctIndex: number;
  warumAr: string;
}

export interface KursGrammatik {
  // The node on /grammatik this lesson hangs on, so the rule is explained once.
  knoten: string;
  titelAr: string;
  regelAr: string;
  beispiele: KursSatz[];
}

export interface KursLektion {
  id: string;
  slug: string;
  level: "A1" | "A2";
  nummer: number;
  titelAr: string;
  titelDe: string;
  zielAr: string;
  erklaerungAr: string[];
  wortIds: string[];
  grammatik: KursGrammatik;
  saetze: KursSatz[];
  quiz: KursQuizFrage[];
}

export const KURS_A1: KursLektion[] = [
  {
    id: "a1-01",
    slug: "a1-01-familie",
    level: "A1",
    nummer: 1,
    titelAr: "أنا وعيلتي",
    titelDe: "Ich und meine Familie",
    zielAr: "تقدّم نفسك وعيلتك في جملتين، وتصرّف الفعل مع كل ضمير.",
    erklaerungAr: [
      "الجملة الألمانية مش ممكن تكون من غير فعل. حتى لو بتقول اسمك بس، لازم فعل: Ich bin Hossam أو Ich heiße Hossam.",
      "الفعل بيتغير شكله على حسب الضمير. الفعل sein (يكون) شاذ وبيتحفظ: ich bin، du bist، er/sie/es ist، wir sind، ihr seid، sie/Sind.",
      "الأفعال العادية أسهل: بتاخد الفعل وتشيل منه en، وبعدين تحط النهاية. wohnen ← ich wohn-e، du wohn-st، er wohn-t، wir wohn-en، ihr wohn-t، sie wohn-en.",
      "لما تسأل عن اسم حد: Wie heißt du? ولما تجاوب: Ich heiße... / Mein Name ist...",
      "لما تقول انت منين: Ich komme aus Ägypten. وحرف aus ثابت مع البلد.",
      "عيلتك بتتقال بملكية: mein Bruder (أخويا)، meine Schwester (أختي). mein للمذكر، meine للمؤنث — والفرق حرف e واحد بس.",
      "خد بالك: Mutter وSchwester وTochter مؤنث، فبتاخد meine. Vater وBruder وSohn مذكر، فبتاخد mein.",
      "لو نسيت التصريف، اسأل نفسك: مين الفاعل؟ الضمير هو اللي بيحدد نهاية الفعل، مش الكلمة اللي بعديه.",
    ],
    wortIds: [
      "gb-w-a1-0041",
      "gb-w-a1-0042",
      "gb-w-a1-0043",
      "gb-w-a1-0044",
      "gb-w-a1-0045",
      "gb-w-a1-0046",
      "gb-w-a1-0047",
      "gb-w-a1-0048",
      "gb-w-a1-0049",
      "gb-w-a1-0050",
      "gb-w-a1-0051",
      "gb-w-a1-0052",
      "gb-w-a1-0053",
    ],
    grammatik: {
      knoten: "praesens",
      titelAr: "تصريف الفعل في المضارع",
      regelAr:
        "الفعل بياخد نهاية مختلفة مع كل ضمير: -e مع ich، -st مع du، -t مع er/sie/es، -en مع wir وsie، و-seid/-sind مع sein شاذة وبتتحفظ.",
      beispiele: [
        { de: "Ich wohne in Banha.", ar: "أنا ساكن في بنها." },
        { de: "Du wohnst in Kairo.", ar: "انت ساكن في القاهرة." },
        { de: "Meine Schwester wohnt in Berlin.", ar: "أختي ساكنة في برلين." },
      ],
    },
    saetze: [
      { de: "Ich heiße Hossam und ich komme aus Ägypten.", ar: "اسمي حسام وأنا من مصر." },
      { de: "Das ist meine Mutter. Sie wohnt in Banha.", ar: "دي أمي. هي ساكنة في بنها." },
      { de: "Mein Bruder ist Lehrer und hat zwei Kinder.", ar: "أخويا مدرّس وعنده طفلين." },
    ],
    quiz: [
      {
        frage: "Ich ___ aus Ägypten.",
        options: ["komme", "kommt", "kommen", "kommst"],
        correctIndex: 0,
        warumAr: "مع ich الفعل بياخد -e: ich komme.",
      },
      {
        frage: "Meine Mutter ___ in Banha.",
        options: ["wohnt", "wohnen", "wohnst", "wohne"],
        correctIndex: 0,
        warumAr: "Mutter مفرد وغائب، فالفعل بياخد -t: sie wohnt.",
      },
      {
        frage: "Das ___ mein Bruder.",
        options: ["ist", "sind", "bist", "bin"],
        correctIndex: 0,
        warumAr: "sein مع er/sie/es بتبقى ist.",
      },
      {
        frage: "Wir ___ zwei Kinder.",
        options: ["haben", "habe", "hast", "habt"],
        correctIndex: 0,
        warumAr: "مع wir الفعل بيرجع لشكله الأساسي: wir haben.",
      },
      {
        frage: "___ du Geschwister?",
        options: ["Hast", "Haben", "Habe", "Hat"],
        correctIndex: 0,
        warumAr: "مع du الفعل بياخد -st: hast du?",
      },
    ],
  },
  {
    id: "a1-02",
    slug: "a1-02-essen",
    level: "A1",
    nummer: 2,
    titelAr: "الأكل والشرب",
    titelDe: "Essen und Trinken",
    zielAr: "تطلب أكل أو مشروب في مطعم أو كافيه من غير ما تتلخبط في أدوات التعريف.",
    erklaerungAr: [
      "في الألماني كل اسم ليه أداة تعريف: der للمذكر، die للمؤنث، das للمحايد. الأداة دي بتتغير على حسب موقع الاسم في الجملة.",
      "لما الاسم يبقى مفعول به (اللي بيتعمل عليه الفعل) بنبقى في حالة اسمها Akkusativ. هنا بس المذكر بيتغير: der ← den، وein ← einen.",
      "المؤنث والمحايد مبيتغيروش في Akkusativ: die bleibt die، وdas bleibt das.",
      "يعني: Ich esse den Apfel (التفاح مذكر)، Ich esse die Tomate، Ich esse das Brot.",
      "أفعال الأكل والشرب كلها بتاخد Akkusativ: essen، trinken، nehmen، kaufen، bestellen، brauchen.",
      "في المطعم: Ich nehme einen Kaffee, bitte. أو Ich möchte ein Wasser.",
      "النفي: kein بيتصرف زي ein — keinen للمذكر، keine للمؤنث والجمع، kein للمحايد.",
      "حاجة مهمة: الأسماء في الألماني بتبدأ بحرف كبير دايماً، حتى في وسط الجملة. ده بيساعدك تشوف الاسم بسرعة.",
    ],
    wortIds: [
      "gb-w-a1-0003",
      "gb-w-a1-0004",
      "gb-w-a1-0005",
      "gb-w-a1-0006",
      "gb-w-a1-0007",
      "gb-w-a1-0008",
      "gb-w-a1-0009",
      "gb-w-a1-0010",
      "gb-w-a1-0011",
      "gb-w-a1-0012",
      "gb-w-a1-0013",
      "gb-w-a1-0014",
      "gb-w-a1-0015",
    ],
    grammatik: {
      knoten: "akkusativ",
      titelAr: "حالة النصب (Akkusativ): den / die / das",
      regelAr:
        "المفعول به بياخد Akkusativ. المذكر بس هو اللي بيتغير: der ← den وein ← einen. المؤنث (die) والمحايد (das) بيفضلوا زي ما هما.",
      beispiele: [
        { de: "Ich nehme den Kaffee.", ar: "أنا هاخد القهوة." },
        { de: "Ich esse die Suppe.", ar: "أنا باكل الشوربة." },
        { de: "Wir kaufen das Brot.", ar: "إحنا بنشتري العيش." },
      ],
    },
    saetze: [
      { de: "Ich nehme einen Kaffee, bitte.", ar: "أنا هاخد قهوة، لو سمحت." },
      { de: "Ich esse gern Brot mit Käse.", ar: "أنا بحب آكل عيش بالجبنة." },
      { de: "Wir brauchen noch Milch und Zucker.", ar: "إحنا محتاجين لبن وسكر كمان." },
    ],
    quiz: [
      {
        frage: "Ich möchte ___ Kaffee.",
        options: ["einen", "ein", "eine", "einem"],
        correctIndex: 0,
        warumAr: "Kaffee مذكر ومفعول به، فـ ein بتبقى einen.",
      },
      {
        frage: "Ich esse ___ Brot.",
        options: ["das", "den", "die", "dem"],
        correctIndex: 0,
        warumAr: "Brot محايد، والمحايد مبيتغيرش في Akkusativ.",
      },
      {
        frage: "Wir kaufen ___ Tomaten.",
        options: ["die", "den", "das", "der"],
        correctIndex: 0,
        warumAr: "Tomaten جمع، والجمع بياخد die.",
      },
      {
        frage: "Er trinkt ___ Glas Wasser.",
        options: ["ein", "einen", "eine", "einer"],
        correctIndex: 0,
        warumAr: "Glas محايد، فبيفضل ein.",
      },
      {
        frage: "Ich habe ___ Hunger.",
        options: ["keinen", "kein", "keine", "keinem"],
        correctIndex: 0,
        warumAr: "Hunger مذكر ومفعول به، فالنفي بيبقى keinen.",
      },
    ],
  },
  {
    id: "a1-03",
    slug: "a1-03-wohnung",
    level: "A1",
    nummer: 3,
    titelAr: "بيتي",
    titelDe: "Meine Wohnung",
    zielAr: "توصف بيتك وتسأل أسئلة بسيطة عن السكن.",
    erklaerungAr: [
      "القاعدة الذهبية في الجملة الألمانية: الفعل بيقف في المكان التاني دايماً. Ich wohne in Kairo — الفعل wohne هو الكلمة التانية.",
      "لو بدأت الجملة بحاجة تانية (مكان أو وقت)، الفعل بيفضل تاني والفاعل بييجي بعده: In Kairo wohne ich. ده اسمه قلب، ومش غلط، ده الطبيعي.",
      "السؤال اللي جوابه آه أو لأ: الفعل بيقف الأول. Wohnst du in Kairo? — بتبدأ بالفعل على طول.",
      "سؤال بـ W: الكلمة الأولى هي أداة السؤال، والفعل تاني. Wo wohnst du? Was ist das? Wie groß ist die Wohnung?",
      "في وصف البيت بتحتاج: die Wohnung (شقة)، das Zimmer (أوضة)، die Küche (مطبخ)، der Balkon (بلكونة).",
      "عشان تقول فيه إيه: In meiner Wohnung gibt es zwei Zimmer — تعبير gibt es معناه «فيه».",
      "الإيجار: Die Miete kostet 500 Euro. ولو بتسأل: Wie hoch ist die Miete?",
      "خد بالك من الفرق: wohnen (يسكن) وkommen (يجي من). Ich wohne in Banha وIch komme aus Ägypten — مش نفس المعنى.",
    ],
    wortIds: [
      "gb-w-a1-0026",
      "gb-w-a1-0027",
      "gb-w-a1-0028",
      "gb-w-a1-0029",
      "gb-w-a1-0030",
      "gb-w-a1-0031",
      "gb-w-a1-0032",
      "gb-w-a1-0033",
      "gb-w-a1-0034",
      "gb-w-a1-0035",
      "gb-w-a1-0036",
      "gb-w-a1-0037",
      "gb-w-a1-0038",
    ],
    grammatik: {
      knoten: "hauptsatz",
      titelAr: "ترتيب الجملة: الفعل في المكان التاني",
      regelAr:
        "في الجملة الخبرية الفعل تاني كلمة دايماً، مهما كانت أول كلمة. وفي السؤال اللي جوابه آه/لأ الفعل بيقف الأول.",
      beispiele: [
        { de: "Ich wohne in einer kleinen Wohnung.", ar: "أنا ساكن في شقة صغيرة." },
        { de: "In meiner Wohnung gibt es zwei Zimmer.", ar: "في شقتي فيه أوضتين." },
        { de: "Wohnst du in Kairo?", ar: "انت ساكن في القاهرة؟" },
      ],
    },
    saetze: [
      { de: "Ich wohne in einer kleinen Wohnung in Banha.", ar: "أنا ساكن في شقة صغيرة في بنها." },
      { de: "Die Küche ist klein, aber der Balkon ist schön.", ar: "المطبخ صغير، بس البلكونة حلوة." },
      { de: "Wie hoch ist die Miete?", ar: "الإيجار كام؟" },
    ],
    quiz: [
      {
        frage: "In meiner Wohnung ___ es zwei Zimmer.",
        options: ["gibt", "geben", "gibst", "gebe"],
        correctIndex: 0,
        warumAr: "التعبير الثابت هو es gibt، والفعل بياخد -t مع es.",
      },
      {
        frage: "___ wohnst du?",
        options: ["Wo", "Wer", "Was", "Wann"],
        correctIndex: 0,
        warumAr: "السؤال عن المكان بيبدأ بـ Wo.",
      },
      {
        frage: "Heute ___ ich zu Hause.",
        options: ["bleibe", "bleiben", "bleibst", "bleibt"],
        correctIndex: 0,
        warumAr: "الفاعل ich، فالفعل بياخد -e حتى لو الجملة بدأت بـ Heute.",
      },
      {
        frage: "___ du einen Balkon?",
        options: ["Hast", "Haben", "Hat", "Habe"],
        correctIndex: 0,
        warumAr: "في السؤال الفعل بيقف الأول، ومع du بياخد -st.",
      },
      {
        frage: "Die Küche ___ klein.",
        options: ["ist", "sind", "bist", "bin"],
        correctIndex: 0,
        warumAr: "Küche مفرد، فـ sein بتبقى ist.",
      },
    ],
  },
  {
    id: "a1-04",
    slug: "a1-04-einkaufen",
    level: "A1",
    nummer: 4,
    titelAr: "الشراء والسوق",
    titelDe: "Einkaufen",
    zielAr: "تشتري وتطلب وتسأل عن السعر، وتستخدم الأفعال المساعدة صح.",
    erklaerungAr: [
      "لما تطلب حاجة بأدب بتستخدم möchten: Ich möchte ein Brot, bitte. دي أسهل وأأمن من wollen اللي بتبان حادة.",
      "möchten بتتصرف: ich möchte، du möchtest، er/sie/es möchte، wir möchten، ihr möchtet، sie möchten. لاحظ إن ich وer نفس الشكل.",
      "مع الأفعال المساعدة الفعل التاني بيروح لآخر الجملة: Ich möchte mit Karte bezahlen. الـ bezahlen في الآخر.",
      "نفس الحكاية مع können: Kann ich hier bezahlen? — können في المكان التاني وbezahlen في الآخر.",
      "السعر: Was kostet das? والجواب Das kostet drei Euro. ولو جمع: Die Tomaten kosten zwei Euro.",
      "في المحل: Ich brauche noch eine Tüte. ولو خلصت: Das ist alles, danke.",
      "الفاتورة: Die Rechnung, bitte. أو لو بتدفع كاش: Ich zahle bar / mit Karte.",
      "قاعدة تسهّل عليك: أي جملة فيها فعل مساعد، دور على الفعل الأصلي في آخر الجملة، مش بعد الفاعل.",
    ],
    wortIds: [
      "gb-w-a1-0105",
      "gb-w-a1-0106",
      "gb-w-a1-0107",
      "gb-w-a1-0108",
      "gb-w-a1-0109",
      "gb-w-a1-0110",
      "gb-w-a1-0111",
      "gb2-w-a1-0107",
      "gb2-w-a1-0112",
      "gb2-w-a1-0113",
      "gb2-w-a1-0114",
      "gb4-w-a1-006",
      "gb4-w-a1-007",
    ],
    grammatik: {
      knoten: "modalverben",
      titelAr: "الأفعال المساعدة: möchten وkönnen",
      regelAr:
        "الفعل المساعد بياخد تصريفه في المكان التاني، والفعل الأصلي بيروح لآخر الجملة في شكله الأساسي من غير نهايات.",
      beispiele: [
        { de: "Ich möchte ein Brot kaufen.", ar: "أنا عايز أشتري عيش." },
        { de: "Kann ich mit Karte bezahlen?", ar: "أقدر أدفع بالكارت؟" },
        { de: "Wir möchten die Rechnung, bitte.", ar: "عايزين الفاتورة، لو سمحت." },
      ],
    },
    saetze: [
      { de: "Ich möchte ein Brot, bitte.", ar: "أنا عايز عيش، لو سمحت." },
      { de: "Was kostet das?", ar: "ده بكام؟" },
      { de: "Kann ich mit Karte bezahlen?", ar: "أقدر أدفع بالكارت؟" },
    ],
    quiz: [
      {
        frage: "Ich ___ ein Brot.",
        options: ["möchte", "möchtest", "möchten", "möchtet"],
        correctIndex: 0,
        warumAr: "مع ich الفعل بيبقى möchte من غير نهاية زيادة.",
      },
      {
        frage: "Was ___ das?",
        options: ["kostet", "kosten", "kostest", "kostet es"],
        correctIndex: 0,
        warumAr: "das مفرد، فالفعل بياخد -et: kostet.",
      },
      {
        frage: "Ich möchte mit Karte ___.",
        options: ["bezahlen", "bezahle", "bezahlt", "bezahlst"],
        correctIndex: 0,
        warumAr: "بعد الفعل المساعد الفعل بيرجع لشكله الأساسي في آخر الجملة.",
      },
      {
        frage: "___ ich hier bezahlen?",
        options: ["Kann", "Kannst", "Können", "Könnt"],
        correctIndex: 0,
        warumAr: "الفاعل ich، فالفعل المساعد بيبقى kann.",
      },
      {
        frage: "Wo ist ___ Kasse?",
        options: ["die", "der", "das", "den"],
        correctIndex: 0,
        warumAr: "Kasse مؤنث، فأداتها die.",
      },
    ],
  },
  {
    id: "a1-05",
    slug: "a1-05-zeit",
    level: "A1",
    nummer: 5,
    titelAr: "اليوم والوقت",
    titelDe: "Tag und Uhrzeit",
    zielAr: "تقول إمتى عندك حاجة، وتسأل عن الوقت وتفهم الجواب.",
    erklaerungAr: [
      "الوقت في الألماني بيلف حول تلات حروف بس: am، um، im.",
      "am مع اليوم وأجزاء اليوم: am Montag، am Morgen، am Abend. يعني «في» يوم محدد.",
      "um مع الساعة بالظبط: um acht Uhr، um 15 Uhr. يعني «الساعة كام».",
      "im مع الشهر والفصل: im Januar، im Sommer. وبرضه im Jahr 2026.",
      "السؤال عن الوقت: Wie viel Uhr ist es? أو Wie spät ist es? والجواب Es ist acht Uhr.",
      "لو عايز تحدد موعد: Ich habe am Montag um zehn Uhr einen Termin. لاحظ ترتيب الوقت: اليوم الأول وبعده الساعة.",
      "أيام الأسبوع كلها مذكر وبتاخد am: Montag، Dienstag، Mittwoch، Donnerstag، Freitag، Samstag، Sonntag.",
      "الشهور كمان مذكر وبتاخد im: Januar، Februar، März، April، Mai، Juni، Juli، August، September، Oktober، November، Dezember.",
      "خد بالك: الساعة بالعربي «الساعة تلاتة» وفي الألماني بتتحسب بنظام 24 ساعة في المواعيد الرسمية: 15 Uhr مش 3 Uhr.",
    ],
    wortIds: [
      "gb-w-a1-0061",
      "gb-w-a1-0062",
      "gb-w-a1-0063",
      "gb-w-a1-0127",
      "gb-w-a1-0128",
      "gb-w-a1-0129",
      "gb-w-a1-0130",
      "gb-w-a1-0131",
      "gb-w-a1-0132",
      "gb-w-a1-0133",
      "gb-w-a1-0145",
      "gb-w-a1-0149",
      "gb2-w-a1-0033",
    ],
    grammatik: {
      knoten: "temporalepraepositionen",
      titelAr: "حروف الجر الزمنية: am / um / im",
      regelAr:
        "am لليوم وجزء اليوم، um للساعة بالظبط، im للشهر والفصل. اختيار الحرف هو اللي بيحدد المعنى، مش الترتيب.",
      beispiele: [
        { de: "Am Montag habe ich Deutschkurs.", ar: "يوم الاتنين عندي درس ألماني." },
        { de: "Der Kurs beginnt um neun Uhr.", ar: "الكورس يبدأ الساعة تسعة." },
        { de: "Im Januar fahre ich nach Deutschland.", ar: "في يناير هسافر ألمانيا." },
      ],
    },
    saetze: [
      { de: "Am Morgen trinke ich einen Kaffee.", ar: "الصبح بشرب قهوة." },
      { de: "Der Zug fährt um sieben Uhr.", ar: "القطر بيقوم الساعة سبعة." },
      { de: "Im Sommer ist es in Ägypten sehr heiß.", ar: "في الصيف مصر بتبقى حر جدًا." },
    ],
    quiz: [
      {
        frage: "___ Montag arbeite ich.",
        options: ["Am", "Um", "Im", "In"],
        correctIndex: 0,
        warumAr: "اليوم بياخد am.",
      },
      {
        frage: "Der Kurs beginnt ___ 9 Uhr.",
        options: ["um", "am", "im", "in"],
        correctIndex: 0,
        warumAr: "الساعة بالظبط بتاخد um.",
      },
      {
        frage: "___ Januar ist es kalt.",
        options: ["Im", "Am", "Um", "In"],
        correctIndex: 0,
        warumAr: "الشهر بياخد im.",
      },
      {
        frage: "___ Abend sehe ich fern.",
        options: ["Am", "Im", "Um", "In"],
        correctIndex: 0,
        warumAr: "جزء اليوم (Abend) بياخد am.",
      },
      {
        frage: "Ich habe ___ 15 Uhr einen Termin.",
        options: ["um", "am", "im", "in"],
        correctIndex: 0,
        warumAr: "الموعد بالساعة، فبنستخدم um.",
      },
    ],
  },
];

export const KURS_LEKTIONEN: KursLektion[] = [...KURS_A1];

export function lektionBySlug(slug: string): KursLektion | undefined {
  return KURS_LEKTIONEN.find((lektion) => lektion.slug === slug);
}

export function naechsteLektion(lektion: KursLektion): KursLektion | undefined {
  return KURS_LEKTIONEN.find((item) => item.level === lektion.level && item.nummer === lektion.nummer + 1);
}
