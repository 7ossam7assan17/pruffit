// Reading exercises, shared by the Lesen page and the timed mock exam.
export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation_ar: string;
}

export interface ReadingPart {
  id: string;
  level: "B1" | "B2";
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
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — آنا ذكرت إن البداية ما كانتش سهلة (gar nicht leicht) لأن ألمانيتها كانت ضعيفة واشتاقت لعيلتها.",
      },
      {
        id: "b1-q3",
        text: "2. Am Wochenende musste Anna auf die Kinder aufpassen.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — النص بيقول صراحةً: Am Wochenende musste ich nicht arbeiten (ما كانش عليها شغل في الويك إند).",
      },
      {
        id: "b1-q4",
        text: "3. Anna hat ihre B1-Prüfung erfolgreich bestanden.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — نجحت في امتحان B1 بمجموع 89 نقطة في نهاية السنة.",
      },
    ],
  },
  {
    id: "b2-teil2",
    level: "B2",
    part: 2,
    title: "نمط Goethe B2 – Lesen Teil 2 (مقال عن العمل عن بُعد)",
    instruction_ar: "اقرأ المقال التالي واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال:",
    passage: `Die Zukunft des Arbeitens: Flexibilität oder Isolation?

Immer mehr Unternehmen in Deutschland bieten ihren Angestellten die Möglichkeit, zumindest teilweise im Homeoffice zu arbeiten. Eine aktuelle Studie des Instituts für Arbeitsmarkt zeigt, dass rund 60 Prozent der Befragten diese Flexibilität sehr schätzen, da sie täglich bis zu zwei Stunden Pendelzeit sparen und Beruf und Familie besser vereinbaren können.

Allerdings warnen Psychologen vor den Schattenseiten der digitalen Arbeitswelt. Wer dauerhaft allein vor dem Bildschirm sitzt, verliert oft den spontanen Austausch mit Kollegen, der für Kreativität und Teamgeist entscheidend ist. Zudem fällt es vielen schwer, nach Feierabend wirklich abzuschalten, wenn das Wohnzimmer gleichzeitig das Büro ist.

Experten empfehlen daher das sogenannte hybride Modell: Zwei bis drei Tage im Büro für persönliche Meetings und kreative Teamarbeit, und die restliche Woche konzentriertes Arbeiten von zu Hause aus.`,
    questions: [
      {
        id: "b2-q1",
        text: "1. Welchen Hauptvorteil sehen viele Angestellte im Homeoffice?",
        options: [
          "a) Sie verdienen deutlich mehr Geld.",
          "b) Sie sparen Fahrtzeit und organisieren ihr Familienleben besser.",
          "c) Sie müssen weniger Stunden pro Woche arbeiten.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الدراسة وضحت إنهم بيوفروا لحد ساعتين مواصلات يومياً (Pendelzeit sparen) وبينظموا الشغل والأسرة أفضل.",
      },
      {
        id: "b2-q2",
        text: "2. Wovor warnen Psychologen beim dauerhaften Arbeiten von zu Hause?",
        options: [
          "a) Vor fehlendem Kontakt zu Kollegen und Schwierigkeiten beim Abschalten.",
          "b) Vor zu hohen Stromkosten für die Mitarbeiter.",
          "c) Vor schlechter Internetverbindung in Deutschland.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — علماء النفس حذروا من فقدان التواصل التلقائي مع الزملاء وصعوبة الفصل بعد انتهاء الشغل (abzuschalten).",
      },
      {
        id: "b2-q3",
        text: "3. Was empfehlen Experten als beste Lösung?",
        options: [
          "a) Komplettes Verbot von Homeoffice.",
          "b) Eine Mischung aus Bürotagen und Arbeit von zu Hause.",
          "c) Nur noch von zu Hause zu arbeiten.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الخبراء نصحوا بالنموذج الهجين (hybride Modell): يومين أو تلاتة في المكتب والباقي من البيت.",
      },
      {
        id: "b2-q4",
        text: "4. Wie viel Zeit sparen die Befragten täglich?",
        options: ["a) bis zu einer Stunde", "b) bis zu zwei Stunden", "c) bis zu drei Stunden"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الدراسة بتقول لحد ساعتين مواصلات يومياً (bis zu zwei Stunden Pendelzeit).",
      },
      {
        id: "b2-q5",
        text: "5. Warum fällt es vielen schwer, nach der Arbeit abzuschalten?",
        options: ["a) weil das Wohnzimmer gleichzeitig das Büro ist", "b) weil die Kollegen ständig anrufen", "c) weil sie zu wenig Aufgaben haben"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — النص بيقول إن الصالة بتبقى المكتب في نفس الوقت، فالفصل صعب.",
      },
      {
        id: "b2-q6",
        text: "6. Wie viele Tage im Büro empfiehlt das hybride Modell?",
        options: ["a) einen Tag", "b) zwei bis drei Tage", "c) die ganze Woche"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — يومين لتلاتة في المكتب للاجتماعات والشغل الجماعي، والباقي من البيت.",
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
        text: "4. Die neue Wohnung ist teurer als die alte.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — النص بيقول إنها أرخص من شقتها القديمة (günstiger als meine alte Wohnung).",
      },
      {
        id: "b1b-q2",
        text: "5. Sie hat sofort eine Arbeit gefunden.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — دوّرت أربع أسابيع قبل ما تلاقي شغل (nach vier Wochen).",
      },
      {
        id: "b1b-q4",
        text: "6. Ihre Schwester kommt im Sommer zu Besuch.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — أختها جايه في ديسمبر (Im Dezember).",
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
        text: "1. Am Sonntag kann man in die Bibliothek gehen.",
        options: ["a) Richtig", "b) Falsch", "c) Das steht nicht im Text"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — النص بيقول: Am Sonntag bleibt die Bibliothek geschlossen.",
      },
      {
        id: "b1t2-q2",
        text: "2. Was ist für Studenten kostenlos?",
        options: ["a) die Anmeldung", "b) der Lernraum", "c) die Getränke"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — Anmeldung للطلبة والدارسين مجانية، والباقي بيدفع ١٢ يورو في السنة.",
      },
      {
        id: "b1t2-q3",
        text: "3. Was kostet der Helm beim Fahrradverleih?",
        options: ["a) nichts", "b) 2 Euro", "c) 12 Euro"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — ein Helm kostet 2 Euro extra.",
      },
      {
        id: "b1t2-q4",
        text: "4. Wann muss man das Fahrrad reservieren?",
        options: ["a) mindestens einen Tag vorher", "b) am selben Tag", "c) nur im Geschäft"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الحجز أونلاين متاح لحد ٢٤ ساعة قبلها (bis 24 Stunden vorher).",
      },
      {
        id: "b1t2-q5",
        text: "5. Wie lange kann man ein Buch ausleihen?",
        options: ["a) zwei Wochen", "b) vier Wochen", "c) einen Monat"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — النص: Bücher können vier Wochen ausgeliehen werden.",
      },
      {
        id: "b1t2-q6",
        text: "6. Was zahlen zwei Erwachsene und zwei Kinder beim Fahrradverleih zusammen?",
        options: ["a) 24 Euro", "b) 30 Euro", "c) 36 Euro"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — عرض العيلة: اتنين كبار واتنين أطفال بـ ٣٠ يورو في اليوم.",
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
        text: "1. Sie sind B1 und wollen abends Deutsch für die Arbeit lernen.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — إعلان C مخصص للموظفين (Deutsch für den Beruf)، مسائي وبمستوى B1.",
      },
      {
        id: "b1t3-q2",
        text: "2. Ihr Sohn ist in der 8. Klasse und braucht Hilfe in Grammatik.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — إعلان B للطلبة من الصف ٥ لـ ١٠.",
      },
      {
        id: "b1t3-q3",
        text: "3. Sie wollen ohne Anmeldung und ohne Kosten mit Leuten Deutsch sprechen.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — إعلان A مجاني بدون تسجيل (keine Anmeldung).",
      },
      {
        id: "b1t3-q4",
        text: "4. Sie sind A2 und suchen einen Intensivkurs am Abend für den Beruf.",
        options: ["a) Anzeige A passt, B und C nicht", "b) Anzeige C passt nicht, weil B1 verlangt wird", "c) Keine der Anzeigen passt"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — إعلان C بيطلب B1، فمش مناسب لمستوى A2.",
      },
      {
        id: "b1t3-q5",
        text: "5. Sie möchten, dass Ihr Kind samstags Nachhilfe bekommt.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — إعلان B فيه دروس يوم السبت كمان (auch samstags).",
      },
      {
        id: "b1t3-q6",
        text: "6. Sie müssen im Beruf E-Mails und Bewerbungen schreiben.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — إعلان C مخصص للشغل: Bewerbungen، E-Mails، Telefonate.",
      },
      {
        id: "b1t3-q7",
        text: "7. Sie haben Niveau C1 und wollen kostenlos sprechen üben.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — إعلان A مجاني وللمستويات من A2 لحد C1.",
      },
    ],
  },
  {
    id: "b2-teil1",
    level: "B2",
    part: 1,
    title: "نمط Goethe B2 – Lesen Teil 1 (مقال عن العمل التطوعي)",
    instruction_ar: "اقرأ المقال التالي ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال:",
    passage: `Ehrenamt: Zwischen Engagement und Überforderung

In Deutschland engagieren sich laut einer aktuellen Erhebung rund 29 Millionen Menschen ehrenamtlich, also mehr als ein Drittel der Bevölkerung ab 14 Jahren. Besonders verbreitet ist das Engagement im Sport, in der Kirche und im sozialen Bereich. Viele Kommunen sind inzwischen auf diese Arbeit angewiesen: Ohne Freiwillige gäbe es in zahlreichen Orten weder eine Bücherei noch eine Feuerwehr.

Die Motive der Helfenden sind unterschiedlich. Wer neu in eine Stadt zieht, nutzt das Ehrenamt oft, um Kontakte zu knüpfen. Andere möchten etwas zurückgeben, weil sie selbst einmal Unterstützung erhalten haben. Wieder andere erhoffen sich einen Vorteil im Beruf, etwa praktische Erfahrung für die Bewerbung.

Allerdings warnen Fachleute vor einer Entwicklung, die leicht übersehen wird: In Regionen, in denen die Zahl der Freiwilligen sinkt, übernehmen die verbliebenen Helfer immer mehr Aufgaben. Aus Engagement wird Verpflichtung, und aus Verpflichtung wird Überforderung. Studien zeigen, dass die Bereitschaft zu helfen deutlich zurückgeht, wenn sich Freiwillige ausgenutzt fühlen.

Experten empfehlen deshalb, Ehrenamt klar von bezahlter Arbeit zu trennen: feste Zeiten, klare Aufgaben und eine ehrliche Anerkennung. Wer Freiwillige wie kostenlose Arbeitskräfte behandelt, verliert sie langfristig.`,
    questions: [
      {
        id: "b2t1-q1",
        text: "1. Warum sind viele Kommunen auf Freiwillige angewiesen?",
        options: [
          "a) Weil sie sonst bestimmte Angebote nicht mehr finanzieren könnten.",
          "b) Weil Freiwillige besser ausgebildet sind als Angestellte.",
          "c) Weil es gesetzlich vorgeschrieben ist.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — النص بيقول إن من غير المتطوعين مفيش مكتبة ولا مطافئ في أماكن كتير، يعني الخدمات مش هتتكفل.",
      },
      {
        id: "b2t1-q2",
        text: "2. Welches Motiv nennt der Text NICHT?",
        options: [
          "a) Kontakte in einer neuen Stadt finden",
          "b) etwas zurückgeben wollen",
          "c) eine bezahlte Stelle im Verein bekommen",
        ],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — النص ذكر المعارف ورد الجميل والخبرة للسي في، لكن ما ذكرش وظيفة مدفوعة في الجمعية.",
      },
      {
        id: "b2t1-q3",
        text: "3. Was ist laut Text das Problem in manchen Regionen?",
        options: [
          "a) Es kommen zu viele Freiwillige auf einmal.",
          "b) Weniger Helfer müssen immer mehr Aufgaben übernehmen.",
          "c) Die Kommunen zahlen keine Versicherung mehr.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — عدد المتطوعين بيقل، والباقي بياخدوا مهام أكتر لحد ما يحسّوا بالإرهاق.",
      },
      {
        id: "b2t1-q4",
        text: "4. Was empfehlen die Experten?",
        options: [
          "a) Ehrenamt wie bezahlte Arbeit zu behandeln, mit klaren Zeiten und Aufgaben.",
          "b) Freiwilligenarbeit ganz abzuschaffen.",
          "c) Nur noch berufliche Erfahrung als Motiv zuzulassen.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — نصحوا بفصل التطوع عن الشغل المدفوع، بمواعيد ومهام واضحة وتقدير حقيقي.",
      },
    ],
  },
  {
    id: "b2-teil1b",
    level: "B2",
    part: 1,
    title: "نمط Goethe B2 – Lesen Teil 1 (مقال عن الذكاء الاصطناعي)",
    instruction_ar: "اقرأ المقال التالي ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال:",
    passage: `KI im Alltag: Helfer oder Kontrolleur?

Künstliche Intelligenz ist längst keine Zukunftsmusik mehr. Sie sortiert unsere Fotos, schlägt die Route im Auto vor und entscheidet mit, welche Nachrichten wir zuerst sehen. In deutschen Unternehmen hat sich der Einsatz in den letzten Jahren verdoppelt: Vor allem in der Verwaltung, im Kundenservice und in der Produktion übernehmen Programme Aufgaben, für die früher ganze Abteilungen zuständig waren.

Befürworter betonen, dass KI vor allem monotone Arbeit übernimmt. Wer früher täglich hunderte Rechnungen abtippte, kann sich heute um die Fälle kümmern, die wirklich Aufmerksamkeit brauchen. Auch in der Medizin hilft Software, Bilder schneller zu beurteilen als ein überarbeiteter Arzt am Ende einer Nachtschicht.

Kritiker sehen jedoch zwei Probleme. Erstens sind die Daten, mit denen die Systeme trainiert werden, oft einseitig: Wer in den Trainingsdaten selten vorkommt, wird auch vom Programm schlechter erkannt. Zweitens fehlt vielen Beschäftigten die Zeit, sich mit den Ergebnissen auseinanderzusetzen. Wer jede Empfehlung ungeprüft übernimmt, verliert genau die Fähigkeit, die ihn unersetzlich macht.

Fachleute raten deshalb zu klaren Regeln: Der Mensch muss die letzte Entscheidung treffen, besonders wenn es um Menschen geht — bei Bewerbungen, Krediten oder medizinischen Befunden.`,
    questions: [
      {
        id: "b2t1b-q1",
        text: "1. Was sagt der Text über den Einsatz von KI in deutschen Unternehmen?",
        options: [
          "a) Er hat in den letzten Jahren stark zugenommen.",
          "b) Er ist in der Verwaltung verboten.",
          "c) Er betrifft nur große Konzerne.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — النص بيقول إن الاستخدام اتضاعف في السنين الأخيرة، وذكر الإدارة وخدمة العملاء والإنتاج.",
      },
      {
        id: "b2t1b-q2",
        text: "2. Welchen Vorteil nennt der Text?",
        options: [
          "a) Firmen brauchen keine Angestellten mehr.",
          "b) Zeit für monotone Aufgaben wird mehr.",
          "c) Beschäftigte können sich auf Fälle konzentrieren, die Aufmerksamkeit brauchen.",
        ],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — اللي كان بيكتب فواتير بقى عنده وقت للحالات اللي محتاجة تركيز حقيقي.",
      },
      {
        id: "b2t1b-q3",
        text: "3. Was ist laut Text ein Problem mit den Trainingsdaten?",
        options: [
          "a) Sie sind oft einseitig, deshalb werden seltene Fälle schlechter erkannt.",
          "b) Sie sind zu teuer für kleine Firmen.",
          "c) Sie werden zu schnell gelöscht.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — البيانات أحادية الجانب، فاللي مش ممثّل فيها كفاية بيتعرّف عليه بشكل أسوأ.",
      },
      {
        id: "b2t1b-q4",
        text: "4. Was empfehlen Fachleute?",
        options: [
          "a) KI nur noch in der Medizin einzusetzen",
          "b) Dass der Mensch die letzte Entscheidung trifft",
          "c) Dass Beschäftigte Ergebnisse grundsätzlich ablehnen",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الخبراء بيطالبوا بقواعد واضحة: الإنسان هو اللي بياخد القرار الأخير، خصوصاً لو الموضوع بيخص ناس.",
      },
      {
        id: "b2t1b-q5",
        text: "5. Was passiert laut Text, wenn Beschäftigte jede Empfehlung ungeprüft übernehmen?",
        options: ["a) Sie verlieren genau die Fähigkeit, die sie unersetzlich macht.", "b) Sie werden schneller befördert.", "c) Sie arbeiten zuverlässiger als vorher."],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — النص بيقول إن اللي بياخد التوصيات من غير فحص بيفقد القدرة اللي بتخليه مش سهل الاستبدال.",
      },
    ],
  },
  {
    id: "b1-teil4",
    level: "B1",
    part: 4,
    title: "نمط Goethe B1 – Lesen Teil 4 (تعليقات: اختار التعليق المناسب)",
    instruction_ar:
      "اقرأ التعليقات الأربعة (a–d) وبعدين اختار لكل موقف التعليق اللي يناسبه. أكتر من موقف ممكن يناسبهم نفس التعليق.",
    passage: `Vier Leserinnen und Leser schreiben zum Thema „Supermärkte am Sonntag öffnen?“

a) Endlich! Wer die ganze Woche arbeitet, hat sonst kaum Zeit zum Einkaufen. Ich finde aber, die Verkäuferinnen und Verkäufer sollten selbst entscheiden dürfen, an welchen Tagen sie arbeiten.

b) Ich arbeite selbst im Einzelhandel. Sonntag ist der einzige Tag, an dem ich meine Familie sehe. Bitte nicht — wir sind keine Maschinen.

c) Bei uns im Dorf gibt es seit zwei Jahren keinen Supermarkt mehr, ich fahre zwanzig Minuten mit dem Auto. Für ältere Leute ohne Auto wäre ein Sonntag im Laden eine große Erleichterung.

d) Das Problem ist doch nicht der Sonntag, sondern der Abend. Ich komme um zwanzig Uhr nach Hause, und dann ist alles geschlossen.`,
    questions: [
      {
        id: "b1t4-q1",
        text: "1. Sie arbeiten bis 19 Uhr und schaffen es nie, vor Ladenschluss einzukaufen.",
        options: ["a", "b", "c", "d"],
        correctIndex: 3,
        explanation_ar: "التعليق (d) — صاحبه بيقول المشكلة مش الأحد، المشكلة إنه بيرجع البيت الساعة ٨ وكل حاجة مقفولة.",
      },
      {
        id: "b1t4-q2",
        text: "2. Sie arbeiten im Supermarkt und möchten den Sonntag mit Ihrer Familie verbringen.",
        options: ["a", "b", "c", "d"],
        correctIndex: 1,
        explanation_ar: "التعليق (b) — بيدافع عن حق العاملين في الإجازة يوم الأحد مع عيلتهم.",
      },
      {
        id: "b1t4-q3",
        text: "3. Ihre Mutter ist 80 und kann nur am Wochenende einkaufen, wenn jemand sie fährt.",
        options: ["a", "b", "c", "d"],
        correctIndex: 2,
        explanation_ar: "التعليق (c) — بيتكلم عن كبار السن اللي معندهمش عربية، وده نفس الموقف.",
      },
      {
        id: "b1t4-q4",
        text: "4. Sie finden, dass Angestellte selbst entscheiden sollten, wann sie arbeiten.",
        options: ["a", "b", "c", "d"],
        correctIndex: 0,
        explanation_ar: "التعليق (a) — صاحبه مؤيد بس شرطه إن العاملين هم اللي يختاروا أيام شغلهم.",
      },
      {
        id: "b1t4-q5",
        text: "5. Sie wohnen auf dem Land und der nächste Laden ist weit weg.",
        options: ["a", "b", "c", "d"],
        correctIndex: 2,
        explanation_ar: "التعليق (c) — بيتكلم عن قرية بقى فيها من غير سوبر ماركت والمسافة بعيدة.",
      },
      {
        id: "b1t4-q6",
        text: "6. Sie arbeiten sechs Tage pro Woche und haben nur am Wochenende Zeit.",
        options: ["a", "b", "c", "d"],
        correctIndex: 0,
        explanation_ar: "التعليق (a) — اللي بيشتغل طول الأسبوع ملوش وقت غير الويك إند، وده اللي التعليق بيقوله.",
      },
      {
        id: "b1t4-q7",
        text: "7. Sie arbeiten selbst im Einzelhandel und möchten sonntags nicht arbeiten.",
        options: ["a", "b", "c", "d"],
        correctIndex: 1,
        explanation_ar: "التعليق (b) — صاحبه بيشتغل في البيع وبيقول الأحد يومه الوحيد مع عيلته.",
      },
    ],
  },
  {
    id: "b1-teil5",
    level: "B1",
    part: 5,
    title: "نمط Goethe B1 – Lesen Teil 5 (تعليمات: اختار الإجابة الصح)",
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
        text: "1. Wann muss die Kursgebühr bezahlt werden?",
        options: [
          "a) am ersten Unterrichtsabend",
          "b) innerhalb von sieben Tagen nach der Anmeldung",
          "c) am Ende des Kurses",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — النص بيقول إن التسجيل سليم بس لو الرسوم اتحوّلت خلال ٧ أيام.",
      },
      {
        id: "b1t5-q2",
        text: "2. Was passiert, wenn jemand mehr als vier Abende fehlt?",
        options: [
          "a) Er bekommt keine Teilnahmebestätigung.",
          "b) Er muss den Kurs wiederholen.",
          "c) Er muss eine Strafe zahlen.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الغياب أكتر من ٤ مرات معناه مفيش شهادة حضور في الآخر.",
      },
      {
        id: "b1t5-q3",
        text: "3. Was gilt für das Lehrbuch?",
        options: [
          "a) Es ist im Preis inbegriffen.",
          "b) Es wird von der Schule ausgeliehen.",
          "c) Es muss selbst gekauft werden.",
        ],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — الكتاب مش داخل في الرسوم ولازم الطالب يشتريه بنفسه.",
      },
      {
        id: "b1t5-q4",
        text: "4. Wann bekommt man die Gebühr vollständig zurück?",
        options: [
          "a) wenn man in einen anderen Kurs wechselt",
          "b) wenn der Kurs wegen zu weniger Anmeldungen nicht stattfindet",
          "c) wenn man die Prüfung nicht besteht",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الاسترداد الكامل بس لو المدرسة ألغت الكورس لقلة العدد، والتحويل لكورس تاني عليه رسوم ٢٠ يورو.",
      },
    ],
  },
  {
    id: "b2-teil3",
    level: "B2",
    part: 3,
    title: "B2 – Lesen Teil 3 (تدريب بنمط الامتحان): عودة القطارات الليلية",
    instruction_ar:
      "اقرأ المقال من جريدة ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال. النص تدريب مكتوب على نمط الامتحان، مش نص جوته الرسمي.",
    passage: `Die Rückkehr der Nachtzüge

Lange Zeit sah es so aus, als würden Nachtzüge in Europa verschwinden. In den neunziger Jahren stellten viele Bahngesellschaften ihre Schlafwagen ein: Schnelle Verbindungen am Tag und billige Flüge machten das Reisen im Liegen unrentabel. Wer von Wien nach Berlin wollte, nahm den Flieger oder den ICE – und kam am selben Tag an.

Seit einigen Jahren ist die Nachfrage jedoch wieder gestiegen. Mehrere Länder haben neue Verbindungen bestellt, darunter Österreich, Schweden und Frankreich. Die Gründe sind unterschiedlich: Für Geschäftsreisende zählt, dass sie morgens ausgeruht ankommen und kein Hotel bezahlen. Für Familien ist wichtig, dass die Kinder während der Fahrt schlafen. Und wer auf das Klima achtet, rechnet die eingesparten Flugkilometer gern vor.

Ganz so einfach ist die Renaissance aber nicht. Kritiker weisen auf zwei Punkte hin. Erstens schwanken die Preise stark: Ein Bett in einem Einzelabteil kann teurer sein als ein Flug und ein Hotelzimmer zusammen. Zweitens sind die beliebten Abteile oft Monate im Voraus ausgebucht, weil es zu wenige Wagen gibt. Neue Schlafwagen zu bestellen dauert Jahre, und die Hersteller sind ausgelastet.

Befürworter fordern deshalb mehr politische Unterstützung. Sie verlangen nicht nur Geld für neue Fahrzeuge, sondern auch ein gemeinsames Buchungssystem: Wer heute eine Strecke über drei Länder plant, muss auf drei Websites suchen und teilweise doppelt bezahlen. Solange das so bleibt, wird der Nachtzug für viele eine schöne Idee bleiben – und kein Verkehrsmittel für den Alltag.`,
    questions: [
      {
        id: "b2t3-q1",
        text: "1. Warum wurden in den neunziger Jahren viele Nachtzüge eingestellt?",
        options: [
          "a) weil die Fahrgäste lieber im Liegen reisten",
          "b) weil schnelle Tagverbindungen und billige Flüge ihnen die Kunden nahmen",
          "c) weil es nicht genug Personal gab",
        ],
        correctIndex: 1,
        explanation_ar:
          "الإجابة (b) — المقال بيقول إن القطارات السريعة بالنهار والطيران الرخيص خلّوا السفر بالليل مش مربح.",
      },
      {
        id: "b2t3-q2",
        text: "2. Was kritisiert der Text?",
        options: [
          "a) dass die Preise stark schwanken und die Betten oft ausgebucht sind",
          "b) dass es zu wenige Fahrgäste gibt",
          "c) dass die Züge zu langsam fahren",
        ],
        correctIndex: 0,
        explanation_ar:
          "الإجابة (a) — النقطتين اللي اتنقدوا: الأسعار بتتغير بشدة، والأسرّة الشعبية بتبقى محجوزة لشهور.",
      },
      {
        id: "b2t3-q3",
        text: "3. Was fordern die Befürworter außer Geld für neue Wagen?",
        options: [
          "a) mehr Werbung in den Medien",
          "b) ein gemeinsames Buchungssystem für mehrere Länder",
          "c) den Ausbau von Flughäfen",
        ],
        correctIndex: 1,
        explanation_ar:
          "الإجابة (b) — طالبوا بنظام حجز موحّد، لأن الحجز عبر ٣ دول حاليًا محتاج ٣ مواقع ودفع مزدوج.",
      },
      {
        id: "b2t3-q4",
        text: "4. Welche Länder haben laut Text neue Nachtzug-Verbindungen bestellt?",
        options: ["a) Österreich, Schweden und Frankreich", "b) Deutschland, Polen und Italien", "c) Spanien, Portugal und Griechenland"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — النص ذكر النمسا والسويد وفرنسا.",
      },
      {
        id: "b2t3-q5",
        text: "5. Warum sind beliebte Abteile oft Monate vorher ausgebucht?",
        options: ["a) weil es zu wenige Wagen gibt", "b) weil die Preise besonders niedrig sind", "c) weil die Züge zu langsam fahren"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — عدد العربيات قليل، وطلب العربيات الجديدة بياخد سنين.",
      },
      {
        id: "b2t3-q6",
        text: "6. Was erschwert laut Text die Buchung über mehrere Länder?",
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
    title: "B2 – Lesen Teil 4 (تدريب بنمط الامتحان): أربعة أيام عمل في الأسبوع",
    instruction_ar:
      "اقرأ الآراء من a إلى e، وحدد الرأي اللي يناسب كل عنوان. رأي واحد مش مستخدم. النصوص تدريب على نمط الامتحان.",
    passage: `a) Vier Tage arbeiten, aber dieselbe Menge schaffen – das halte ich für eine Illusion. In meinem Beruf kann ich Aufgaben nicht schneller erledigen, nur weil ich weniger Zeit habe. Am Ende nimmt man die Arbeit mit nach Hause, und niemand bezahlt sie. (Marek, Leipzig)

b) Für mich war der zusätzliche freie Tag der Wendepunkt. Arzttermine, Haushalt, der Weg zur Kita – alles, was früher in den Abend gequetscht wurde, hat jetzt Platz. Ich bin abends deutlich ruhiger, und mein Sohn merkt das auch. (Tanja, Kassel)

c) Bei uns wurde die Umstellung von der Geschäftsleitung beschlossen, ohne die Teams zu fragen. Die Kundentermine blieben gleich, die Kolleginnen fehlen aber einen Tag. Seitdem ist die Stimmung schlecht, und zwei erfahrene Leute haben gekündigt. (Rolf, Dortmund)

d) Natürlich verdiene ich jetzt zwanzig Prozent weniger. Das war mir vorher klar, und ich habe mich bewusst dafür entschieden: Ich brauche das Geld nicht für ein größeres Auto, sondern für Zeit. Wer das anders sieht, soll es anders machen. (Ines, Freiburg)

e) Ich glaube nicht, dass das Modell flächendeckend funktioniert. In einem Handwerksbetrieb mit acht Leuten erwarten die Kunden, dass jemand von Montag bis Freitag erreichbar ist. Wir könnten höchstens abwechselnd schließen – und das kostet Aufträge. (Bernd, Erfurt)`,
    questions: [
      {
        id: "b2t4-q1",
        text: "22. Der freie Tag entlastet den Alltag mit Kindern.",
        options: ["a", "b", "c", "d", "e"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تانيا بتتكلم عن ابنها والمواعيد والروضة، والراحة النفسية اللي حسّت بيها.",
      },
      {
        id: "b2t4-q2",
        text: "23. Die Umstellung muss mit den Mitarbeitenden abgestimmt werden.",
        options: ["a", "b", "c", "d", "e"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — رولف بيقول القرار اتاخد من فوق من غير سؤال الفرق، والنتيجة استقالات.",
      },
      {
        id: "b2t4-q3",
        text: "24. Wer weniger arbeitet, verdient auch weniger.",
        options: ["a", "b", "c", "d", "e"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — إينيس بتقول صريح إن دخلها قل ٢٠٪ وهي اختارت كده بنفسها.",
      },
      {
        id: "b2t4-q4",
        text: "25. In kleinen Handwerksbetrieben ist das Modell kaum umsetzbar.",
        options: ["a", "b", "c", "d", "e"],
        correctIndex: 4,
        explanation_ar: "الإجابة (e) — بيرند بيشرح إن العميل عايز حد متاح من الاتنين للجمعة، والقفل بيخسّره شغل.",
      },
      {
        id: "b2t4-q5",
        text: "26. Wer weniger arbeitet, nimmt am Ende Arbeit mit nach Hause, die niemand bezahlt.",
        options: ["a", "b", "c", "d", "e"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — ماريك بيقول إن الشغل مش بيخلص أسرع، فبيتاخد البيت من غير مقابل.",
      },
    ],
  },
  {
    id: "b2-teil5",
    level: "B2",
    part: 5,
    title: "B2 – Lesen Teil 5 (تدريب بنمط الامتحان): لائحة استخدام مكتبة",
    instruction_ar:
      "اقرأ البنود من لائحة المكتبة، واختار العنوان المناسب لكل بند من العناوين a إلى h. أربع عناوين مش هتستخدم.",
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

§ 14 Der Bibliotheksausweis ist nicht übertragbar. Der Verlust ist unverzüglich zu melden. Bis zur Meldung haftet die ausleihende Person für alle Medien, die auf den Ausweis gebucht werden.

§ 15 Gruppenräume können höchstens drei Stunden pro Tag gebucht werden; eine Verlängerung ist am Servicetresen möglich, wenn der Raum frei bleibt. In den Lesesälen sind Getränke nur in geschlossenen Behältern erlaubt, Speisen sind nicht gestattet.`,
    questions: [
      {
        id: "b2t5-q1",
        text: "27. § 12",
        options: ["a", "b", "c", "d", "e", "f", "g", "h"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — البند عن مدة الإعارة (٤ أسابيع) والتمديد مرتين، وده عنوان Ausleihe und Leihfristen.",
      },
      {
        id: "b2t5-q2",
        text: "28. § 13",
        options: ["a", "b", "c", "d", "e", "f", "g", "h"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — البند عن الغرامة عند التأخير (١٫٥٠ يورو في الأسبوع بحد ١٥)، وده Rückgabe und Mahngebühren.",
      },
      {
        id: "b2t5-q3",
        text: "29. § 14",
        options: ["a", "b", "c", "d", "e", "f", "g", "h"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — البند عن كارنيه المكتبة وإنه مش ينتقل لغيره والمسؤولية عند الفقد، وده Anmeldung und Bibliotheksausweis.",
      },
      {
        id: "b2t5-q4",
        text: "30. § 15",
        options: ["a", "b", "c", "d", "e", "f", "g", "h"],
        correctIndex: 4,
        explanation_ar: "الإجابة (e) — البند عن حجز غرف المجموعات والقراءة، وده Arbeitsplätze und Gruppenräume.",
      },
    ],
  },
];




