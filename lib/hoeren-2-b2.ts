// Model 2 listening paper for B2: four parts, eight texts, all new. Teil 3 is
// a two-person conversation; our speech service reads it with one voice, so the
// items ask about the content rather than about who said what.
import type { HoerenText } from "./hoeren-data";

export const HOEREN_B2_2: HoerenText[] = [
  {
    id: "m2-b2h1",
    level: "B2",
    part: 1,
    title: "Ansage im Zug",
    audioSrc: "/audio/hoeren/m2-b2-1.mp3",
    transcript_de:
      "Sehr geehrte Fahrgäste, wegen einer Signalstörung bei Lehrte erreichen wir Hannover mit etwa zwanzig Minuten Verspätung. Den Anschluss nach Osnabrück werden Sie voraussichtlich nicht erreichen. Bitte wenden Sie sich an das Servicepersonal; wir buchen Sie kostenlos auf den nächsten Zug um, der um sechzehn Uhr fünfzehn fährt. Fahrgäste, die in Hannover aussteigen, können den Regionalexpress nehmen, der heute ausnahmsweise auch Fahrkarten dieses Zuges akzeptiert.",
    items: [
      {
        id: "m2-b2h1-a",
        question: "Der Anschlusszug in Hannover wird wahrscheinlich nicht erreicht.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — الإعلان بيقول إن القطر المتصل مش هيتلحق بسبب التأخير.",
      },
      {
        id: "m2-b2h1-b",
        question: "Was kostet die Umbuchung auf den nächsten Zug?",
        options: ["a) nichts", "b) zehn Euro", "c) den halben Preis"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الإعلان قال kostenlos، يعني مجانًا.",
      },
    ],
  },
  {
    id: "m2-b2h2",
    level: "B2",
    part: 1,
    title: "Gespräch im Reisebüro",
    audioSrc: "/audio/hoeren/m2-b2-2.mp3",
    transcript_de:
      "Kundin: Ich möchte im Juli für zwei Wochen nach Portugal, aber ich habe nur ein kleines Budget. Berater: Im Juli ist Hochsaison, da sind die Preise fast doppelt so hoch wie im Juni. Wenn Sie eine Woche früher fliegen könnten, sparen Sie etwa 300 Euro. Kundin: Das geht leider nicht, meine Ferien beginnen am 10. Juli. Berater: Dann empfehle ich den Norden statt der Algarve. Die Flüge nach Porto sind deutlich günstiger, und die Unterkünfte auch.",
    items: [
      {
        id: "m2-b2h2-a",
        question: "Die Kundin kann ihren Urlaub nicht vorverlegen.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — أجازتها بتبدأ ١٠ يوليو، فمش ممكن تسافر قبل كده.",
      },
      {
        id: "m2-b2h2-b",
        question: "Was empfiehlt der Berater?",
        options: [
          "a) im Juni zu fliegen",
          "b) in den Norden Portugals zu fahren",
          "c) ein anderes Land zu wählen",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — نصحها بشمال البرتغال (بورتو) لأن الطيران والإقامة أرخص.",
      },
    ],
  },
  {
    id: "m2-b2h3",
    level: "B2",
    part: 1,
    title: "Nachricht auf dem Anrufbeantworter",
    audioSrc: "/audio/hoeren/m2-b2-3.mp3",
    transcript_de:
      "Guten Tag, hier ist die Praxis Dr. Lang. Ihr Termin am Donnerstag um elf Uhr muss leider verschoben werden, weil der Doktor zu einer Fortbildung fährt. Wir hätten Ihnen am Freitag um acht Uhr fünfzehn oder am Montag darauf um vierzehn Uhr etwas anzubieten. Bitte rufen Sie uns bis Mittwoch zurück. Wenn wir bis dahin nichts hören, reservieren wir den Freitagstermin für Sie.",
    items: [
      {
        id: "m2-b2h3-a",
        question: "Wenn der Patient nicht zurückruft, bleibt der Freitagstermin reserviert.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — الرسالة بتقول إنهم هيحفظوا موعد الجمعة لو مفيش رد.",
      },
      {
        id: "m2-b2h3-b",
        question: "Bis wann soll der Patient antworten?",
        options: ["a) bis Mittwoch", "b) bis Donnerstag", "c) bis Freitag"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — طلبوا الرد قبل الأربع.",
      },
    ],
  },
  {
    id: "m2-b2h4",
    level: "B2",
    part: 1,
    title: "Ansage im Konzertsaal",
    audioSrc: "/audio/hoeren/m2-b2-4.mp3",
    transcript_de:
      "Verehrtes Publikum, das Konzert beginnt in wenigen Minuten. Wir möchten Sie daran erinnern, dass während des Konzerts nicht fotografiert werden darf und dass Mobiltelefone auszuschalten sind. Wer nach Beginn den Saal betritt, wird gebeten, bis zur Pause zu warten. Nach dem Konzert findet im Foyer ein Gespräch mit der Solistin statt; der Eintritt ist für Karteninhaber frei.",
    items: [
      {
        id: "m2-b2h4-a",
        question: "Wer zu spät kommt, kann bis zur Pause nicht in den Saal.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — المتأخر بيستنى لحد الفاصل قبل ما يدخل.",
      },
      {
        id: "m2-b2h4-b",
        question: "Was kostet das Gespräch mit der Solistin?",
        options: ["a) zehn Euro", "b) nichts für Karteninhaber", "c) den halben Preis"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — مجاني لحاملي تذاكر الحفل.",
      },
    ],
  },
  {
    id: "m2-b2h5",
    level: "B2",
    part: 1,
    title: "Durchsage in der Universität",
    audioSrc: "/audio/hoeren/m2-b2-5.mp3",
    transcript_de:
      "Achtung, eine Mitteilung für die Studierenden der Vorlesung „Einführung in die Statistik“: Die Vorlesung am Dienstag findet nicht im Hörsaal 3 statt, sondern im Gebäude C, Raum 201. Der Übungstermin am Donnerstag bleibt unverändert. Außerdem wird die Zwischenklausur vom 15. auf den 22. Januar verschoben; der Stoff bleibt derselbe. Die Anmeldung im System ist bis Freitag verlängert worden.",
    items: [
      {
        id: "m2-b2h5-a",
        question: "Der Übungstermin am Donnerstag ändert sich auch.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — الإعلان قال إن تمرين الخميس زي ما هو.",
      },
      {
        id: "m2-b2h5-b",
        question: "Wann ist die Zwischenklausur jetzt?",
        options: ["a) am 15. Januar", "b) am 22. Januar", "c) am 22. Februar"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الامتحان النصفي اتأجل من ١٥ لـ٢٢ يناير.",
      },
    ],
  },
  {
    id: "m2-b2h6",
    level: "B2",
    part: 2,
    title: "Interview: Angehörige pflegen",
    audioSrc: "/audio/hoeren/m2-b2-6.mp3",
    transcript_de:
      "Moderatorin: Frau Kessler, Sie beraten Familien, in denen ein Elternteil pflegebedürftig wird. Was ist der häufigste Fehler? Frau Kessler: Dass man zu lange wartet. Viele sagen: „Es geht ja noch.“ Dann kommt ein Sturz, und plötzlich muss alles in drei Tagen entschieden werden. Moderatorin: Was empfehlen Sie? Frau Kessler: Ein Gespräch, bevor es dringend ist: Wer kann was übernehmen, und was kostet das? Viele wissen nicht, dass sie Anspruch auf Pflegegeld haben, und dass man Pflegezeiten auf die Rente anrechnen lassen kann. Moderatorin: Und wer übernimmt die Pflege meistens? Frau Kessler: Noch immer zu drei Vierteln Frauen, und zwar meistens die Töchter. Das ist ein gesellschaftliches Problem, nicht nur ein familiäres.",
    items: [
      {
        id: "m2-b2h6-a",
        question: "Was ist laut Frau Kessler der häufigste Fehler?",
        options: ["a) Familien warten zu lange mit der Planung.", "b) Familien fragen zu früh nach Unterstützung.", "c) Familien sprechen zu wenig über die Kosten."],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — بتقول إنهم بيستنوا كتير لحد ما يحصل موقف طارئ.",
      },
      {
        id: "m2-b2h6-b",
        question: "Wer pflegt laut Frau Kessler meistens?",
        options: ["a) die Söhne", "b) die Töchter", "c) professionelle Dienste"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تلات أرباع الرعاية بتقع على الستات، وأغلبهن البنات.",
      },
      {
        id: "m2-b2h6-c",
        question: "Was empfiehlt Frau Kessler?",
        options: ["a) sofort einen Pflegedienst zu beauftragen", "b) ein Gespräch, bevor es dringend ist", "c) den Umzug in ein Heim"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تناقشوا في الأسرة قبل ما الموضوع يبقى طارئ.",
      },
      {
        id: "m2-b2h6-d",
        question: "Was wissen viele Familien nicht?",
        options: ["a) dass sie Anspruch auf Pflegegeld haben", "b) dass Pflege zu Hause verboten ist", "c) dass es keine Beratung gibt"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — كتير مش عارفين إن ليهم حق في بدل رعاية.",
      },
      {
        id: "m2-b2h6-e",
        question: "Worauf kann man Pflegezeiten anrechnen lassen?",
        options: ["a) auf die Rente", "b) auf die Steuer", "c) auf die Miete"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — وقت الرعاية بيتحسب في المعاش.",
      },
      {
        id: "m2-b2h6-f",
        question: "Wie sieht Frau Kessler die Pflege?",
        options: ["a) als reines Familienproblem", "b) als gesellschaftliches Problem", "c) als Frage des Geldes"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — بتقول صريح إنها مشكلة مجتمع مش مشكلة عيلة بس.",
      },
    ],
  },
  {
    id: "m2-b2h7",
    level: "B2",
    part: 3,
    title: "Gespräch: Umzug in eine kleinere Wohnung",
    audioSrc: "/audio/hoeren/m2-b2-7.mp3",
    transcript_de:
      "Mitbewohner: Ich finde, wir sollten in eine kleinere Wohnung ziehen. Wir zahlen für drei Zimmer, und zwei davon stehen halb leer. Mitbewohnerin: Das klingt vernünftig, aber hast du an das Arbeitszimmer gedacht? Seit ich zwei Tage zu Hause arbeite, brauche ich einen Raum mit einer Tür, die ich schließen kann. Mitbewohner: Dann suchen wir eine Wohnung mit zwei großen Zimmern statt drei kleinen. Das ist oft sogar günstiger. Mitbewohnerin: Und der Balkon? Den nutze ich im Sommer jeden Tag. Mitbewohner: Ein kleiner Balkon reicht. Wichtig ist mir die Nähe zur S-Bahn, sonst fahre ich jeden Tag vierzig Minuten länger.",
    items: [
      {
        id: "m2-b2h7-a",
        question: "Was braucht die Mitbewohnerin?",
        options: ["a) ein Zimmer, das sie schließen kann", "b) einen größeren Balkon", "c) ein drittes Zimmer"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — بتحتاج أوضة بابها بيتقفل عشان بتشتغل من البيت.",
      },
      {
        id: "m2-b2h7-b",
        question: "Was ist dem Mitbewohner besonders wichtig?",
        options: [
          "a) ein großer Balkon",
          "b) die Nähe zur S-Bahn",
          "c) ein drittes Zimmer",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — قال إن القرب من الـS-Bahn أهم حاجة عشان مضايعش ٤٠ دقيقة.",
      },
      {
        id: "m2-b2h7-c",
        question: "Warum will der Mitbewohner umziehen?",
        options: ["a) weil zwei Zimmer halb leer stehen", "b) weil die Miete steigt", "c) weil die Wohnung zu klein ist"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — بيدفعوا لتلات أوض واتنين فاضيين نص الفاضي.",
      },
      {
        id: "m2-b2h7-d",
        question: "Was schlägt der Mitbewohner vor?",
        options: ["a) zwei große Zimmer statt drei kleine", "b) eine Wohnung am Stadtrand", "c) eine WG mit vier Leuten"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — أوضتين كبار بدل تلات صغيرين، وغالباً أرخص.",
      },
      {
        id: "m2-b2h7-e",
        question: "Was nutzt die Mitbewohnerin im Sommer jeden Tag?",
        options: ["a) den Balkon", "b) den Garten", "c) das Arbeitszimmer"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — البلكونة، وعشان كده مش عايزة تتخلى عنها.",
      },
      {
        id: "m2-b2h7-f",
        question: "Wie viel länger würde der Mitbewohner ohne S-Bahn-Anschluss fahren?",
        options: ["a) zwanzig Minuten", "b) vierzig Minuten", "c) eine Stunde"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — ٤٠ دقيقة زيادة كل يوم.",
      },
    ],
  },
  {
    id: "m2-b2h8",
    level: "B2",
    part: 4,
    title: "Vortrag: Zeitmanagement im Studium",
    audioSrc: "/audio/hoeren/m2-b2-8.mp3",
    transcript_de:
      "Guten Tag, mein Name ist Professorin Albrecht. Ich höre jedes Semester denselben Satz: „Ich habe keine Zeit.“ Die meisten Studierenden haben mehr Zeit, als sie denken – sie ist nur nicht sichtbar. Mein Rat: Führen Sie zwei Wochen lang ein einfaches Protokoll. Nicht, um sich zu bestrafen, sondern um zu sehen, wo die Stunden hingehen. Die zweite Regel betrifft die Aufgaben: Zerlegen Sie eine Hausarbeit in Schritte von höchstens neunzig Minuten. Wer „Hausarbeit schreiben“ auf dem Zettel hat, fängt nicht an. Wer „drei Quellen suchen“ auf dem Zettel hat, fängt sofort an. Und die dritte Regel: Planen Sie den Tag zu siebzig Prozent. Ein voller Plan scheitert an der ersten Störung, und dann geben viele ganz auf.",
    items: [
      {
        id: "m2-b2h8-a",
        question: "Was sagt Professorin Albrecht über die Zeit der Studierenden?",
        options: ["a) Sie haben mehr Zeit, als sie denken.", "b) Sie haben tatsächlich zu wenig Zeit.", "c) Zeit spielt für das Studium keine Rolle."],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — بتقول إن معظمهم عندهم وقت أكتر مما فاكرين، بس مش شايفينه.",
      },
      {
        id: "m2-b2h8-b",
        question: "Warum soll man Aufgaben in kleine Schritte teilen?",
        options: [
          "a) weil man dann sofort anfängt",
          "b) weil man dann mehr schafft",
          "c) weil die Dozenten es verlangen",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — المهمة الكبيرة بتخليك متبدأش، والخطوة الصغيرة بتخليك تبدأ فورًا.",
      },
      {
        id: "m2-b2h8-c",
        question: "Was soll man zwei Wochen lang machen?",
        options: ["a) ein Protokoll führen", "b) jeden Tag acht Stunden lernen", "c) einen Kurs besuchen"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — تسجل وقتك أسبوعين عشان تشوف الساعات راحت فين.",
      },
      {
        id: "m2-b2h8-d",
        question: "Wie lang sollen die einzelnen Schritte höchstens sein?",
        options: ["a) dreißig Minuten", "b) neunzig Minuten", "c) zwei Stunden"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — خطوات لحد ٩٠ دقيقة.",
      },
      {
        id: "m2-b2h8-e",
        question: "Warum soll man den Tag nur zu siebzig Prozent planen?",
        options: ["a) weil ein voller Plan an der ersten Störung scheitert", "b) weil man sonst zu müde ist", "c) weil man Pausen braucht"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الخطة الكاملة بتفشل أول ما يحصل تعطيل.",
      },
      {
        id: "m2-b2h8-f",
        question: "Was sagt die Professorin über den Satz „Ich habe keine Zeit“?",
        options: ["a) Er stimmt immer.", "b) Die Zeit ist da, nur nicht sichtbar.", "c) Nur wenige sagen das."],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الوقت موجود بس مش شايفينه.",
      },
      {
        id: "m2-b2h8-g",
        question: "Welches Beispiel nennt sie für eine zu große Aufgabe?",
        options: ["a) „drei Quellen suchen“", "b) „Hausarbeit schreiben“", "c) „eine Stunde lesen“"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — «اكتب البحث» بيخليك متبدأش، لكن «دوّر على ٣ مصادر» بتخليك تبدأ.",
      },
      {
        id: "m2-b2h8-h",
        question: "Wozu dient das Protokoll?",
        options: ["a) um sich zu bestrafen", "b) um zu sehen, wo die Stunden hingehen", "c) um die Noten zu verbessern"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — مش عقاب، لكن عشان تشوف الساعات بتروح فين.",
      },
    ],
  },
];
