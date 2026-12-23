// Reading exercises, shared by the Lesen page and the timed mock exam.
export interface Question {
  id: string;
  text: string;
  options: string[];
  optionsAr?: string[];
  correctIndex: number;
  explanation_ar: string;
  /** Where the question comes from: exam level and part, or a book and its edition. */
  reference?: string;
}

export interface ReadingPart {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  part: number;
  title: string;
  instruction_ar: string;
  passage: string;
  questions: Question[];
}

export const READING_TESTS: ReadingPart[] = [
  {
    id: "b1-teil1",
    level: "B1",
    part: 1,
    title: "نمط Goethe B1 – Lesen Teil 1 (مدونة عن السفر والعمل)",
    instruction_ar: "اقرأ النص التالي ثم اختر صح (Richtig) أو خطأ (Falsch) لكل جملة:",
    passage: `Mein Jahr als Au-pair in München

Hallo zusammen! Ich heiße Anna, bin 20 Jahre alt und komme aus Kairo. Letztes Jahr habe ich ein Jahr in München als Au-pair gewohnt. Am Anfang war es gar nicht leicht, weil mein Deutsch noch nicht so gut war und ich meine Familie sehr vermisst habe.

Meine Gastfamilie hatte zwei kleine Kinder, Leo (4) und Mia (6). Morgens habe ich die Kinder in den Kindergarten gebracht und danach hatte ich bis 15 Uhr frei. Diese Zeit habe ich genutzt, um dreimal pro Woche einen B1-Deutschkurs zu besuchen. Am Nachmittag habe ich mit den Kindern gespielt oder wir sind zusammen in den Park gegangen.

Am Wochenende musste ich nicht arbeiten. Deshalb bin ich oft mit anderen Au-pairs aus meiner Sprachschule in die Berge gefahren oder wir haben die Museen in München besucht. Das Beste war, dass ich am Ende des Jahres die B1-Prüfung mit 89 Punkten bestanden habe!`,
    questions: [
      {
        id: "b1-q1",
        text: "1. Anna hatte am Anfang in München überhaupt keine Probleme.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — آنا قالت إن البداية ما كانتش سهلة (gar nicht leicht) لأن ألمانيتها كانت ضعيفة واشتاقت لعيلتها.",
      },
      {
        id: "b1-q2",
        text: "2. Anna hat dreimal pro Woche einen Deutschkurs besucht.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — النص يقول: dreimal pro Woche einen B1-Deutschkurs.",
      },
      {
        id: "b1-q3",
        text: "3. Am Nachmittag hatte Anna immer frei.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — كانت الحرية حتى الساعة 3 (bis 15 Uhr frei)، وبعد ذلك كانت تلعب مع الأطفال أو تنزل إلى الحديقة.",
      },
      {
        id: "b1-q4",
        text: "4. Am Wochenende musste Anna auf die Kinder aufpassen.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — يقول النص صراحةً: Am Wochenende musste ich nicht arbeiten.",
      },
      {
        id: "b1-q5",
        text: "5. Am Wochenende hat Anna oft etwas mit anderen Au-pairs unternommen.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — كانت تذهب إلى الجبال مع au-pairs آخرين أو تزور متاحف ميونخ.",
      },
      {
        id: "b1-q6",
        text: "6. Anna hat ihre B1-Prüfung erfolgreich bestanden.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — نجحت بمجموع 89 نقطة في آخر السنة.",
      },
    ],
  },
  {
    id: "b2-teil2",
    level: "B2",
    part: 2,
    title:
      "نمط Goethe B2 – Lesen Teil 2 (ستة نصوص عن يوم العمل: مطابقة)",
    instruction_ar:
      "اقرأ النصوص الستة (a–f) ثم حدد لكل جملة (10–15) النص الذي يناسبها. كل نص يُختار مرة واحدة.",
    passage: `Sechs Menschen über ihre Arbeitstage

a) Kathrin, Buchhalterin: Ich arbeite drei Tage im Büro und zwei zu Hause. Die Zahlen brauchen Ruhe, und zu Hause klingelt kein Telefon. Dienstag ist unser fester Teamtag, an dem alle im Büro sind; an den anderen Tagen arbeite ich lieber allein.

b) Elias, Vater von zwei Kindern: Am Anfang habe ich am Küchentisch gearbeitet, und nach zwei Wochen war ich fertig. Seit ich im Keller einen richtigen Schreibtisch mit Tür habe, funktioniert es. Wichtig ist: ein Platz, den nur ich benutze, und klare Zeiten für die Kinder.

c) Petra, Vertrieb: Ich gehe jeden Tag ins Büro, obwohl ich die Fahrt hasse. Aber die Gespräche in der Küche, das kurze Nachfragen im Gang — das ersetzt kein Videoanruf. Ich habe es ein Jahr lang anders versucht und mich dabei einsam gefühlt.

d) Ahmed, Softwareentwickler: Ich bin in eine Kleinstadt gezogen und arbeite komplett von dort. Ich spare täglich zwei Stunden Fahrt. Das einzige Problem war das Netz: Bei Videokonferenzen ist die Verbindung zweimal täglich zusammengebrochen. Jetzt habe ich einen zweiten Anschluss über Kabel.

e) Nina, Teamleiterin: Wir haben drei Regeln eingeführt: Kernzeit von zehn bis fünfzehn Uhr, keine Besprechungen nach sechzehn Uhr, und wer im Büro ist, nimmt an Besprechungen teil. Seitdem sind die Aufgaben schneller fertig. Neue Kolleginnen brauchen allerdings mehr Begleitung als früher.

f) Jonas, Praktikant: Ich arbeite am liebsten im Büro. Wenn ich einem Kollegen über die Schulter schauen darf, verstehe ich in zehn Minuten, wofür ich zu Hause zwei Stunden bräuchte. Zu Hause fehlt mir außerdem jemand, den ich schnell etwas fragen kann.`,
    questions: [
      {
        id: "b2-q1",
        text: "10. Diese Person braucht zu Hause einen festen Platz, um konzentriert arbeiten zu können.",
        options: ["a) Kathrin", "b) Elias", "c) Petra", "d) Ahmed", "e) Nina", "f) Jonas"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — إلياس يقول إنه منذ أن أعدّ مكتبًا في غرفة وحده في القبو أصبح العمل يسير.",
      },
      {
        id: "b2-q2",
        text: "11. Diese Person arbeitet nur von zu Hause und spart dadurch jeden Tag viel Zeit.",
        options: ["a) Kathrin", "b) Elias", "c) Petra", "d) Ahmed", "e) Nina", "f) Jonas"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — انتقل أحمد إلى مدينة صغيرة ويعمل من المنزل بالكامل، ويوفر ساعتي مواصلات يوميًا.",
      },
      {
        id: "b2-q3",
        text: "12. Diese Person geht bewusst jeden Tag ins Büro, weil ihr der persönliche Austausch fehlt.",
        options: ["a) Kathrin", "b) Elias", "c) Petra", "d) Ahmed", "e) Nina", "f) Jonas"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — تذهب يترا إلى المكتب كل يوم رغم المواصلات لأن الكلام العابر في الممر ليس بديلًا له مكالمة فيديو.",
      },
      {
        id: "b2-q4",
        text: "13. Diese Person hat feste Zeiten eingeführt, in denen alle erreichbar sein müssen.",
        options: ["a) Kathrin", "b) Elias", "c) Petra", "d) Ahmed", "e) Nina", "f) Jonas"],
        correctIndex: 4,
        explanation_ar: "الإجابة (e) — نينا وضعت قاعدة: وقت أساسي من 10 إلى 15، ومنع الاجتماعات بعد 4.",
      },
      {
        id: "b2-q5",
        text: "14. Diese Person wechselt zwischen Büro und zu Hause, um ruhig arbeiten zu können.",
        options: ["a) Kathrin", "b) Elias", "c) Petra", "d) Ahmed", "e) Nina", "f) Jonas"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — كاترين 3 أيام مكتب ويومان في البيت، والأرقام تحتاج هدوءًا.",
      },
      {
        id: "b2-q6",
        text: "15. Diese Person lernt im Büro schneller, weil sie anderen bei der Arbeit zusehen kann.",
        options: ["a) Kathrin", "b) Elias", "c) Petra", "d) Ahmed", "e) Nina", "f) Jonas"],
        correctIndex: 5,
        explanation_ar: "الإجابة (f) — يوناس يقول إنه يفهم في 10 دقائق شيئًا كان سيستغرق ساعتين في البيت، بمجرد أن ينظر إلى زميل.",
      },
    ],
  },
  {
    id: "b1-teil1b",
    level: "B1",
    part: 1,
    title: "نمط Goethe B1 – Lesen Teil 1 (نص عن السكن والشغل)",
    instruction_ar: "اقرأ النص التالي ثم اختر صح (Richtig) أو خطأ (Falsch) لكل جملة:",
    passage: `Endlich in Leipzig

Hallo ihr Lieben, seit drei Monaten wohne ich jetzt in Leipzig und ich muss sagen: Die Stadt gefällt mir besser als ich gedacht habe. Ich habe die Wohnung über eine Anzeige im Internet gefunden, und sie ist sogar günstiger als meine alte Wohnung in Dortmund.

Am Anfang war es stressig, weil ich gleichzeitig eine neue Arbeit gesucht habe. Zum Glück habe ich nach vier Wochen eine Stelle in einem Reisebüro gefunden. Ich arbeite jetzt von Dienstag bis Samstag, deshalb habe ich montags immer frei.

Was mir hier am besten gefällt, ist der große Park direkt hinter unserem Haus. Ich gehe fast jeden Morgen dort joggen. Am Wochenende treffen wir uns oft mit den Nachbarn im Hof und kochen zusammen. Nur das Wetter ist manchmal schwierig: Es regnet hier ziemlich oft.

Im Dezember kommt meine Schwester zu Besuch. Sie bleibt zwei Wochen und will unbedingt das Museum besuchen, über das alle sprechen. Ich freue mich schon sehr.`,
    questions: [
      {
        id: "b1b-q1",
        text: "1. Die neue Wohnung ist teurer als die alte.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — يقول النص إنها أرخص من شقته القديمة في دورتموند (günstiger als meine alte Wohnung).",
      },
      {
        id: "b1b-q2",
        text: "2. Sie hat die Wohnung über eine Anzeige im Internet gefunden.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — لقت الشقة من خلال إعلان على الإنترنت (über eine Anzeige im Internet).",
      },
      {
        id: "b1b-q3",
        text: "3. Sie hat sofort eine Arbeit gefunden.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — دوّرت أربع أسابيع قبل أن تلاقي شغل (nach vier Wochen).",
      },
      {
        id: "b1b-q4",
        text: "4. Sie arbeitet von Dienstag bis Samstag.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — تشتغل من الثلاثاء للسبت، والاتنين إجازتها.",
      },
      {
        id: "b1b-q5",
        text: "5. Ihre Schwester kommt im Sommer zu Besuch.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — أختها جايه في ديسمبر (Im Dezember).",
      },
      {
        id: "b1b-q6",
        text: "6. Sie geht fast jeden Morgen im Park joggen.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — تجري كل صباح تقريبًا في الحديقة التي خلف البيت.",
      },
    ],
  },
  {
    id: "b1-teil2",
    level: "B1",
    part: 2,
    title: "نمط Goethe B1 – Lesen Teil 2 (إعلانان: مكتبة وفريق دراجات)",
    instruction_ar: "اقرأ النصين التاليين ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال:",
    passage: `Text A — Stadtbibliothek Mühlheim

Ab dem 1. Oktober hat die Stadtbibliothek neue Öffnungszeiten: Montag bis Freitag von 10 bis 19 Uhr, Samstag von 10 bis 14 Uhr. Am Sonntag bleibt die Bibliothek geschlossen.

Für Schüler und Studenten ist die Anmeldung kostenlos, alle anderen zahlen einmalig zwölf Euro pro Jahr. Bücher können vier Wochen ausgeliehen werden. Wer ein Buch zu spät zurückbringt, zahlt pro Woche fünfzig Cent.

Neu ist unser Lernraum im ersten Stock: Dort kann man in Ruhe arbeiten, es gibt WLAN und Getränke, aber keinen Lärm. Für Gruppen bitten wir um eine Anmeldung an der Information.

Text B — Fahrradverleih am See

Sie möchten den See mit dem Fahrrad entdecken? Bei uns leihen Sie Räder für 12 Euro pro Tag, ein Helm kostet 2 Euro extra. Für Familien gibt es ein Angebot: zwei Erwachsene und zwei Kinder zahlen zusammen 30 Euro.

Wir haben jeden Tag von 9 bis 18 Uhr geöffnet, auch am Wochenende. Eine Reservierung ist online bis 24 Stunden vorher möglich. Bei Regen können Sie das Rad innerhalb einer Stunde kostenlos zurückgeben.`,
    questions: [
      {
        id: "b1t2-q1",
        text: "7. Wann ist die Stadtbibliothek am Wochenende geöffnet?",
        options: [
          "a) am Samstag von 10 bis 14 Uhr, am Sonntag nicht",
          "b) am Samstag und am Sonntag von 10 bis 14 Uhr",
          "c) am Wochenende gar nicht",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — النص: Samstag von 10 bis 14 Uhr, am Sonntag bleibt die Bibliothek geschlossen.",
      },
      {
        id: "b1t2-q2",
        text: "8. Was ist für Studenten kostenlos?",
        options: ["a) die Anmeldung", "b) der Lernraum", "c) die Getränke"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — Anmeldung للطلبة والدارسين مجانية، والبقية يدفعون ١٢ يورو في السنة.",
      },
      {
        id: "b1t2-q3",
        text: "9. Was kostet der Helm beim Fahrradverleih?",
        options: ["a) nichts", "b) 2 Euro", "c) 12 Euro"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — ein Helm kostet 2 Euro extra.",
      },
      {
        id: "b1t2-q4",
        text: "10. Wann muss man das Fahrrad reservieren?",
        options: ["a) mindestens einen Tag vorher", "b) am selben Tag", "c) nur im Geschäft"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الحجز عبر الإنترنت متاح حتى ٢٤ ساعة قبلها (bis 24 Stunden vorher).",
      },
      {
        id: "b1t2-q5",
        text: "11. Wie lange kann man ein Buch ausleihen?",
        options: ["a) zwei Wochen", "b) vier Wochen", "c) einen Monat"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — النص: Bücher können vier Wochen ausgeliehen werden.",
      },
      {
        id: "b1t2-q6",
        text: "12. Was zahlen zwei Erwachsene und zwei Kinder beim Fahrradverleih zusammen?",
        options: ["a) 24 Euro", "b) 30 Euro", "c) 36 Euro"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — عرض العائلة: شخصان كبيران وطفلان بـ ٣٠ يورو في اليوم.",
      },
    ],
  },
  {
    id: "b1-teil3",
    level: "B1",
    part: 3,
    title: "نمط Goethe B1 – Lesen Teil 3 (إعلانات: اختار الإعلان المناسب)",
    instruction_ar: "اقرأ الإعلانات الثلاثة، ثم اختر الإعلان (a أو b أو c) المناسب لكل موقف:",
    passage: `Anzeige A — Sprachcafé im Kulturhaus

Jeden Mittwoch von 18 bis 20 Uhr treffen sich in unserem Café Menschen aus vielen Ländern und sprechen Deutsch. Die Teilnahme ist kostenlos, Getränke zahlt jeder selbst. Du brauchst keine Anmeldung, komm einfach vorbei. Das Café ist für alle Niveaus von A2 bis C1 geeignet.

Anzeige B — Nachhilfe Deutsch, Klasse 5 bis 10

Studentin (Lehramt Deutsch) gibt Nachhilfe für Schülerinnen und Schüler der Klassen 5 bis 10. Einzelunterricht, 20 Euro pro Stunde, auch samstags. Wir arbeiten an Grammatik, Aufsätzen und Prüfungsvorbereitung. Nur für Schüler, keine Kurse für Erwachsene.

Anzeige C — Deutsch für den Beruf, Abendkurs

Intensivkurs für Erwachsene, die Deutsch im Beruf brauchen: Bewerbungen, E-Mails, Telefonate. Dienstags und donnerstags 19 bis 21 Uhr, zehn Wochen, 180 Euro. Kleine Gruppen bis acht Personen. Voraussetzung: Niveau B1. Anmeldung online.`,
    questions: [
      {
        id: "b1t3-q1",
        text: "13. Sie sind B1 und wollen abends Deutsch für die Arbeit lernen.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — إعلان C مخصص للموظفين (Deutsch für den Beruf)، مسائي وبمستوى B1.",
      },
      {
        id: "b1t3-q2",
        text: "14. Ihr Sohn ist in der 8. Klasse und braucht Hilfe in Grammatik.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — إعلان B للطلبة من الصف ٥ لـ ١٠.",
      },
      {
        id: "b1t3-q3",
        text: "15. Sie wollen ohne Anmeldung und ohne Kosten mit Leuten Deutsch sprechen.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — إعلان A مجاني بدون تسجيل (keine Anmeldung).",
      },
      {
        id: "b1t3-q4",
        text: "16. Sie sind A2 und suchen einen Intensivkurs am Abend für den Beruf.",
        options: ["a) Anzeige A passt, B und C nicht", "b) Anzeige C passt nicht, weil B1 verlangt wird", "c) Keine der Anzeigen passt"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — إعلان C يطلب B1، فليس مناسبًا لمستوى A2.",
      },
      {
        id: "b1t3-q5",
        text: "17. Sie möchten, dass Ihr Kind samstags Nachhilfe bekommt.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — إعلان B فيه دروس يوم السبت أيضًا (auch samstags).",
      },
      {
        id: "b1t3-q6",
        text: "18. Sie müssen im Beruf E-Mails und Bewerbungen schreiben.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — إعلان C مخصص للشغل: Bewerbungen، E-Mails، Telefonate.",
      },
      {
        id: "b1t3-q7",
        text: "19. Sie haben Niveau C1 und wollen kostenlos sprechen üben.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — إعلان A مجاني وللمستويات من A2 حتى C1.",
      },
    ],
  },
  {
    id: "b2-teil1",
    level: "B2",
    part: 1,
    title:
      "نمط Goethe B2 – Lesen Teil 1 (أربع آراء عن التطوع: مطابقة)",
    instruction_ar:
      "اقرأ النصوص الأربعة (a–d) ثم حدد لكل جملة (1–9) النص الذي تصفه الجملة. يمكن اختيار النص الواحد أكثر من مرة.",
    passage: `Vier Menschen über ihr Ehrenamt

a) Sabine, 58, Freiwillige Feuerwehr: Seit zwanzig Jahren bin ich bei der Freiwilligen Feuerwehr in unserem Dorf. Ohne uns gäbe es hier keinen Brandschutz und keinen Sanitätsdienst beim Dorffest — die nächste Berufsfeuerwehr ist dreißig Kilometer entfernt. Was mich bedrückt: Wir werden immer weniger. Die Jüngeren ziehen weg, und wer bleibt, arbeitet im Schichtdienst. Bei einem Einsatz in der Woche sind wir oft nur zu sechst, obwohl wir zu zwölft sein müssten.

b) Yusuf, 34, Flüchtlingshilfe: Ich bin vor fünf Jahren aus Aleppo nach Kassel gekommen und habe mich sofort bei einer Initiative für Geflüchtete gemeldet — ehrlich gesagt vor allem, um Leute kennenzulernen. Daraus sind Deutschkurse geworden, die ich bis heute gebe, zweimal pro Woche. Wenn jemand nicht kommt oder eine Familie plötzlich verschwindet, sitze ich manchmal da und weiß nicht, ob ich etwas falsch gemacht habe. Über solche Fälle wird in der Gruppe kaum gesprochen.

c) Marek, 26, Tierschutzverein: Ich wollte Tierarzt werden und brauchte für die Bewerbung praktische Erfahrung mit Tieren. Deshalb habe ich vor drei Jahren im Tierheim angefangen, samstags Hunde auszuführen und Katzen zu pflegen. Inzwischen hat sich mein Plan geändert: Ich will nicht mehr Tiermedizin studieren, sondern Tierpfleger werden — die Arbeit mit den Tieren gefällt mir besser als jede Vorlesung, die ich mir vorgestellt hatte.

d) Frau Ott, 71, Lesementorin: Als ich jung war, hat mir eine Nachbarin jeden Abend vorgelesen, weil meine Mutter im Krankenhaus lag. Heute gehe ich einmal pro Woche in die Grundschule und lese mit zwei Kindern. Für mich ist wichtig, dass das eine feste Stunde ist, die im Kalender steht: Sonst würde ich sie ständig verschieben. Was ich nicht gut finde: In manchen Schulen ersetzen Freiwillige inzwischen Stellen, die früher bezahlt wurden. Das darf nicht zur Regel werden.`,
    questions: [
      {
        id: "b2t1-q1",
        text: "1. Diese Person engagiert sich, seit sie in die Stadt gezogen ist, und wollte vor allem Leute kennenlernen.",
        options: ["a) Sabine", "b) Yusuf", "c) Marek", "d) Frau Ott"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — يوسف يقول صراحةً إنه اشترك «vor allem, um Leute kennenzulernen».",
      },
      {
        id: "b2t1-q2",
        text: "2. Diese Person sammelt durch das Ehrenamt praktische Erfahrung für ihren Berufswunsch.",
        options: ["a) Sabine", "b) Yusuf", "c) Marek", "d) Frau Ott"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — بدأ ماريك في بيت الحيوانات لأنه يحتاج خبرة عملية ليتقدم لدراسة الطب البيطري.",
      },
      {
        id: "b2t1-q3",
        text: "3. Diese Person sagt, dass es in ihrer Gegend zu wenige Freiwillige gibt.",
        options: ["a) Sabine", "b) Yusuf", "c) Marek", "d) Frau Ott"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — سابينه تقول: Wir werden immer weniger، وفي الطلعة يصبحون ستة بدل اثني عشر.",
      },
      {
        id: "b2t1-q4",
        text: "4. Diese Person hat selbst einmal Unterstützung bekommen und gibt sie jetzt weiter.",
        options: ["a) Sabine", "b) Yusuf", "c) Marek", "d) Frau Ott"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — السيدة أوت تتذكر الجارة التي كانت تقرأ لها وهي صغيرة، والآن تذهب لتقرأ مع الأطفال.",
      },
      {
        id: "b2t1-q5",
        text: "5. Diese Person ist unsicher, ob sie ihre Aufgabe richtig macht.",
        options: ["a) Sabine", "b) Yusuf", "c) Marek", "d) Frau Ott"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — يوسف يقول إنه لا يعرف إن كان أخطأ في شيء حين لا يأتي أحد.",
      },
      {
        id: "b2t1-q6",
        text: "6. Diese Person lehnt es ab, dass Freiwillige Aufgaben von bezahlten Kräften übernehmen.",
        options: ["a) Sabine", "b) Yusuf", "c) Marek", "d) Frau Ott"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — تقول إن المتطوعين أصبحوا يحلون مكان وظائف كانت مدفوعة، وهذا لا يصح أن يكون القاعدة.",
      },
      {
        id: "b2t1-q7",
        text: "7. Diese Person meint, dass ohne das Ehrenamt wichtige Angebote im Ort verschwinden würden.",
        options: ["a) Sabine", "b) Yusuf", "c) Marek", "d) Frau Ott"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — بدونهم لا حماية من الحريق ولا إسعاف في الحفلات، وأقرب مطافئ محترفة على 30 كم.",
      },
      {
        id: "b2t1-q8",
        text: "8. Diese Person hat durch das Ehrenamt einen neuen Berufswunsch entwickelt.",
        options: ["a) Sabine", "b) Yusuf", "c) Marek", "d) Frau Ott"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — خطته تغيّرت من طبيب بيطري إلى Tierpfleger بسبب العمل مع الحيوانات.",
      },
      {
        id: "b2t1-q9",
        text: "9. Diese Person sagt, dass feste Zeiten ihr helfen, das Engagement und den Alltag zu trennen.",
        options: ["a) Sabine", "b) Yusuf", "c) Marek", "d) Frau Ott"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — تحرص على أن تكون ساعة ثابتة في التقويم، وإلا بقيت تؤجلها.",
      },
    ],
  },
  {
    id: "b2-teil1b",
    level: "B2",
    part: 1,
    title:
      "نمط Goethe B2 – Lesen Teil 1 (أربع أصوات عن الذكاء الاصطناعي: مطابقة)",
    instruction_ar:
      "اقرأ النصوص الأربعة (a–d) ثم حدد لكل جملة (1–9) النص الذي تصفه الجملة. يمكن اختيار النص الواحد أكثر من مرة.",
    passage: `Vier Stimmen: Künstliche Intelligenz im Alltag

a) Frau Weber, Krankenschwester: In unserer Klinik hilft eine Software, Röntgenbilder vorzusortieren. Das entlastet wirklich: Was früher eine halbe Stunde gedauert hat, ist in fünf Minuten markiert. Aber niemand hat uns Zeit gegeben, die Markierungen zu prüfen — der nächste Patient wartet schon. Ich bestehe darauf, dass am Ende ein Mensch entscheidet: Ich trage die Verantwortung, nicht das Programm.

b) Herr Dorn, Verwaltung: Ich habe zehn Jahre lang Rechnungen abgetippt. Seit zwei Jahren prüft ein Programm die Belege vor, und ich bearbeite nur noch die Fälle, bei denen etwas nicht stimmt. Meine Arbeit ist dadurch nicht weniger geworden, aber deutlich interessanter: Ich rede wieder mit Menschen statt mit Zahlen.

c) Layla, Bewerberin: Ich habe mich bei einer Firma beworben und nach zwei Tagen eine Absage bekommen — ohne Gespräch. Später hörte ich, dass ein Programm die Bewerbungen sortiert. Ich bin sicher, dass die Daten das Problem sind: Wer in den Daten selten vorkommt, wird auch schlechter erkannt. Ich habe nachgefragt, warum ich abgelehnt wurde, und keine Antwort bekommen.

d) Tobias, Softwareentwickler: Ich entwickle solche Systeme selbst, und ich sage es offen: Die Technik ist nicht das Problem, die Daten sind es. Wir brauchen klare Regeln, wer haftet, wenn etwas schiefläuft. Und wir brauchen Schulungen: Bei uns im Team sind die Älteren diejenigen, die am wenigsten Zeit hatten, sich einzuarbeiten.`,
    questions: [
      {
        id: "b2t1b-q1",
        text: "1. Diese Person hat durch das Programm mehr Zeit für schwierige Fälle.",
        options: ["a) Frau Weber", "b) Herr Dorn", "c) Layla", "d) Tobias"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — أصبح السيد دورن يعالج الحالات التي فيها مشكلة فقط، وهذا أهم وقته.",
      },
      {
        id: "b2t1b-q2",
        text: "2. Diese Person wurde selbst von einem Programm benachteiligt.",
        options: ["a) Frau Weber", "b) Herr Dorn", "c) Layla", "d) Tobias"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — أُغلق طلب ليلى في يومين دون مقابلة، والبرنامج هو الذي رتّب الطلبات.",
      },
      {
        id: "b2t1b-q3",
        text: "3. Diese Person sagt, dass im Alltag die Zeit fehlt, die Ergebnisse zu prüfen.",
        options: ["a) Frau Weber", "b) Herr Dorn", "c) Layla", "d) Tobias"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الممرضة تقول إن أحدًا لم يعطهم وقتًا لمراجعة علامات البرنامج، والمريض التالي منتظر.",
      },
      {
        id: "b2t1b-q4",
        text: "4. Diese Person besteht darauf, dass am Ende ein Mensch entscheidet.",
        options: ["a) Frau Weber", "b) Herr Dorn", "c) Layla", "d) Tobias"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — تقول بصراحة: Ich bestehe darauf, dass am Ende ein Mensch entscheidet.",
      },
      {
        id: "b2t1b-q5",
        text: "5. Diese Person entwickelt selbst solche Systeme.",
        options: ["a) Frau Weber", "b) Herr Dorn", "c) Layla", "d) Tobias"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — توبياس يقول: Ich entwickle solche Systeme selbst.",
      },
      {
        id: "b2t1b-q6",
        text: "6. Diese Person nennt einseitige Daten als Grund für falsche Ergebnisse.",
        options: ["a) Frau Weber", "b) Herr Dorn", "c) Layla", "d) Tobias"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — ترى ليلى أن المشكلة في البيانات: من ليس ممثلًا فيها بما يكفي يُعرَف عليه بشكل أسوأ.",
      },
      {
        id: "b2t1b-q7",
        text: "7. Diese Person findet ihre Arbeit seit der Umstellung interessanter.",
        options: ["a) Frau Weber", "b) Herr Dorn", "c) Layla", "d) Tobias"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — دورن يقول إن العمل أصبح «deutlich interessanter» لأنه عاد يتكلم مع الناس لا الأرقام.",
      },
      {
        id: "b2t1b-q8",
        text: "8. Diese Person sagt, dass ältere Kolleginnen und Kollegen mehr Schulung brauchen.",
        options: ["a) Frau Weber", "b) Herr Dorn", "c) Layla", "d) Tobias"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — توبياس يقول إن الكبار في الفريق أقل من وجدوا وقتًا للتدريب.",
      },
      {
        id: "b2t1b-q9",
        text: "9. Diese Person möchte wissen, warum ein Programm so entschieden hat.",
        options: ["a) Frau Weber", "b) Herr Dorn", "c) Layla", "d) Tobias"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — سألت ليلى لماذا رُفض الطلب ولم يرد أحد.",
      },
    ],
  },
  {
    id: "b1-teil4",
    level: "B1",
    part: 4,
    title: "نمط Goethe B1 – Lesen Teil 4 (رسايل قراء: Ja/Nein)",
    instruction_ar:
      "اقرأ الرسائل السبعة (a–g) ثم أجب عن كل سؤال بـJa أو Nein: هل صاحب الرسالة مع أن السوبرماركت ماركت يفتح يوم الأحد؟",
    passage: `Sieben Leserinnen und Leser schreiben zum Thema „Supermärkte am Sonntag öffnen?“

a) Frau Berger, Verkäuferin: Ich arbeite seit fünfzehn Jahren im Supermarkt. Sonntag ist der einzige Tag, an dem ich meine Kinder sehe. Bitte nicht!

b) Herr Yilmaz, Busfahrer: Ich arbeite sechs Tage pro Woche, von morgens bis abends. Samstags schaffe ich es kaum einzukaufen. Ich wäre froh, wenn ich sonntags einkaufen könnte.

c) Frau Kruse, 72: Ich habe kein Auto und wohne am Stadtrand. Meine Tochter kann mich nur am Wochenende fahren. Ohne den Sonntag hätte ich kaum eine Möglichkeit.

d) Herr Petrov, Einzelhandelskaufmann: Wir haben schon jetzt zu wenig Personal. Am Sonntag würden noch mehr Kollegen ausfallen, und die Familien leiden darunter.

e) Frau Sommer, Studentin: Ich jobbe im Café und studiere unter der Woche. Sonntags hätte ich endlich Zeit für den Großeinkauf. Für mich wäre das eine große Erleichterung.

f) Herr Baumann, Rentner: In unserem Dorf gibt es seit zwei Jahren keinen Laden mehr. Ein kleiner Sonntagsladen würde vielen älteren Leuten helfen.

g) Frau Neumann, Krankenschwester: Ich arbeite im Krankenhaus auch sonntags, aber deshalb muss nicht die ganze Stadt arbeiten. Die Verkäuferinnen und Verkäufer brauchen ihren freien Tag.`,
    questions: [
      {
        id: "b1t4-q1",
        text: "20. Ist Frau Berger dafür, dass Supermärkte auch am Sonntag öffnen?",
        options: ["Ja", "Nein"],
        correctIndex: 1,
        explanation_ar: "Nein — هي تعمل في السوبرماركت ماركت وتقول إن الأحد يومها الوحيد مع أولادها.",
      },
      {
        id: "b1t4-q2",
        text: "21. Ist Herr Yilmaz dafür, dass Supermärkte auch am Sonntag öffnen?",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — يعمل ستة أيام ويعود متأخرًا، فيحتاج من يفتح له يوم الأحد.",
      },
      {
        id: "b1t4-q3",
        text: "22. Ist Frau Kruse dafür, dass Supermärkte auch am Sonntag öffnen?",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — عمرها 72 سنة وليس لديها سيارة، وابنتها تستطيع إيصالها في نهاية الأسبوع فقط.",
      },
      {
        id: "b1t4-q4",
        text: "23. Ist Herr Petrov dafür, dass Supermärkte auch am Sonntag öffnen?",
        options: ["Ja", "Nein"],
        correctIndex: 1,
        explanation_ar: "Nein — يقول إن العدد ناقص أصلًا، والأحد سيزيد الغياب ويضر عائلات العمال.",
      },
      {
        id: "b1t4-q5",
        text: "24. Ist Frau Sommer dafür, dass Supermärkte auch am Sonntag öffnen?",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — طالبة وتعمل في مقهى طوال الأسبوع، فلا تجد وقتًا غير الأحد.",
      },
      {
        id: "b1t4-q6",
        text: "25. Ist Herr Baumann dafür, dass Supermärkte auch am Sonntag öffnen?",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — قريته بقيت بدون متجر منذ سنتين، وهذا سيساعد كبار السن.",
      },
      {
        id: "b1t4-q7",
        text: "26. Ist Frau Neumann dafür, dass Supermärkte auch am Sonntag öffnen?",
        options: ["Ja", "Nein"],
        correctIndex: 1,
        explanation_ar: "Nein — تقول إنها تعمل في المستشفى يوم الأحد، لكن هذا لا يعني أن على الجميع العمل؛ البائعون يحتاجون يوم راحة.",
      },
    ],
  },
  {
    id: "b1-teil5",
    level: "B1",
    part: 5,
    title: "نمط Goethe B1 – Lesen Teil 5 (تعليمات: اختر الإجابة الصحيحة)",
    instruction_ar: "اقرأ التعليمات التالية ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال:",
    passage: `Informationen für Teilnehmerinnen und Teilnehmer des Abendkurses

Anmeldung und Bezahlung
Die Anmeldung ist nur gültig, wenn die Kursgebühr innerhalb von sieben Tagen überwiesen wird. Wer den Betrag nicht fristgerecht zahlt, verliert den Platz; es gibt keine automatische Erinnerung.

Unterricht
Der Kurs umfasst 24 Abende, immer dienstags und donnerstags von 18.30 bis 20.00 Uhr. Wer mehr als vier Abende fehlt, bekommt am Ende keine Teilnahmebestätigung. Fehlstunden müssen nicht entschuldigt werden, aber wer eine Prüfung im Kurs verpasst, kann sie nur einmal nachschreiben.

Bücher und Materialien
Das Lehrbuch ist nicht in der Gebühr enthalten und muss selbst gekauft werden. Kopien werden im Unterricht verteilt und dürfen nicht weitergegeben werden.

Änderungen
Die Schule behält sich vor, den Kurs bei weniger als acht Anmeldungen abzusagen. In diesem Fall wird die Gebühr vollständig zurückgezahlt. Bei einem Wechsel in einen anderen Kurs wird eine Bearbeitungsgebühr von 20 Euro fällig.`,
    questions: [
      {
        id: "b1t5-q1",
        text: "27. Wann muss die Kursgebühr bezahlt werden?",
        options: [
          "a) am ersten Unterrichtsabend",
          "b) innerhalb von sieben Tagen nach der Anmeldung",
          "c) am Ende des Kurses",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — النص يقول إن التسجيل سليم فقط إن حُوّلت الرسوم خلال ٧ أيام.",
      },
      {
        id: "b1t5-q2",
        text: "28. Was passiert, wenn jemand mehr als vier Abende fehlt?",
        options: [
          "a) Er bekommt keine Teilnahmebestätigung.",
          "b) Er muss den Kurs wiederholen.",
          "c) Er muss eine Strafe zahlen.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الغياب أكثر من ٤ مرات يعني عدم الحصول على شهادة حضور في النهاية.",
      },
      {
        id: "b1t5-q3",
        text: "29. Was gilt für das Lehrbuch?",
        options: [
          "a) Es ist im Preis inbegriffen.",
          "b) Es wird von der Schule ausgeliehen.",
          "c) Es muss selbst gekauft werden.",
        ],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — الكتاب غير داخل في الرسوم ويجب أن يشتريه الطالب بنفسه.",
      },
      {
        id: "b1t5-q4",
        text: "30. Wann bekommt man die Gebühr vollständig zurück?",
        options: [
          "a) wenn man in einen anderen Kurs wechselt",
          "b) wenn der Kurs wegen zu weniger Anmeldungen nicht stattfindet",
          "c) wenn man die Prüfung nicht besteht",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الاسترداد الكامل فقط لو المدرسة ألغت الدورة لقلة العدد، والتحويل لدورة أخرى عليه رسوم ٢٠ يورو.",
      },
    ],
  },
  {
    id: "b2-teil3",
    level: "B2",
    part: 3,
    title: "B2 – Lesen Teil 3 (تدريب بنمط الامتحان): عودة القطارات الليلية",
    instruction_ar:
      "اقرأ المقال من جريدة ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال. النص تدريب مكتوب على نمط الامتحان، لا نص جوته الرسمي.",
    passage: `Die Rückkehr der Nachtzüge

Lange Zeit sah es so aus, als würden Nachtzüge in Europa verschwinden. In den neunziger Jahren stellten viele Bahngesellschaften ihre Schlafwagen ein: Schnelle Verbindungen am Tag und billige Flüge machten das Reisen im Liegen unrentabel. Wer von Wien nach Berlin wollte, nahm den Flieger oder den ICE – und kam am selben Tag an.

Seit einigen Jahren ist die Nachfrage jedoch wieder gestiegen. Mehrere Länder haben neue Verbindungen bestellt, darunter Österreich, Schweden und Frankreich. Die Gründe sind unterschiedlich: Für Geschäftsreisende zählt, dass sie morgens ausgeruht ankommen und kein Hotel bezahlen. Für Familien ist wichtig, dass die Kinder während der Fahrt schlafen. Und wer auf das Klima achtet, rechnet die eingesparten Flugkilometer gern vor.

Ganz so einfach ist die Renaissance aber nicht. Kritiker weisen auf zwei Punkte hin. Erstens schwanken die Preise stark: Ein Bett in einem Einzelabteil kann teurer sein als ein Flug und ein Hotelzimmer zusammen. Zweitens sind die beliebten Abteile oft Monate im Voraus ausgebucht, weil es zu wenige Wagen gibt. Neue Schlafwagen zu bestellen dauert Jahre, und die Hersteller sind ausgelastet.

Befürworter fordern deshalb mehr politische Unterstützung. Sie verlangen nicht nur Geld für neue Fahrzeuge, sondern auch ein gemeinsames Buchungssystem: Wer heute eine Strecke über drei Länder plant, muss auf drei Websites suchen und teilweise doppelt bezahlen. Solange das so bleibt, wird der Nachtzug für viele eine schöne Idee bleiben – und kein Verkehrsmittel für den Alltag.`,
    questions: [
      {
        id: "b2t3-q1",
        text: "16. Warum wurden in den neunziger Jahren viele Nachtzüge eingestellt?",
        options: [
          "a) weil die Fahrgäste lieber im Liegen reisten",
          "b) weil schnelle Tagverbindungen und billige Flüge ihnen die Kunden nahmen",
          "c) weil es nicht genug Personal gab",
        ],
        correctIndex: 1,
        explanation_ar:
          "الإجابة (b) — المقال يقول إن القطارات السريعة نهارًا والطيران الرخيص جعلا السفر ليلًا غير مربح.",
      },
      {
        id: "b2t3-q2",
        text: "17. Was kritisiert der Text?",
        options: [
          "a) dass die Preise stark schwanken und die Betten oft ausgebucht sind",
          "b) dass es zu wenige Fahrgäste gibt",
          "c) dass die Züge zu langsam fahren",
        ],
        correctIndex: 0,
        explanation_ar:
          "الإجابة (a) — النقطتان المنتقدتان: الأسعار تتغير بشدة، والأسرّة الشعبية تبقى محجوزة لأشهر.",
      },
      {
        id: "b2t3-q3",
        text: "18. Was fordern die Befürworter außer Geld für neue Wagen?",
        options: [
          "a) mehr Werbung in den Medien",
          "b) ein gemeinsames Buchungssystem für mehrere Länder",
          "c) den Ausbau von Flughäfen",
        ],
        correctIndex: 1,
        explanation_ar:
          "الإجابة (b) — طالبوا بنظام حجز موحّد، لأن الحجز عبر ثلاث دول مختلفة حاليًا يحتاج ٣ مواقع ودفعًا مزدوجًا.",
      },
      {
        id: "b2t3-q4",
        text: "19. Welche Länder haben laut Text neue Nachtzug-Verbindungen bestellt?",
        options: ["a) Österreich, Schweden und Frankreich", "b) Deutschland, Polen und Italien", "c) Spanien, Portugal und Griechenland"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — النص ذكر النمسا والسويد وفرنسا.",
      },
      {
        id: "b2t3-q5",
        text: "20. Warum sind beliebte Abteile oft Monate vorher ausgebucht?",
        options: ["a) weil es zu wenige Wagen gibt", "b) weil die Preise besonders niedrig sind", "c) weil die Züge zu langsam fahren"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — عدد العربات قليل، وطلب العربات الجديدة يستغرق سنوات.",
      },
      {
        id: "b2t3-q6",
        text: "21. Was erschwert laut Text die Buchung über mehrere Länder?",
        options: ["a) drei verschiedene Websites und teilweise doppelte Zahlung", "b) fehlende Kreditkarten", "c) Sprachprobleme am Schalter"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — لازم تدور على ٣ مواقع وتدفع مرتين في بعض الأحيان.",
      },
    ],
  },
  {
    id: "b2-teil4",
    level: "B2",
    part: 4,
    title:
      "B2 – Lesen Teil 4 (تدريب بنمط الامتحان): أربعة أيام عمل في الأسبوع",
    instruction_ar:
      "اقرأ الآراء الثمانية (a–h) وحدد لكل جملة (22–27) الرأي الذي يناسبها. رأيان لن تستخدمهما.",
    passage: `Acht Meinungen: Vier Tage arbeiten, fünf bezahlt bekommen?

a) Vier Tage arbeiten, aber dieselbe Menge schaffen – das halte ich für eine Illusion. In meinem Beruf kann ich Aufgaben nicht schneller erledigen, nur weil ich weniger Zeit habe. Am Ende nimmt man die Arbeit mit nach Hause, und niemand bezahlt sie. (Marek, Leipzig)

b) Für mich war der zusätzliche freie Tag der Wendepunkt. Arzttermine, Haushalt, der Weg zur Kita – alles, was früher in den Abend gequetscht wurde, hat jetzt Platz. Ich bin abends deutlich ruhiger, und mein Sohn merkt das auch. (Tanja, Kassel)

c) Bei uns wurde die Umstellung von der Geschäftsleitung beschlossen, ohne die Teams zu fragen. Die Kundentermine blieben gleich, die Kolleginnen fehlen aber einen Tag. Seitdem ist die Stimmung schlecht, und zwei erfahrene Leute haben gekündigt. (Rolf, Dortmund)

d) Natürlich verdiene ich jetzt zwanzig Prozent weniger. Das war mir vorher klar, und ich habe mich bewusst dafür entschieden: Ich brauche das Geld nicht für ein größeres Auto, sondern für Zeit. Wer das anders sieht, soll es anders machen. (Ines, Freiburg)

e) Ich glaube nicht, dass das Modell flächendeckend funktioniert. In einem Handwerksbetrieb mit acht Leuten erwarten die Kunden, dass jemand von Montag bis Freitag erreichbar ist. Wir könnten höchstens abwechselnd schließen – und das kostet Aufträge. (Bernd, Erfurt)

f) In unserer Kita hängt alles an der Personaldecke. Wir müssen fünf Tage abdecken, und wir finden schon jetzt niemanden für die Nachmittage. Vier Tage pro Person wären schön – aber nur mit zusätzlichem Personal, und das bezahlt uns niemand. (Sonja, Bremen)

g) In der Steuerberatung ist das kein Thema für das ganze Jahr: Von Januar bis April arbeiten wir ohnehin sechs Tage. Von Mai bis Dezember könnte ich mir einen freien Freitag gut vorstellen – nur müssten die Fristen der Mandanten dann anders geplant werden. (Paul, Hannover)

h) Ich studiere und arbeite zwanzig Stunden pro Woche. Vier Arbeitstage passen perfekt zu meinem Stundenplan: drei Tage Bücher, ein Tag Büro, ein Tag frei. Für mich ist das keine Frage von Produktivität, sondern von Planung. (Aylin, Münster)`,
    questions: [
      {
        id: "b2t4-q1",
        text: "22. Der freie Tag entlastet den Alltag mit Kindern.",
        options: ["a) Marek", "b) Tanja", "c) Rolf", "d) Ines", "e) Bernd", "f) Sonja", "g) Paul", "h) Aylin"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تانيا تتكلم عن ابنها ومواعيد الروضة والطبيب، والراحة التي أصبحت تشعر بها.",
      },
      {
        id: "b2t4-q2",
        text: "23. Die Umstellung muss mit den Mitarbeitenden abgestimmt werden.",
        options: ["a) Marek", "b) Tanja", "c) Rolf", "d) Ines", "e) Bernd", "f) Sonja", "g) Paul", "h) Aylin"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — رولف يقول إن القرار اتُّخذ دون سؤال الفرق، والنتيجة استقالات وروح سيئة.",
      },
      {
        id: "b2t4-q3",
        text: "24. Wer weniger arbeitet, verdient auch weniger.",
        options: ["a) Marek", "b) Tanja", "c) Rolf", "d) Ines", "e) Bernd", "f) Sonja", "g) Paul", "h) Aylin"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — إينيس تقول صراحة إن دخلها قل ٢٠٪ وهي اختارت ذلك بنفسها.",
      },
      {
        id: "b2t4-q4",
        text: "25. In kleinen Handwerksbetrieben ist das Modell kaum umsetzbar.",
        options: ["a) Marek", "b) Tanja", "c) Rolf", "d) Ines", "e) Bernd", "f) Sonja", "g) Paul", "h) Aylin"],
        correctIndex: 4,
        explanation_ar: "الإجابة (e) — بيرند يشرح أن العميل يريد من يكون متاحًا من الاثنين إلى الجمعة، والإغلاق يخسّره عملًا.",
      },
      {
        id: "b2t4-q5",
        text: "26. Wer weniger arbeitet, nimmt am Ende Arbeit mit nach Hause, die niemand bezahlt.",
        options: ["a) Marek", "b) Tanja", "c) Rolf", "d) Ines", "e) Bernd", "f) Sonja", "g) Paul", "h) Aylin"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — ماريك يقول إن العمل لا ينتهي أسرع، فيُؤخذ البيت دون مقابل.",
      },
      {
        id: "b2t4-q6",
        text: "27. Diese Person sagt, dass für das Modell zusätzliches Personal nötig wäre.",
        options: ["a) Marek", "b) Tanja", "c) Rolf", "d) Ines", "e) Bernd", "f) Sonja", "g) Paul", "h) Aylin"],
        correctIndex: 5,
        explanation_ar: "الإجابة (f) — سونيا تقول إن أربعة أيام ممكنة فقط بـ«zusätzlichem Personal» ولا أحد يدفع له.",
      },
    ],
  },
  {
    id: "b2-teil5",
    level: "B2",
    part: 5,
    title: "B2 – Lesen Teil 5 (تدريب بنمط الامتحان): لائحة استخدام مكتبة",
    instruction_ar:
      "اقرأ البنود من لائحة المكتبة، واختر العنوان المناسب لكل بند من العناوين a إلى h. خمسة عناوين لن تُستخدم.",
    passage: `Inhaltsverzeichnis der Benutzungsordnung

a) Öffnungszeiten
b) Anmeldung und Bibliotheksausweis
c) Ausleihe und Leihfristen
d) Rückgabe und Mahngebühren
e) Arbeitsplätze und Gruppenräume
f) Kopieren und Drucken
g) Veranstaltungen
h) Datenschutz

§ 12 Medien werden grundsätzlich für vier Wochen ausgeliehen. Ist ein Medium nicht vorgemerkt, kann die Frist zweimal um jeweils zwei Wochen verlängert werden – online oder am Servicetresen.

§ 13 Wer ein Medium nach Ablauf der Leihfrist zurückgibt, zahlt 1,50 Euro pro angefangene Woche und Medium. Der Betrag ist auf 15 Euro pro Medium begrenzt. Bei mehr als 30 Euro offenen Gebühren wird die Ausleihe gesperrt.

§ 14 Der Bibliotheksausweis ist nicht übertragbar. Der Verlust ist unverzüglich zu melden. Bis zur Meldung haftet die ausleihende Person für alle Medien, die auf den Ausweis gebucht werden.`,
    questions: [
      {
        id: "b2t5-q1",
        text: "28. § 12",
        options: ["a) Öffnungszeiten", "b) Anmeldung und Bibliotheksausweis", "c) Ausleihe und Leihfristen", "d) Rückgabe und Mahngebühren", "e) Arbeitsplätze und Gruppenräume", "f) Kopieren und Drucken", "g) Veranstaltungen", "h) Datenschutz"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — البند عن مدة الإعارة (٤ أسابيع) والتمديد مرتين = Ausleihe und Leihfristen.",
      },
      {
        id: "b2t5-q2",
        text: "29. § 13",
        options: ["a) Öffnungszeiten", "b) Anmeldung und Bibliotheksausweis", "c) Ausleihe und Leihfristen", "d) Rückgabe und Mahngebühren", "e) Arbeitsplätze und Gruppenräume", "f) Kopieren und Drucken", "g) Veranstaltungen", "h) Datenschutz"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — البند عن الغرامة عند التأخير (١.٥٠ يورو في الأسبوع بحد ١٥) = Rückgabe und Mahngebühren.",
      },
      {
        id: "b2t5-q3",
        text: "30. § 14",
        options: ["a) Öffnungszeiten", "b) Anmeldung und Bibliotheksausweis", "c) Ausleihe und Leihfristen", "d) Rückgabe und Mahngebühren", "e) Arbeitsplätze und Gruppenräume", "f) Kopieren und Drucken", "g) Veranstaltungen", "h) Datenschutz"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — البند عن بطاقة المكتبة وأنها لا تنتقل إلى غير صاحبها = Anmeldung und Bibliotheksausweis.",
      },
    ],
  },
];




