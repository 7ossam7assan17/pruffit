// C1 follows Aspekte neu C1: ten chapters, the same shape as B2. The chapter
// names and their grammar come from the publisher's own contents page; the
// words, dialogues, examples and questions here are written for this platform,
// not copied from the book.
import type { KursLektion } from "./kurs";

export const KURS_C1: KursLektion[] = [
  {
    id: "c1-01",
    slug: "c1-01-alltaegliches-1",
    nummer: 1,
    titelAr: "الحياة اليومية (١)",
    titelDe: "Alltägliches (1)",
    kern: [
      "Zeitgefühl",
      "Alltag",
      "empfinden",
      "Empfindung",
      "vergehen",
      "vergeuden",
      "einteilen",
      "Zeitdruck",
      "Hetze",
      "Muße",
      "gewöhnlich",
      "andernfalls",
      "folglich",
      "außer",
      "sofern",
      "hingegen",
    ],
    extra: [
      "hektisch",
      "gelassen",
      "innehalten",
      "wahrnehmen",
      "Rhythmus",
      "unvermeidlich",
      "bewusst",
      "zwischendurch",
    ],
    dialoge: [
      {
        titelDe: "Wie schnell vergeht der Tag?",
        titelAr: "الحوار ١ — كم يمر اليوم سريعًا؟",
        bild: "/szenen/b2-01a.webp",
        zeilen: [
          {
            speaker: "A",
            de: "Ich habe das Gefühl, dass die Woche schneller vergeht als früher. Geht dir das auch so?",
            ar: "أشعر أن الأسبوع يمر أسرع من قبل. هل تشعر بالأمر نفسه؟",
          },
          {
            speaker: "B",
            de: "Ja, allerdings nur an Tagen mit viel Zeitdruck. Wenn ich die Arbeit selbst einteilen kann, empfinde ich den Tag als ruhig.",
            ar: "نعم، لكن في الأيام التي يكثر فيها ضغط الوقت فقط. حين أستطيع تنظيم عملي بنفسي أشعر أن اليوم هادئ.",
          },
          {
            speaker: "A",
            de: "Bei mir ist es umgekehrt: Ohne Termine vergeude ich den Vormittag, folglich bleibt abends alles liegen.",
            ar: "أما عندي فالأمر بالعكس: من غير مواعيد أضيّع الصباح، وبالتالي يبقى كل شيء حتى المساء.",
          },
          {
            speaker: "B",
            de: "Dann brauchst du einen festen Rhythmus. Andernfalls wird jede Woche zu einer einzigen Hetze.",
            ar: "إذن تحتاج إيقاعًا ثابتًا. وإلا تحوّل كل أسبوع إلى عَجَلة واحدة.",
          },
          {
            speaker: "A",
            de: "Und was machst du, wenn die Muße einmal fehlt?",
            ar: "وماذا تفعل حين تغيب لحظة الصفاء؟",
          },
          {
            speaker: "B",
            de: "Ich halte bewusst inne, außer wenn eine Frist wirklich drängt. Sofern ich zwischendurch fünf Minuten wahrnehme, bin ich abends gelassen.",
            ar: "أتوقف بوعي، إلا إذا كان الموعد النهائي يضغط فعلًا. وما دمت ألتقط خمس دقائق بين العمل والآخر أشعر بالهدوء في المساء.",
          },
          {
            speaker: "A",
            de: "Das klingt einfach, ist aber gewöhnlich schwer umzusetzen.",
            ar: "يبدو الأمر بسيطًا، لكنه في العادة صعب التنفيذ.",
          },
          {
            speaker: "B",
            de: "Stimmt. Kleine Pausen wirken harmlos, hingegen entscheiden sie darüber, wie der ganze Tag empfunden wird.",
            ar: "صحيح. الاستراحات الصغيرة تبدو بلا أثر، لكنها في المقابل تحدد كيف نشعر باليوم كله.",
          },
        ],
      },
      {
        titelDe: "Ein Gespräch im Büro",
        titelAr: "الحوار ٢ — حديث في المكتب",
        bild: "/szenen/b2-01b.webp",
        zeilen: [
          {
            speaker: "B",
            de: "Kannst du die Präsentation bis Freitag übernehmen? Sonst muss ich sie am Wochenende schreiben.",
            ar: "هل يمكنك أن تتولى العرض التقديمي حتى الجمعة؟ وإلا سأضطر إلى كتابته في نهاية الأسبوع.",
          },
          {
            speaker: "A",
            de: "Freitag ist knapp, aber machbar, sofern mir jemand die Zahlen prüft.",
            ar: "الجمعة موعد ضيق، لكنه ممكن إن راجع أحدٌ الأرقام لي.",
          },
          {
            speaker: "B",
            de: "Ich prüfe sie am Donnerstag. Andernfalls verschieben wir den Termin.",
            ar: "سأراجعها الخميس. وإن لم يحدث ذلك نؤجل الموعد.",
          },
          {
            speaker: "A",
            de: "Gut. Dann teile ich die Arbeit auf zwei Tage ein, folglich bleibt Freitag für die Endfassung.",
            ar: "جيد. إذن سأوزع العمل على يومين، وبالتالي يبقى الجمعة للنسخة النهائية.",
          },
          {
            speaker: "B",
            de: "Und die Folien? Die wirken auf mich noch hektisch.",
            ar: "والشرائح؟ تبدو لي إلى الآن مزدحمة.",
          },
          {
            speaker: "A",
            de: "Ich reduziere sie auf das Nötige. Weniger Text wirkt ruhiger, hingegen muss jede Zahl belegt sein.",
            ar: "سأقلّلها إلى الضروري. نص أقل يبدو أهدأ، لكن في المقابل يجب أن يكون كل رقم موثقًا.",
          },
          {
            speaker: "B",
            de: "Einverstanden. Unvermeidlich wird die Woche trotzdem lang.",
            ar: "موافق. ومع ذلك سيبقى الأسبوع طويلًا لا مفر منه.",
          },
        ],
      },
    ],
    abschnitte: [
      {
        punktAr: "أدوات الشرط: sofern و außer wenn و andernfalls",
        beispiele: [
          { de: "Sofern die Zahlen stimmen, halten wir den Termin.", ar: "بشرط أن تكون الأرقام صحيحة، نلتزم بالموعد." },
          { de: "Ich helfe dir, außer wenn ich selbst im Termin sitze.", ar: "سأساعدك، إلا إذا كنت أنا نفسي في موعد." },
          { de: "Beeil dich, andernfalls verpassen wir den Zug.", ar: "أسرع، وإلا فاتنا القطار." },
        ],
      },
      {
        punktAr: "أدوات النتيجة: folglich و somit و daher",
        beispiele: [
          { de: "Der Vormittag war voll, folglich blieb die Post liegen.", ar: "كان الصباح ممتلئًا، وبالتالي بقي البريد دون رد." },
          { de: "Die Frist läuft morgen ab, somit müssen wir heute liefern.", ar: "الموعد ينتهي غدًا، ومن ثم علينا التسليم اليوم." },
        ],
      },
      {
        punktAr: "أدوات المقابلة: hingegen و im Gegensatz dazu",
        beispiele: [
          { de: "Mein Bruder steht früh auf, ich hingegen arbeite lieber abends.", ar: "أخي يستيقظ مبكرًا، أما أنا فأفضّل العمل مساءً." },
          { de: "Im Gegensatz dazu empfinden viele die Pausen als verlorene Zeit.", ar: "في المقابل، يرى كثيرون أن الاستراحات وقت ضائع." },
        ],
      },
      {
        punktAr: "موضع الفعل بعد هذه الأدوات",
        beispiele: [
          { de: "Andernfalls verschieben wir das Treffen. (الفعل في الموضع الثاني بعد الأداة)", ar: "وإلا نؤجل اللقاء." },
          { de: "Außer wenn es regnet, gehen wir spazieren. (جملة ثانوية: الفعل في آخرها)", ar: "إلا إذا أمطرت، نخرج في نزهة." },
        ],
      },
    ],
    konjugation: [
      { verb: "empfinden", ich: "empfinde", du: "empfindest", er: "empfindet", wir: "empfinden", ihr: "empfindet", sie: "empfinden" },
      { verb: "vergehen", ich: "vergehe", du: "vergehst", er: "vergeht", wir: "vergehen", ihr: "vergeht", sie: "vergehen" },
      { verb: "einteilen", ich: "teile ein", du: "teilst ein", er: "teilt ein", wir: "teilen ein", ihr: "teilt ein", sie: "teilen ein" },
    ],
    fragen: [
      {
        q: "Wann benutzt man „andernfalls“?",
        qAr: "متى نستخدم andernfalls؟",
        options: ["Als Folge einer Bedingung", "Als Alternative mit negativer Folge", "Als Gegensatz zweier Meinungen", "Als Zeitangabe"],
        optionsAr: ["كنتيجة لشرط", "كبديل ذي نتيجة سلبية", "كمقابلة بين رأيين", "كتحديد زمني"],
        correct: 1,
        whyWrong: [
          "النتيجة تُقال بـ folglich أو somit.",
          "",
          "المقابلة تُقال بـ hingegen.",
          "التحديد الزمني له أدوات أخرى مثل während.",
        ],
        typ: "regel",
        erklaerung: {
          regel: "andernfalls تعني «وإلا»، أي بديل يقع إن لم يتحقق الشرط.",
          regelListe: ["Beeil dich, andernfalls verpassen wir den Zug."],
          beispiel: "Wir gehen jetzt los, andernfalls wird es zu spät.",
          beispielAr: "نخرج الآن، وإلا صار الوقت متأخرًا.",
          falsch: "الخطأ الشائع استخدامها بمعنى «لذلك»، وهذا موضع folglich.",
        },
      },
      {
        q: "„Der Tag war voll, ___ blieb die Post liegen.“",
        qAr: "اختر الأداة المناسبة.",
        options: ["hingegen", "folglich", "außer wenn", "sofern"],
        correct: 1,
        whyWrong: ["hingegen تقابل ولا تصل نتيجة.", "", "außer wenn استثناء.", "sofern شرط."],
        typ: "luecke",
        erklaerung: {
          regel: "folglich تربط سببًا بنتيجته المباشرة.",
          regelListe: ["Der Tag war voll, folglich blieb die Post liegen."],
          falsch: "أدوات المقابلة والشرط لا تنقل النتيجة.",
        },
      },
      {
        q: "Was bedeutet „Muße“?",
        qAr: "ما معنى Muße؟",
        options: ["Stress", "freie, ruhige Zeit", "Termin", "Gewohnheit"],
        optionsAr: ["ضغط", "وقت حر هادئ", "موعد", "عادة"],
        correct: 1,
        whyWrong: ["الضغط هو Zeitdruck.", "", "الموعد هو Termin.", "العادة هي Gewohnheit."],
        typ: "wort",
        erklaerung: {
          regel: "Muße وقت لا يضغطه شيء، ويُقابله في الدرس Zeitdruck.",
          beispiel: "Endlich hatte ich Muße für ein Buch.",
          beispielAr: "أخيرًا وجدت وقتًا هادئًا لقراءة كتاب.",
          falsch: "Muße ليست مجرد وقت فراغ، بل وقت بلا استعجال.",
        },
      },
      {
        q: "Welche Form ist richtig: „Ich ___ den Tag als ruhig.“",
        qAr: "اختر الصيغة الصحيحة للفعل empfinden.",
        options: ["empfinde", "empfindet", "empfinden", "empfand"],
        correct: 0,
        whyWrong: ["", "هذه صيغة er/sie/es.", "هذه صيغة wir/sie.", "هذه صيغة الماضي."],
        typ: "konjugation",
        erklaerung: {
          regel: "مع ich نحذف النهاية -en ونضع -e: ich empfinde.",
          regelListe: ["ich empfinde", "du empfindest", "er empfindet"],
          falsch: "الصيغ الأخرى تخص ضمائر أخرى أو زمنًا آخر.",
        },
      },
      {
        q: "„___ die Zahlen stimmen, halten wir den Termin.“",
        qAr: "اختر أداة الشرط المناسبة.",
        options: ["Sofern", "Hingegen", "Folglich", "Zwischendurch"],
        correct: 0,
        whyWrong: ["", "hingegen للمقابلة.", "folglich للنتيجة.", "zwischendurch ظرف زمان."],
        typ: "luecke",
        erklaerung: {
          regel: "sofern تضع شرطًا، ويأتي بعدها الفعل في الموضع الثاني.",
          regelListe: ["Sofern die Zahlen stimmen, halten wir den Termin."],
          falsch: "الأدوات الأخرى لا تضع شرطًا.",
        },
      },
      {
        q: "Welches Verb passt: „Ich muss meine Arbeit besser ___“?",
        qAr: "أي فعل يناسب الجملة؟",
        options: ["einteilen", "vergeuden", "vergehen", "innehalten"],
        correct: 0,
        whyWrong: ["", "vergeuden تعني الإضاعة، وهي عكس المطلوب.", "vergehen تعني المرور.", "innehalten تعني التوقف."],
        typ: "mc",
        erklaerung: {
          regel: "einteilen تعني توزيع الوقت أو العمل.",
          regelListe: ["Ich teile meine Arbeit auf zwei Tage ein."],
          falsch: "بقية الأفعال لا تعني التنظيم.",
        },
      },
      {
        q: "„Mein Bruder steht früh auf, ich ___ arbeite lieber abends.“",
        qAr: "اختر أداة المقابلة.",
        options: ["hingegen", "folglich", "sofern", "außer"],
        correct: 0,
        whyWrong: ["", "folglich للنتيجة.", "sofern للشرط.", "außer للاستثناء."],
        typ: "luecke",
        erklaerung: {
          regel: "hingegen تقابل بين أمرين، ويأتي بعدها الفعل في الموضع الثاني.",
          regelListe: ["… ich hingegen arbeite lieber abends."],
          falsch: "الأدوات الأخرى لا تقابل.",
        },
      },
      {
        q: "Welcher Satz ist korrekt?",
        qAr: "أي جملة صحيحة؟",
        options: [
          "Außer wenn es regnet, gehen wir spazieren.",
          "Außer wenn es regnet, wir gehen spazieren.",
          "Außer wenn regnet es, gehen wir spazieren.",
          "Außer wenn es regnet, gehen wir spazieren nicht.",
        ],
        correct: 0,
        whyWrong: ["", "في الجملة الثانوية يأتي الفعل في آخرها.", "ترتيب الكلمات مقلوب.", "المعنى صار نفيًا."],
        typ: "ordnung",
        erklaerung: {
          regel: "بعد außer wenn جملة ثانوية، والفعل في آخرها.",
          regelListe: ["Außer wenn es regnet, gehen wir spazieren."],
          falsch: "اختلال موضع الفعل يفسد الجملة.",
        },
      },
      {
        q: "Was bedeutet „Zeitdruck“?",
        qAr: "ما معنى Zeitdruck؟",
        options: ["Zeitnot", "Freizeit", "Armbanduhr", "verschobener Termin"],
        optionsAr: ["ضغط الوقت", "وقت الفراغ", "ساعة اليد", "موعد مؤجل"],
        correct: 0,
        whyWrong: ["", "وقت الفراغ هو Freizeit.", "ساعة اليد هي Armbanduhr.", "الموعد المؤجل هو verschobener Termin."],
        typ: "wort",
        erklaerung: {
          regel: "Zeitdruck الإحساس بأن الوقت لا يكفي.",
          beispiel: "Unter Zeitdruck mache ich mehr Fehler.",
          beispielAr: "تحت ضغط الوقت أقع في أخطاء أكثر.",
          falsch: "الكلمة مركبة من Zeit و Druck.",
        },
      },
      {
        q: "„Ich halte kurz ___, bevor ich antworte.“",
        qAr: "أكمل الفعل المناسب.",
        options: ["inne", "ein", "ab", "zu"],
        correct: 0,
        whyWrong: ["", "ein gehört zu einteilen.", "ab gehört zu abgeben.", "zu gehört zu zuhören."],
        typ: "luecke",
        erklaerung: {
          regel: "الفعل innehalten فعل منفصل: inne + halten.",
          regelListe: ["Ich halte kurz inne."],
          falsch: "السوابق الأخرى تغيّر المعنى.",
        },
      },
    ],
  },
];
