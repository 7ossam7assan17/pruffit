// Extra reading practice. Same shape as the official parts, written for PrüfFit;
// none of these texts or questions repeats an existing one. They appear on the
// practice page only, so the timed exam keeps the official five-part structure.
import type { ReadingPart } from "./lesen-data";

export const READING_EXTRA: ReadingPart[] = [
  {
    id: "x-b2-teil1-repair",
    level: "B2",
    part: 1,
    title:
      "أربع أصوات: إصلاح الأجهزة بدل رميها (مطابقة)",
    instruction_ar:
      "اقرأ النصوص الأربعة (a–d) وحدد لكل جملة (1–9) النص الذي تصفه الجملة. يمكن اختيار النص الواحد أكثر من مرة.",
    passage: `Vier Stimmen: Reparieren statt wegwerfen

a) Herr Kalb, Ehrenamtlicher im Repair-Café: Ich bin Elektriker im Ruhestand und repariere jeden zweiten Samstag im Bürgerhaus Toaster, Lampen und Kaffeemaschinen. Die Leute bringen ihre Geräte selbst mit, ich zeige ihnen, was kaputt ist. Das größte Hindernis sind die Ersatzteile: Manche Hersteller verkaufen sie nicht einzeln, und einige Geräte sind so verklebt, dass man sie kaum öffnen kann.

b) Selma, Studentin: Mein Laptop war nach vier Jahren sehr langsam. Ein neues Gerät hätte 700 Euro gekostet. Im Repair-Café haben wir eine neue Festplatte eingebaut, das hat 40 Euro gekostet. Ich habe dabei gelernt, wie so ein Gerät von innen aussieht — das hätte mir keine Werkstatt gezeigt.

c) Nils, Elektrogeschäft: Ich repariere Waschmaschinen und Kühlschränke, aber ehrlich: Bei einem Toaster für 20 Euro kann ich keine 60 Euro Arbeitszeit berechnen. Die Kundinnen und Kunden entscheiden über den Preis, nicht über die Umwelt. Wer wirklich etwas ändern will, muss bei den Preisen anfangen.

d) Frau Reuter, Umweltberaterin: Der größte Gewinn ist nicht das einzelne Gerät, sondern die Menge: Jedes Jahr landen in Deutschland rund zwei Millionen Tonnen Elektrogeräte im Müll. Deshalb brauchen wir klare gesetzliche Regeln — ein Recht auf Reparatur, Ersatzteile für mindestens zehn Jahre. Und Reparaturwerkstätten schaffen Arbeit hier bei uns, nicht in einer Fabrik auf einem anderen Kontinent.`,
    questions: [
      {
        id: "x-b2-t1-q1",
        text: "1. Diese Person repariert ehrenamtlich alte Geräte.",
        options: ["a) Herr Kalb", "b) Selma", "c) Nils", "d) Frau Reuter"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — السيد كالب كهربائي متقاعد يصلح في Repair-Café كل سبت مرة أخرى.",
      },
      {
        id: "x-b2-t1-q2",
        text: "2. Diese Person hat ein Gerät reparieren lassen und dabei etwas gelernt.",
        options: ["a) Herr Kalb", "b) Selma", "c) Nils", "d) Frau Reuter"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — غيّرت سلمى القرص الصلب في الورشة وتعلمت شكل الجهاز من الداخل.",
      },
      {
        id: "x-b2-t1-q3",
        text: "3. Diese Person sagt, dass Ersatzteile oft das Problem sind.",
        options: ["a) Herr Kalb", "b) Selma", "c) Nils", "d) Frau Reuter"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — يقول إن هناك شركات لا تبيع قطع الغيار وحدها، وهناك أجهزة ملصوقة لا تُفتح.",
      },
      {
        id: "x-b2-t1-q4",
        text: "4. Diese Person erklärt, warum Kundinnen und Kunden oft ein neues Gerät kaufen.",
        options: ["a) Herr Kalb", "b) Selma", "c) Nils", "d) Frau Reuter"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — نيلس يقول إن سعر الإصلاح أعلى من سعر الجهاز الجديد، فيختار الناس بحسب المال.",
      },
      {
        id: "x-b2-t1-q5",
        text: "5. Diese Person fordert gesetzliche Regeln für Reparaturen.",
        options: ["a) Herr Kalb", "b) Selma", "c) Nils", "d) Frau Reuter"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — المستشارة البيئية تطالب بحق في الإصلاح وقطع غيار ١٠ سنين.",
      },
      {
        id: "x-b2-t1-q6",
        text: "6. Diese Person sagt, dass Reparaturen Arbeitsplätze vor Ort schaffen.",
        options: ["a) Herr Kalb", "b) Selma", "c) Nils", "d) Frau Reuter"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — تقول إن ورش الإصلاح تعمل هنا لا في مصنع في قارة أخرى.",
      },
      {
        id: "x-b2-t1-q7",
        text: "7. Diese Person bietet selbst einen Reparaturservice an.",
        options: ["a) Herr Kalb", "b) Selma", "c) Nils", "d) Frau Reuter"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — نيلس عنده محل كهرباء ويصلح غسالات وتلاجات.",
      },
      {
        id: "x-b2-t1-q8",
        text: "8. Diese Person freut sich, dass sie Geld gespart hat.",
        options: ["a) Herr Kalb", "b) Selma", "c) Nils", "d) Frau Reuter"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — سلمى دفعت 40 يورو بدل 700.",
      },
      {
        id: "x-b2-t1-q9",
        text: "9. Diese Person sagt, dass manche Geräte absichtlich schwer zu öffnen sind.",
        options: ["a) Herr Kalb", "b) Selma", "c) Nils", "d) Frau Reuter"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — يقول إن هناك أجهزة ملصوقة يصعب جدًا فتحها.",
      },
    ],
  },
  {
    id: "x-b2-teil3-wald",
    level: "B2",
    part: 3,
    title: "مقال من جريدة عن الغابة في أزمة المناخ",
    instruction_ar:
      "اقرأ المقال ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال. النص تدريب مكتوب على نمط الامتحان، لا نص جوته الرسمي.",
    passage: `Der Wald unter Stress

Wer heute durch einen Fichtenwald im Harz wandert, sieht braune Kronen und kahle Flächen. Drei trockene Sommer in Folge haben die Bäume so geschwächt, dass der Borkenkäfer leichtes Spiel hatte. Förster sprechen von einer Krise, die schneller kommt, als alle Modelle vorhergesagt hatten.

Die Ursache ist nicht allein die Hitze. Fichten wurden über Jahrzehnte gepflanzt, weil sie schnell wachsen und gutes Holz liefern. Sie stehen aber flach im Boden und brauchen viel Wasser – genau das, was in trockenen Jahren fehlt. Natürliche Mischwälder mit Buchen und Eichen halten mehr aus, doch sie brauchen Jahrzehnte, bis sie wirtschaftlich genutzt werden können.

Forstbetriebe reagieren unterschiedlich. Einige roden die Flächen und verkaufen das Holz, bevor es an Wert verliert. Andere lassen die Flächen bewusst in Ruhe und hoffen, dass sich von selbst eine Mischung einstellt. Wieder andere pflanzen Baumarten aus wärmeren Regionen, etwa Esskastanien – ein Experiment, dessen Ergebnis erst die nächste Generation sieht.

Klar ist: Der Wald, den wir in fünfzig Jahren sehen, wird anders aussehen als der von heute. Die Frage ist nur, ob er dann noch dieselben Aufgaben erfüllt – Wasser speichern, CO2 binden, Menschen erholen lassen.`,
    questions: [
      {
        id: "x-b2-t3-q1",
        text: "1. Warum hatten die Borkenkäfer leichtes Spiel?",
        options: [
          "a) weil die Bäume durch trockene Sommer geschwächt waren",
          "b) weil die Förster zu wenig gearbeitet haben",
          "c) weil es zu viel geregnet hat",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الصيف الجاف أضعف الشجر فأصبح سهلًا على الخنفساء.",
      },
      {
        id: "x-b2-t3-q2",
        text: "2. Warum wurden Fichten so oft gepflanzt?",
        options: [
          "a) Sie halten Trockenheit besonders gut aus.",
          "b) Sie wachsen schnell und liefern gutes Holz.",
          "c) Sie brauchen keinen Platz.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تكبر بسرعة وخشبها جيد.",
      },
      {
        id: "x-b2-t3-q3",
        text: "3. Was ist der Nachteil von Mischwäldern?",
        options: [
          "a) Sie sind für die Wirtschaft uninteressant.",
          "b) Sie brauchen Jahrzehnte, bis man sie nutzen kann.",
          "c) Sie vertragen kein Wasser.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تحتاج عشرات السنين حتى تصبح مجدية اقتصاديًا.",
      },
      {
        id: "x-b2-t3-q4",
        text: "4. Was machen manche Forstbetriebe mit den geschädigten Flächen?",
        options: [
          "a) Sie verkaufen das Holz schnell, bevor es an Wert verliert.",
          "b) Sie bauen Häuser darauf.",
          "c) Sie verkaufen die Flächen an Banken.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — يقطعوا ويبيعوا الخشب قبل ما قيمته تقل.",
      },
      {
        id: "x-b2-t3-q5",
        text: "5. Was ist laut Text offen?",
        options: [
          "a) ob es überhaupt noch Wald geben wird",
          "b) ob der neue Wald dieselben Aufgaben erfüllen kann",
          "c) ob Förster weiterarbeiten dürfen",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — السؤال المفتوح هو هل الغابة الجديدة ستقدر تعمل نفس الوظايف.",
      },
      {
        id: "x-b2-t3-q6",
        text: "6. Welche Aufgaben des Waldes nennt der Text am Ende?",
        options: ["a) Wasser speichern, CO2 binden und Menschen erholen lassen", "b) Holz verkaufen und Straßen bauen", "c) Tiere züchten und Getreide anbauen"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — آخر سطر في النص يسمّي هذه المهام الثلاث بالضبط.",
      },
    ],
  },
  {
    id: "x-b2-teil5-makerspace",
    level: "B2",
    part: 5,
    title: "لائحة استخدام ورشة الحي (عناوين للبنود)",
    instruction_ar:
      "اقرأ البنود من لائحة الاستخدام، واختر العنوان المناسب لكل بند من العناوين a إلى h. أربعة عناوين لن تُستخدم.",
    passage: `Hausordnung des Stadtteilzentrums „Werkraum“

a) Öffnungszeiten und Zugang
b) Mitgliedschaft und Kosten
c) Sicherheit an den Maschinen
d) Aufsicht und Minderjährige
e) Material und Werkzeug
f) Lärm und Rücksicht
g) Reinigung und Ordnung
h) Haftung und Schäden

§ 21 Der Werkraum ist montags bis freitags von 14 bis 21 Uhr geöffnet, samstags von 10 bis 16 Uhr. Der Zugang erfolgt über den Hof; der Schlüssel wird an der Rezeption abgeholt und muss vor dem Verlassen zurückgebracht werden.

§ 22 Die Nutzung kostet 12 Euro im Monat. Wer nur einmal hereinschauen möchte, zahlt 4 Euro pro Tag. Für Schülerinnen, Studierende und Auszubildende gilt der halbe Preis; der Nachweis ist bei der Anmeldung vorzulegen.

§ 23 An Kreissäge, Bandsäge und Bohrmaschine darf nur arbeiten, wer eine Einweisung von mindestens einer Stunde besucht hat. Schutzbrille und Gehörschutz sind Pflicht. Wer ohne Einweisung eine Maschine startet, verliert die Nutzungsberechtigung für vier Wochen.

§ 24 Jugendliche unter 16 Jahren dürfen den Werkraum nur in Begleitung einer erwachsenen Person betreten. Für Schulklassen ist eine Anmeldung zwei Wochen vorher nötig.

§ 25 Werkzeug wird nach Gebrauch gereinigt an seinen Platz zurückgebracht. Wer eine Maschine beschädigt, meldet das sofort der Aufsicht. Absichtliche Schäden werden der Versicherung gemeldet; fahrlässige Schäden bis 50 Euro trägt die Nutzerin oder der Nutzer selbst.

§ 26 Zwischen 20 und 21 Uhr sind lärmintensive Arbeiten zu unterlassen, weil im selben Gebäude eine Beratungsstelle arbeitet.`,
    questions: [
      {
        id: "x-b2-t5-q1",
        text: "1. § 22",
        options: ["a", "b", "c", "d", "e", "f", "g", "h"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — البند عن الاشتراك والتكلفة (١٢ يورو شهريًا ونصف السعر للطلبة) = Mitgliedschaft und Kosten.",
      },
      {
        id: "x-b2-t5-q2",
        text: "2. § 23",
        options: ["a", "b", "c", "d", "e", "f", "g", "h"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — البند عن السلامة على الماكينات والتدريب الإلزامي = Sicherheit an den Maschinen.",
      },
      {
        id: "x-b2-t5-q3",
        text: "3. § 24",
        options: ["a", "b", "c", "d", "e", "f", "g", "h"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — البند عن القُصّر والإشراف = Aufsicht und Minderjährige.",
      },
    ],
  },

  {
    id: "x-b1-teil1-umzug",
    level: "B1",
    part: 1,
    title: "مدونة عن أول أسبوع في مدينة جديدة",
    instruction_ar:
      "اقرأ النص ثم قرّر لكل جملة: صح (Richtig) أم خطأ (Falsch). النص تدريب مكتوب على نمط الامتحان، لا نص جوته الرسمي.",
    passage: `Meine erste Woche in Freiburg

Hallo! Ich bin Lina, 26, und komme aus Tunesien. Vor einer Woche bin ich nach Freiburg gezogen, weil ich hier eine Ausbildung als Krankenpflegerin anfange. Die Wohnung habe ich schon im Sommer gesucht — das war schwer, weil viele Vermieter kein Zimmer an jemanden ohne deutschen Arbeitsvertrag geben wollten. Am Ende habe ich über eine Kollegin ein kleines Zimmer in einer Dreier-WG gefunden.

Die erste Woche war anstrengend. Ich musste mich beim Einwohnermeldeamt anmelden, ein Bankkonto eröffnen und eine Krankenversicherung abschließen. Ohne Termin geht hier fast nichts: Für die Anmeldung habe ich vierzehn Tage gewartet. Das war neu für mich, denn zu Hause regelt man so etwas oft am selben Tag.

Mein Deutsch ist noch nicht perfekt. Im Supermarkt verstehe ich fast alles, aber wenn zwei Leute schnell miteinander sprechen, verliere ich den Faden. Meine Mitbewohner sind geduldig und korrigieren mich freundlich. Am Wochenende waren wir zusammen wandern, und ich habe zum ersten Mal „Grüß Gott“ gehört — hier sagt man das oft.

Was mir am meisten hilft: jeden Tag zwanzig Minuten Nachrichten auf Deutsch hören. Das habe ich mir fest vorgenommen.`,
    questions: [
      {
        id: "x-b1-t1-q1",
        text: "1. Lina hat ihre Wohnung in Freiburg schon vor dem Umzug gefunden.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — دوّرت على الشقة في الصيف، قبل أن تنتقل بأسبوع.",
      },
      {
        id: "x-b1-t1-q2",
        text: "2. Viele Vermieter wollten ihr ohne deutschen Arbeitsvertrag kein Zimmer geben.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — النص يقول إن ذلك هو ما جعل البحث صعبًا.",
      },
      {
        id: "x-b1-t1-q3",
        text: "3. Für die Anmeldung beim Amt hat sie keinen Termin gebraucht.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — مُددت أربعة عشر يومًا لموعد التسجيل (vierzehn Tage gewartet).",
      },
      {
        id: "x-b1-t1-q4",
        text: "4. In ihrer Heimat erledigt man solche Termine oft am selben Tag.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — النص يقول إنهم في بلدها ينهون هذه الأمور في اليوم نفسه.",
      },
      {
        id: "x-b1-t1-q5",
        text: "5. Ihre Mitbewohner ärgern sich über ihre Fehler.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — يصححوا لها بلطف (korrigieren mich freundlich).",
      },
      {
        id: "x-b1-t1-q6",
        text: "6. Sie hört jeden Tag zwanzig Minuten Nachrichten auf Deutsch.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — هذا ما وضعته لنفسها كعادة يومية.",
      },
    ],
  },
  {
    id: "x-b1-teil3-kurse",
    level: "B1",
    part: 3,
    title: "إعلانات: مكتبة وشغل وركن تعلم",
    instruction_ar:
      "اقرأ الإعلانات الثلاثة، ثم اختر الإعلان (a أو b أو c) المناسب لكل موقف:",
    passage: `Anzeige A — Offene Werkstatt im Jugendzentrum

Wer möchte, kann dienstags und freitags von 16 bis 19 Uhr in unserer Werkstatt mit Holz und Metall arbeiten. Werkzeug und Material sind vorhanden, die Nutzung kostet nichts. Kinder unter 14 Jahren dürfen nur mit einem Erwachsenen teilnehmen. Vorkenntnisse braucht man nicht, ein Betreuer hilft.

Anzeige B — Bücherbus für Erwachsene

Unser Bücherbus hält jeden Montag von 15 bis 17 Uhr am Rathaus. Wer einen gültigen Ausweis hat, kann Bücher, Hörbücher und Zeitschriften für vier Wochen kostenlos ausleihen. Für Kinder ist der Bus nicht geeignet: Es gibt keine Bilderbücher und keine Spiele.

Anzeige C — Abendkurs für Deutsch im Alltag

Jeden Donnerstag 18.30 bis 20 Uhr üben wir Deutsch für den Alltag: Arzttermine, Ämter, Wohnungssuche. Der Kurs kostet 8 Euro pro Abend, bezahlt wird direkt im Kurs. Für Teilnehmende ab Niveau A2. Anmeldung bis Montag per E-Mail, die Plätze sind begrenzt.`,
    questions: [
      {
        id: "x-b1-t3-q1",
        text: "1. Sie sind neu in Deutschland und brauchen Deutsch für Ämter und Arzttermine.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — إعلان C مخصص لألماني الحياة اليومية (Ämter, Arzttermine).",
      },
      {
        id: "x-b1-t3-q2",
        text: "2. Sie möchten mit Ihrer zwölfjährigen Tochter etwas mit Holz bauen.",
        options: ["a) Anzeige A mit Begleitung eines Erwachsenen", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الورشة تسمح لأقل من ١٤ سنة بمرافقة شخص كبير.",
      },
      {
        id: "x-b1-t3-q3",
        text: "3. Sie suchen kostenlos Lesestoff für sich selbst.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — حافلة الكتب فيها استعارة مجانية للكبار بأربعة أسابيع.",
      },
      {
        id: "x-b1-t3-q4",
        text: "4. Sie möchten einen Kurs, den man direkt vor Ort bezahlen kann.",
        options: [
          "a) Anzeige A, weil dort alles kostenlos ist",
          "b) Anzeige C, weil man dort 8 Euro pro Abend im Kurs bezahlt",
          "c) Keine der Anzeigen",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — إعلان C يُدفع فيه ٨ يورو كل ليلة في الدورة نفسها.",
      },
      {
        id: "x-b1-t3-q5",
        text: "5. Sie arbeiten bis 17 Uhr und können nur abends lernen.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — دورة C تبدأ ٦:٣٠ مساءً، وهي الوحيدة بعد العمل.",
      },
      {
        id: "x-b1-t3-q6",
        text: "6. Sie möchten freitags nach der Schule mit Metall arbeiten.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الورشة المفتوحة الجمعة من ٤ لـ٧ وفيها معدن.",
      },
      {
        id: "x-b1-t3-q7",
        text: "7. Sie haben kein Geld und suchen trotzdem etwas zum Lesen.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — حافلة الكتب استعارته مجانية بأربع أسابيع.",
      },
    ],
  },
  {
    id: "x-b1-teil5-wohnung",
    level: "B1",
    part: 5,
    title: "تعليمات: ورقة من شركة إسكان عن إصلاح المبنى",
    instruction_ar:
      "اقرأ التعليمات التالية ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال:",
    passage: `Information der Wohnungsverwaltung Sonnental: Bauarbeiten im Haus

Sehr geehrte Mieterinnen und Mieter,

von Montag, 9. März, bis Freitag, 27. März, werden im ganzen Haus die Wasserleitungen erneuert. In dieser Zeit bleibt das Wasser in der Regel von 8 bis 16 Uhr abgestellt. An den Wochenenden wird nicht gearbeitet, und das Wasser ist dann den ganzen Tag verfügbar.

Bitte halten Sie an diesen Tagen den Aufzug frei: Die Handwerker transportieren Material in den oberen Stockwerken. Der Keller kann in den drei Wochen nur am frühen Morgen vor 8 Uhr betreten werden.

Die Arbeit in den Wohnungen dauert jeweils etwa zwei Stunden. Wir kommen nur nach vorheriger Anmeldung, und Sie müssen dabei sein. Für Alleinerziehende und ältere Menschen bieten wir einen Termin am Nachmittag an; bitte melden Sie sich bis 1. März im Büro.

Die Miete bleibt unverändert. Für entstandene Schäden an Möbeln kommen wir auf, wenn Sie uns innerhalb von drei Tagen informieren.`,
    questions: [
      {
        id: "x-b1-t5-q1",
        text: "1. Wann ist das Wasser an Werktagen meistens abgestellt?",
        options: ["a) von 8 bis 16 Uhr", "b) von 16 bis 20 Uhr", "c) den ganzen Tag"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — المياه مقطوعة من ٨ صباحًا لـ ٤ العصر أيام الأسبوع.",
      },
      {
        id: "x-b1-t5-q2",
        text: "2. Was sollen die Mieter während der Bauarbeiten tun?",
        options: [
          "a) den Aufzug frei halten",
          "b) den Keller jeden Tag putzen",
          "c) die Wohnung verlassen",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — مطلوب منهم ترك المصعد فارغًا للعمال.",
      },
      {
        id: "x-b1-t5-q3",
        text: "3. Wann darf man in den Keller?",
        options: ["a) jederzeit", "b) nur morgens vor 8 Uhr", "c) nur am Wochenende"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — القبو متاح فقط صباحًا قبل ٨.",
      },
      {
        id: "x-b1-t5-q4",
        text: "4. Wer bekommt einen Termin am Nachmittag?",
        options: [
          "a) alle Mieter",
          "b) Alleinerziehende und ältere Menschen, wenn sie sich bis 1. März melden",
          "c) nur Familien mit Kindern",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — لازم يبلّغوا المكتب قبل ١ مارس.",
      },
    ],
  },

  {
    id: "x-b1-teil2-fahrrad",
    level: "B1",
    part: 2,
    title: "مقال عن الدراجة بدل العربية في بلدة صغيرة",
    instruction_ar:
      "اقرأ المقال ثم اختر الإجابة الصحيحة لكل سؤال. النص تدريب مكتوب على نمط الامتحان، لا نص جوته الرسمي.",
    passage: `Fahrrad statt Auto: Wie eine Kleinstadt sich verändert hat

Vor drei Jahren gab es in Bad Riedenburg fast keine Radwege. Wer zur Arbeit wollte, nahm das Auto — auch für zwei Kilometer. Das hat sich geändert. Die Stadt hat 2019 beschlossen, zwei Straßen im Zentrum für Autos zu sperren und dafür breite Radwege zu bauen. Am Anfang waren viele Geschäftsleute dagegen. Sie hatten Angst, dass keine Kunden mehr kommen.

Heute sieht die Bilanz anders aus. Die Stadt hat letztes Jahr 400 Fahrräder an Schulen und Betriebe verteilt, und die Zahl der Autos im Zentrum ist um ein Drittel gesunken. Die Bäckerei am Marktplatz sagt, sie verkaufe jetzt mehr Brötchen als vorher, weil mehr Menschen zu Fuß unterwegs sind und spontan hereinkommen.

Nicht alles ist perfekt. Wer außerhalb der Stadt wohnt, braucht weiterhin ein Auto, denn der Bus fährt nur zweimal am Tag. Und im Winter benutzen nur wenige das Rad, weil die Wege nicht immer geräumt werden. Der Bürgermeister will deshalb nächstes Jahr einen kleinen Elektrobus bestellen, der morgens und abends zwischen den Dörfern und dem Zentrum fährt.`,
    questions: [
      {
        id: "x-b1-t2-q1",
        text: "1. Warum waren manche Geschäftsleute am Anfang gegen die Pläne?",
        options: [
          "a) Sie fanden die Radwege zu teuer.",
          "b) Sie befürchteten weniger Kunden.",
          "c) Sie wollten mehr Parkplätze bauen.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — النص يقول إنهم كانوا يخافون من ألا يأتي زبائن.",
      },
      {
        id: "x-b1-t2-q2",
        text: "2. Was passiert heute in der Bäckerei am Marktplatz?",
        options: [
          "a) Sie verkauft mehr als früher.",
          "b) Sie hat weniger Kunden.",
          "c) Sie ist umgezogen.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — تبيع خبزًا أكثر من قبل لأن الناس يسيرون على أقدامهم.",
      },
      {
        id: "x-b1-t2-q3",
        text: "3. Warum brauchen manche Bewohner weiter ein Auto?",
        options: [
          "a) weil es keinen Bus gibt",
          "b) weil der Bus nur zweimal täglich fährt",
          "c) weil die Radwege zu kurz sind",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الساكنون خارج المدينة يحتاجون سيارة لأن الحافلة مرتين في اليوم فقط.",
      },
      {
        id: "x-b1-t2-q4",
        text: "4. Was will der Bürgermeister nächstes Jahr machen?",
        options: [
          "a) alle Straßen sperren",
          "b) einen kleinen Elektrobus kaufen",
          "c) die Radwege im Winter schließen",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — يريد شراء حافلة كهربائية صغيرة بين القرى والمركز.",
      },
      {
        id: "x-b1-t2-q5",
        text: "5. Was hat die Stadt 2019 beschlossen?",
        options: ["a) zwei Straßen im Zentrum für Autos zu sperren und Radwege zu bauen", "b) mehr Parkplätze im Zentrum zu bauen", "c) den Bus nur noch am Wochenende fahren zu lassen"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — القرار كان قفل شارعين في المركز للعربيات وبناء مسارات دراجات واسعة.",
      },
      {
        id: "x-b1-t2-q6",
        text: "6. Warum fahren im Winter nur wenige mit dem Rad?",
        options: ["a) weil die Wege nicht immer geräumt werden", "b) weil die Räder im Winter verboten sind", "c) weil es keine Beleuchtung gibt"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — النص يقول إن المسارات لا تُنظَّف دائمًا من الثلج في الشتاء.",
      },
    ],
  },
  {
    id: "x-b1-teil4-homeoffice",
    level: "B1",
    part: 4,
    title: "سبع آراء عن العمل من البيت (Ja/Nein)",
    instruction_ar:
      "اقرأ آراء الأشخاص السبعة (a–g) ثم أجب عن كل سؤال بـJa أو Nein: هل الكلام في السؤال مطابق لرأي الشخص؟ النص تدريب على نمط الامتحان.",
    passage: `Sieben Meinungen: Arbeiten von zu Hause

a) Anna (28, Grafikerin): Ich arbeite seit zwei Jahren von zu Hause und möchte es nicht mehr anders. Ich spare jeden Tag eine Stunde Fahrt und kann mittags mit meinem Sohn essen. Das Problem ist nur: Ich arbeite oft bis acht Uhr abends, weil ich kein klares Ende habe.

b) Karim (35, Vertrieb): Bei mir funktioniert Homeoffice nicht. Ich brauche die Gespräche im Büro, sonst verliere ich Ideen. Außerdem habe ich zu Hause keinen ruhigen Platz — meine Wohnung ist klein und laut.

c) Sofia (41, Buchhalterin): Ich mag den Wechsel. Drei Tage im Büro, zwei zu Hause. Wichtig ist, dass der Chef klare Regeln macht.

d) Jonas (24, Werkstudent): Ich arbeite lieber im Büro, weil ich dort Leute kennenlerne. Zu Hause bin ich zu oft abgelenkt — der Kühlschrank, das Handy, das Sofa.

e) Mehmet (38, Logistiker): Ich fahre täglich fünfzig Minuten zur Arbeit. Zwei Tage Homeoffice würden mir reichen. Die ganze Woche allein zu Hause wäre nichts für mich — ich würde mich einsam fühlen.

f) Lena (33, Projektmanagerin): Seit ich zwei Tage zu Hause arbeite, habe ich mehr Zeit für meine Kinder. Nur die Kolleginnen und Kollegen fehlen mir manchmal.

g) Tom (29, Lehrer): Homeoffice ist nichts für mich. Ich brauche den Weg zur Arbeit, um nachmittags wirklich abschalten zu können.`,
    questions: [
      {
        id: "x-b1-t4-q1",
        text: "1. Anna arbeitet zu Hause länger als geplant.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — تعمل حتى الثامنة مساءً لأنه لا يوجد حد لنهاية اليوم.",
      },
      {
        id: "x-b1-t4-q2",
        text: "2. Karim findet, dass er zu Hause besser arbeiten kann.",
        options: ["Ja", "Nein"],
        correctIndex: 1,
        explanation_ar: "Nein — يقول إن العمل من المنزل لا ينفعه، ويحتاج الكلام في المكتب.",
      },
      {
        id: "x-b1-t4-q3",
        text: "3. Sofia möchte klare Regeln vom Chef.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — تقول إن المهم أن يضع المدير قواعد واضحة للعمل من المنزل.",
      },
      {
        id: "x-b1-t4-q4",
        text: "4. Jonas arbeitet lieber im Büro.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — يفضل المكتب ليتعرف على الناس، وفي المنزل يتشتت.",
      },
      {
        id: "x-b1-t4-q5",
        text: "5. Mehmet möchte die ganze Woche zu Hause arbeiten.",
        options: ["Ja", "Nein"],
        correctIndex: 1,
        explanation_ar: "Nein — يريد يومين فقط من المنزل، ويقول إنه لو بقي طوال الأسبوع سيشعر بالوحدة.",
      },
      {
        id: "x-b1-t4-q6",
        text: "6. Lena vermisst den Kontakt zu den Kollegen.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — تقول إن لديها وقتًا أكثر لأولادها، لكنها تفتقد الزملاء.",
      },
      {
        id: "x-b1-t4-q7",
        text: "7. Tom kann zu Hause gut abschalten.",
        options: ["Ja", "Nein"],
        correctIndex: 1,
        explanation_ar: "Nein — يقول إنه يحتاج طريق العمل ليتمكن من الانفصال بعد يوم العمل.",
      },
    ],
  },
  {
    id: "x-b2-teil2-ehrenamt",
    level: "B2",
    part: 2,
    title:
      "ستة أصوات: التطوع والشغل (مطابقة)",
    instruction_ar:
      "اقرأ النصوص الستة (a–f) وحدد لكل جملة (10–15) النص الذي يناسبها. كل نص يُختار مرة واحدة.",
    passage: `Sechs Stimmen: Ehrenamt und Arbeitgeber

a) Frau Seidel, Personalleiterin: Wir geben jedem Mitarbeiter zwei bezahlte Tage im Jahr für ein soziales Projekt. Das hilft dem Image, keine Frage. Aber es darf nicht zum Urlaub werden: Wer teilnimmt, entscheidet selbst, und die zwei Tage kommen zusätzlich — sie werden nicht vom Erholungsurlaub abgezogen.

b) Jonas, Mitarbeiter: Ich habe meine zwei Tage in einem Sportverein verbracht und mit Kindern Fußball trainiert. Es hat Spaß gemacht, und ich würde es wieder machen. Ehrlich gesagt musste ich die Arbeit danach an zwei Abenden nachholen — niemand hat meine Aufgaben übernommen.

c) Ayla, Betriebsrätin: Ich bin skeptisch. Wenn der Chef fragt, ob man mitmacht, ist das kein freiwilliges Engagement mehr. In einem Team haben alle mitgemacht, weil sie Angst hatten, sonst schlechter bewertet zu werden. Freiwillig heißt freiwillig.

d) Herr Peters, kleine Firma: Wir sind zwölf Leute. Wenn zwei fehlen, steht die Werkstatt. Ich würde das gern unterstützen, aber ich kann niemanden bezahlt freistellen — jede Stunde fehlt am Ende beim Kunden.

e) Mira, Auszubildende: Ich habe bei einem Projekt mitgeholfen, das Ferienprogramm für Grundschulkinder organisiert. Dabei habe ich gelernt, Gruppen anzuleiten und vor Leuten zu sprechen — das brauche ich jetzt in jeder Präsentation.

f) Tarek, Teamleiter: Unser Team hat einen Tag in der Tafel ausgeholfen. Seitdem reden die Kolleginnen und Kollegen anders miteinander; zwei, die vorher nie miteinander zu tun hatten, arbeiten jetzt zusammen. Für mich war das der eigentliche Gewinn.`,
    questions: [
      {
        id: "x-b2-t2-q1",
        text: "10. Diese Person sagt, dass das Engagement dem Team geholfen hat.",
        options: ["a) Frau Seidel", "b) Jonas", "c) Ayla", "d) Herr Peters", "e) Mira", "f) Tarek"],
        correctIndex: 5,
        explanation_ar: "الإجابة (f) — طارق يقول إن الفريق أصبح يتكلم مع بعضه بشكل مختلف بعد اليوم في بنك الطعام.",
      },
      {
        id: "x-b2-t2-q2",
        text: "11. Diese Person findet, dass die Freistellung nicht auf Kosten des Urlaubs gehen darf.",
        options: ["a) Frau Seidel", "b) Jonas", "c) Ayla", "d) Herr Peters", "e) Mira", "f) Tarek"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — مديرة الموارد البشرية تقول إن اليومين إضافيان ولا يُخصمان من الإجازة.",
      },
      {
        id: "x-b2-t2-q3",
        text: "12. Diese Person sagt, dass die eigene Arbeit danach liegen bleibt.",
        options: ["a) Frau Seidel", "b) Jonas", "c) Ayla", "d) Herr Peters", "e) Mira", "f) Tarek"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تأخر يوناس في العمل يومين ليلًا لأن لا أحد تولى مهامه.",
      },
      {
        id: "x-b2-t2-q4",
        text: "13. Diese Person hält Engagement unter Druck für problematisch.",
        options: ["a) Frau Seidel", "b) Jonas", "c) Ayla", "d) Herr Peters", "e) Mira", "f) Tarek"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — عايدة تقول إنه لو سأل المدير فهو ليس تطوعًا، وأناس شاركوا خوفًا من التقييم.",
      },
      {
        id: "x-b2-t2-q5",
        text: "14. Diese Person sagt, dass ihr Betrieb sich das nicht leisten kann.",
        options: ["a) Frau Seidel", "b) Jonas", "c) Ayla", "d) Herr Peters", "e) Mira", "f) Tarek"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — السيد يترز عنده 12 شخصًا، وليس قادرًا على ترك أحد بمرتب.",
      },
      {
        id: "x-b2-t2-q6",
        text: "15. Diese Person hat dabei Fähigkeiten gelernt, die auch im Beruf helfen.",
        options: ["a) Frau Seidel", "b) Jonas", "c) Ayla", "d) Herr Peters", "e) Mira", "f) Tarek"],
        correctIndex: 4,
        explanation_ar: "الإجابة (e) — تعلمت ميرا قيادة المجموعات والتحدث أمام الناس، وهي تحتاج ذلك في العروض.",
      },
    ],
  },
  {
    id: "x-b2-teil4-vier-tage",
    level: "B2",
    part: 4,
    title:
      "ثمانية آراء عن أسبوع العمل أربعة أيام (مطابقة)",
    instruction_ar:
      "اقرأ الآراء الثمانية (a–h) وحدد لكل جملة (22–27) الرأي الذي يناسبها. رأيان لن تستخدموهما.",
    passage: `Acht Meinungen: Die Vier-Tage-Woche

a) Miriam, Projektleiterin: Wir haben die Vier-Tage-Woche vor einem Jahr getestet. Die Produktivität ist gleich geblieben, weil wir weniger und kürzere Besprechungen machen. Zwei Kollegen sind allerdings ausgestiegen, weil sie an ihrem freien Tag ständig erreichbar sein mussten.

b) Tarek, Logistiker: In meinem Bereich ist das nicht machbar. Unsere Kunden brauchen Lieferungen an fünf Tagen. Wer vier Tage arbeitet, muss die Stunden auf die übrigen Tage verteilen — und dann sind die Schichten so lang, dass die Fehler zunehmen.

c) Lea, Softwareentwicklerin: Ich arbeite seit zwei Jahren vier Tage und möchte nicht zurück. Der freie Tag ist kein zusätzlicher Urlaub: Ich nutze ihn für Arzttermine und Behördengänge, die sonst Arbeitszeit kosten.

d) Bernd, Inhaber eines Cafés: Bei uns geht es nicht um Produktivität, sondern um Öffnungszeiten. Ein Café muss samstags offen sein. Wir haben es mit mehr Personal versucht, aber gute Leute zu finden ist schwer.

e) Erika, Krankenschwester: Im Schichtdienst heißt ein freier Tag automatisch längere Schichten. Zehn Stunden am Bett eines Patienten sind nicht dasselbe wie acht; nach der zwölften Stunde macht man Fehler, die man nicht machen darf.

f) Sam, Grafikdesigner: Ich arbeite vier Tage angestellt und nehme am freien Tag kleine Aufträge an. Ohne dieses Geld könnte ich die Miete in dieser Stadt nicht zahlen. Von Erholung ist bei mir also nicht die Rede.

g) Ivana, Bürokauffrau: Bei uns wurde es ein Jahr lang getestet, dann wieder abgeschafft. Die Kunden haben sich beschwert, weil freitags niemand erreichbar war. Die Idee ist gut, aber sie passt nicht zu jedem Betrieb.

h) Luis, Lagerarbeiter: Ich wäre sofort dafür, aber unser Lager muss fünf Tage abgedeckt sein. Die Überstunden sind jetzt schon hoch; mit vier Tagen pro Person würde es nur mehr Springer geben, die niemand bezahlen will.`,
    questions: [
      {
        id: "x-b2-t4-q1",
        text: "22. Diese Person sagt, dass die Leistung trotz kürzerer Arbeitszeit gleich blieb.",
        options: ["a) Miriam", "b) Tarek", "c) Lea", "d) Bernd", "e) Erika", "f) Sam", "g) Ivana", "h) Luis"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — ميريام: ظلت الإنتاجية كما هي لأن الاجتماعات قلّت.",
      },
      {
        id: "x-b2-t4-q2",
        text: "23. Diese Person berichtet, dass längere Schichten zu mehr Fehlern führen.",
        options: ["a) Miriam", "b) Tarek", "c) Lea", "d) Bernd", "e) Erika", "f) Sam", "g) Ivana", "h) Luis"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — طارق: الورديات الطويلة تزيد الأخطاء (إيريكا تقول المعنى نفسه أيضًا في الوردية، لكن الأنسب هنا عمل اللوجستيك).",
      },
      {
        id: "x-b2-t4-q3",
        text: "24. Diese Person nutzt den freien Tag für private Termine.",
        options: ["a) Miriam", "b) Tarek", "c) Lea", "d) Bernd", "e) Erika", "f) Sam", "g) Ivana", "h) Luis"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — ليا تستخدم اليوم الفارغ في مواعيد الطبيب والمصالح.",
      },
      {
        id: "x-b2-t4-q4",
        text: "25. Diese Person nennt Personalprobleme als Grund gegen das Modell.",
        options: ["a) Miriam", "b) Tarek", "c) Lea", "d) Bernd", "e) Erika", "f) Sam", "g) Ivana", "h) Luis"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — بيرند: من الصعب أن يجد أشخاصًا يعملون جيدًا.",
      },
      {
        id: "x-b2-t4-q5",
        text: "26. Diese Person sagt, dass die Erreichbarkeit am freien Tag ein Problem war.",
        options: ["a) Miriam", "b) Tarek", "c) Lea", "d) Bernd", "e) Erika", "f) Sam", "g) Ivana", "h) Luis"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — ميريام: زميلان ذهبا لأنهما كانا يجب أن يبقيا متاحين في يوم الراحة.",
      },
      {
        id: "x-b2-t4-q6",
        text: "27. Diese Person arbeitet im Schichtdienst und hält das Modell dort für gefährlich.",
        options: ["a) Miriam", "b) Tarek", "c) Lea", "d) Bernd", "e) Erika", "f) Sam", "g) Ivana", "h) Luis"],
        correctIndex: 4,
        explanation_ar: "الإجابة (e) — إيريكا ممرضة في الورديات وتقول إن الوردية الطويلة تزيد الأخطاء.",
      },
    ],
  },
];
