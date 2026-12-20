// A second extra set of listening texts: five B1 and five B2, written for
// PrüfFit on the exam's own pattern. Every text has its own recording in
// public/audio/hoeren; nothing here repeats a text from the banks above.
import type { HoerenText } from "./hoeren-data";

export const TEXTS_EXTRA_2: HoerenText[] = [
  {
    id: "x3-b1-1",
    level: "B1",
    part: 1,
    title: "Ansage in der Fahrradwerkstatt",
    audioSrc: "/audio/hoeren/x3-b1-1.mp3",
    transcript_de:
      "Guten Tag, hier ist die Fahrradwerkstatt Radwerk. Ihr Fahrrad ist fertig: Wir haben die Bremsen erneuert und das Hinterrad ausgetauscht. Der Preis liegt bei 89 Euro. Sie können das Rad heute noch bis 18 Uhr abholen, am Samstag ist das Geschäft geschlossen. Bringen Sie bitte den Abholschein mit, sonst können wir das Rad nicht herausgeben.",
    items: [
      {
        id: "x3-b1-1-a",
        question: "An dem Fahrrad wurde das Hinterrad ausgetauscht.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — الورشة قالت إنها غيّرت العجلة الخلفية (das Hinterrad ausgetauscht).",
      },
      {
        id: "x3-b1-1-b",
        question: "Bis wann kann man das Fahrrad heute abholen?",
        options: ["a) bis 16 Uhr", "b) bis 18 Uhr", "c) bis 20 Uhr"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الاستلام لحد الساعة ٦، والسبت المقفول.",
      },
    ],
  },
  {
    id: "x3-b1-2",
    level: "B1",
    part: 1,
    title: "Telefonat mit der Apotheke",
    audioSrc: "/audio/hoeren/x3-b1-2.mp3",
    transcript_de:
      "Kundin: Guten Tag, ich wollte mein Medikament abholen. Mitarbeiterin: Ich schaue kurz nach. Das Medikament ist leider nicht vorrätig, wir haben es aber heute Morgen bestellt. Es kommt morgen mit der Lieferung, und Sie können es ab zehn Uhr abholen. Bringen Sie bitte das Rezept mit. Wenn Sie es lieber nach Hause geliefert haben möchten, kostet das fünf Euro.",
    items: [
      {
        id: "x3-b1-2-a",
        question: "Das Medikament kann man heute abholen.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — الدوا مش موجود، هييجي بكره مع التوريد.",
      },
      {
        id: "x3-b1-2-b",
        question: "Ab wann ist das Medikament morgen abholbereit?",
        options: ["a) ab 8 Uhr", "b) ab 10 Uhr", "c) ab 12 Uhr"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الصيدلية قالت: ab zehn Uhr.",
      },
    ],
  },
  {
    id: "x3-b1-3",
    level: "B1",
    part: 1,
    title: "Durchsage in der Stadtbibliothek",
    audioSrc: "/audio/hoeren/x3-b1-3.mp3",
    transcript_de:
      "Liebe Besucherinnen und Besucher, die Stadtbibliothek schließt heute schon um 17 Uhr, weil wir im Saal eine Veranstaltung vorbereiten. Bücher können Sie weiterhin am Automaten im Eingangsbereich zurückgeben. Ab nächster Woche öffnen wir dienstags bereits um 9 Uhr. Die Lesenacht am Freitag findet wie geplant statt, Karten gibt es an der Information.",
    items: [
      {
        id: "x3-b1-3-a",
        question: "Die Bibliothek schließt heute früher als sonst.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — هتقفل ٥ بدل الموعد المعتاد، بسبب فعالية في القاعة.",
      },
      {
        id: "x3-b1-3-b",
        question: "Was ändert sich ab nächster Woche?",
        options: [
          "a) Dienstags öffnet die Bibliothek um 9 Uhr.",
          "b) Die Bibliothek schließt freitags ganz.",
          "c) Der Automat wird abgebaut.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — من الأسبوع الجاي الثلاثاء بتفتح ٩ الصبح.",
      },
    ],
  },
  {
    id: "x3-b1-4",
    level: "B1",
    part: 1,
    title: "Nachricht auf dem Anrufbeantworter (Sportverein)",
    audioSrc: "/audio/hoeren/x3-b1-4.mp3",
    transcript_de:
      "Hallo, hier ist Sandra vom Sportverein. Der Yogakurs am Mittwoch findet diese Woche nicht in der Turnhalle statt, sondern im Raum 2 im ersten Stock, weil die Halle für ein Turnier gebraucht wird. Die Uhrzeit bleibt gleich: 19 Uhr. Bitte bringen Sie eine eigene Matte mit, wir haben nur noch wenige. Wenn Sie nicht kommen können, sagen Sie mir bitte bis Dienstag Bescheid.",
    items: [
      {
        id: "x3-b1-4-a",
        question: "Der Kurs findet diese Woche in der Turnhalle statt.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — القاعة محجوزة لبطولة، فالكورس في أوضة ٢ الدور الأول.",
      },
      {
        id: "x3-b1-4-b",
        question: "Was soll man zum Kurs mitbringen?",
        options: ["a) etwas zu trinken", "b) eine eigene Matte", "c) neue Sportschuhe"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — طلبت تجيب معاك مطرح (Matte) خاصة.",
      },
    ],
  },
  {
    id: "x3-b1-5",
    level: "B1",
    part: 3,
    title: "Gespräch: Anmeldung im Sportverein",
    audioSrc: "/audio/hoeren/x3-b1-5.mp3",
    transcript_de:
      "Frau Aydin: Guten Tag, ich möchte mich gern im Verein anmelden. Herr Böhm: Gerne. Der Beitrag beträgt 22 Euro im Monat, für Studierende 14 Euro. Das Training ist montags und donnerstags von 18 bis 20 Uhr in der Halle am Park. Frau Aydin: Ich studiere noch, dann gilt für mich also der Beitrag für Studierende? Herr Böhm: Genau, Sie brauchen dafür nur Ihre Immatrikulationsbescheinigung. Frau Aydin: Gibt es auch Kurse am Wochenende? Herr Böhm: Samstags gibt es einen Kurs, der kostet fünf Euro pro Termin. Frau Aydin: Dann melde ich mich erst einmal für montags und donnerstags an.",
    items: [
      {
        id: "x3-b1-5-a",
        question: "Frau Aydin muss 22 Euro im Monat bezahlen.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — هي طالبة، فبتدفع ١٤ يورو مش ٢٢.",
      },
      {
        id: "x3-b1-5-b",
        question: "Was kostet der Kurs am Samstag?",
        options: ["a) nichts", "b) fünf Euro pro Termin", "c) 14 Euro im Monat"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — كورس السبت بـ٥ يورو للحصة، وده زيادة عن الاشتراك.",
      },
    ],
  },
  {
    id: "x3-b2-1",
    level: "B2",
    part: 1,
    title: "Ansage am Bahnhof (Bauarbeiten)",
    audioSrc: "/audio/hoeren/x3-b2-1.mp3",
    transcript_de:
      "Sehr geehrte Fahrgäste, wegen Bauarbeiten zwischen Köln und Bonn fahren die Züge der Linie RE 5 heute nur bis Brühl. Von dort fahren Ersatzbusse weiter, die Fahrzeit verlängert sich dadurch um etwa 25 Minuten. Ihre Fahrkarten behalten ihre Gültigkeit. Reisenden mit Anschlussflügen empfehlen wir, ab Brühl die S-Bahn zu nehmen, weil die Ersatzbusse den Flughafen nicht anfahren.",
    items: [
      {
        id: "x3-b2-1-a",
        question: "Die Züge fahren heute nur bis Brühl.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — بسبب الورش، الـRE 5 بيقف في Brühl.",
      },
      {
        id: "x3-b2-1-b",
        question: "Was wird Reisenden mit Anschlussflug empfohlen?",
        options: ["a) ein Taxi zu nehmen", "b) die S-Bahn zu nehmen", "c) den Ersatzbus zu nehmen"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الأتوبيسات البديلة مش بتروح المطار، فالأنسب الـS-Bahn.",
      },
    ],
  },
  {
    id: "x3-b2-2",
    level: "B2",
    part: 1,
    title: "Nachricht vom Familienbüro (Kita-Platz)",
    audioSrc: "/audio/hoeren/x3-b2-2.mp3",
    transcript_de:
      "Guten Tag, hier ist das Familienbüro der Stadt. Ihr Antrag auf einen Kita-Platz ist bei uns eingegangen. Leider können wir Ihnen für August keinen Platz anbieten, aber ab Oktober haben wir einen Platz in der Kita Sonnenweg, vormittags von 7.30 bis 13 Uhr. Bitte bestätigen Sie den Platz bis zum 15. Juli schriftlich. Wenn Sie den Platz nicht annehmen, verfällt Ihr Anspruch für sechs Monate. Bei Fragen erreichen Sie mich dienstags und donnerstags von 9 bis 12 Uhr.",
    items: [
      {
        id: "x3-b2-2-a",
        question: "Der Platz beginnt im August.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — من أغسطس مفيش مكان؛ المكان المتاح بيبدأ أكتوبر.",
      },
      {
        id: "x3-b2-2-b",
        question: "Was passiert, wenn man den Platz nicht bestätigt?",
        options: [
          "a) Der Platz bleibt reserviert.",
          "b) Der Anspruch verfällt für sechs Monate.",
          "c) Man kommt automatisch auf eine Warteliste.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — لو مردّيتش، حقك في المكان بيضيع ٦ شهور.",
      },
    ],
  },
  {
    id: "x3-b2-3",
    level: "B2",
    part: 4,
    title: "Vortrag: Schichtarbeit und Schlaf",
    audioSrc: "/audio/hoeren/x3-b2-3.mp3",
    transcript_de:
      "Meine Damen und Herren, in meinem Vortrag geht es heute um Schichtarbeit und Schlaf. Wer dauerhaft nachts arbeitet, lebt gegen die innere Uhr. Der Körper stellt sich nur langsam um: Untersuchungen zeigen, dass es Wochen dauert, bis sich der Schlafrhythmus an eine neue Schicht gewöhnt hat. Besonders problematisch sind Wechsel, die schnell hintereinander kommen, also zwei Frühschichten, dann zwei Spätschichten, dann zwei Nächte. Besser sind längere Blöcke, etwa zwei Wochen dieselbe Schicht. Wichtig ist außerdem das Licht: Helles Licht am Arbeitsplatz hält wach, und auf dem Heimweg sollte man eine Sonnenbrille tragen, damit der Körper nicht glaubt, es sei Tag. Und noch ein Punkt: Nach der Nachtschicht sollte man nicht sofort ins Bett gehen, sondern erst etwas frühstücken und dann sechs bis sieben Stunden schlafen, möglichst in einem dunklen, kühlen Raum.",
    items: [
      {
        id: "x3-b2-3-a",
        question: "Schnelle Wechsel zwischen den Schichten sind besonders ungünstig.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — المحاضر قال إن التبديل السريع بين الشيفتات أخطر حاجة.",
      },
      {
        id: "x3-b2-3-b",
        question: "Was wird für den Heimweg nach der Nachtschicht empfohlen?",
        options: ["a) eine Sonnenbrille zu tragen", "b) einen Kaffee zu trinken", "c) einen Spaziergang zu machen"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — نظارة شمس عشان الجسم ميفتكرش إنه نهار.",
      },
    ],
  },
  {
    id: "x3-b2-4",
    level: "B2",
    part: 3,
    title: "Interview: Bibliothek der Dinge",
    audioSrc: "/audio/hoeren/x3-b2-4.mp3",
    transcript_de:
      "Moderator: Frau Kessler, Sie leiten die Bibliothek der Dinge in Freiburg. Was kann man bei Ihnen ausleihen? Frau Kessler: Fast alles, was man nur selten braucht: Bohrmaschinen, ein Zelt, eine Nähmaschine, eine Eismaschine, sogar ein Cello. Wir haben etwa vierhundert Gegenstände. Moderator: Und wer nutzt das Angebot? Frau Kessler: Familien, Studierende und ältere Leute, die keine Werkzeuge mehr kaufen wollen. Am häufigsten wird die Bohrmaschine ausgeliehen, danach kommen Zelte und Fondue-Sets. Moderator: Was kostet die Mitgliedschaft? Frau Kessler: Zwölf Euro im Jahr, danach ist die Ausleihe kostenlos. Manche Gegenstände haben eine kleine Gebühr, damit sie auch zurückkommen. Moderator: Und was ist das größte Problem? Frau Kessler: Dass Leute Dinge kaputt zurückbringen und nichts sagen. Wir reparieren viel selbst, aber manche Sachen fehlen dann wochenlang.",
    items: [
      {
        id: "x3-b2-4-a",
        question: "Was wird am häufigsten ausgeliehen?",
        options: ["a) ein Zelt", "b) eine Bohrmaschine", "c) ein Cello"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الشنيور هو أكتر حاجة بتتستلف، بعده الخيام.",
      },
      {
        id: "x3-b2-4-b",
        question: "Was ist laut Frau Kessler das größte Problem?",
        options: [
          "a) Es kommen zu wenige Mitglieder.",
          "b) Gegenstände kommen beschädigt zurück, und niemand sagt etwas.",
          "c) Die Miete für den Raum ist zu hoch.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الناس بترجّع الحاجات مكسورة من غير ما تقول.",
      },
    ],
  },
  {
    id: "x3-b2-5",
    level: "B2",
    part: 1,
    title: "Durchsage: Prüfungsanmeldung an der Universität",
    audioSrc: "/audio/hoeren/x3-b2-5.mp3",
    transcript_de:
      "Liebe Studierende, die Anmeldung für die Prüfungen im Februar ist ab Montag online möglich. Sie endet am 15. Januar um 23.59 Uhr, danach sind keine Änderungen mehr möglich. Wer sich angemeldet hat und nicht erscheint, muss die Prüfung im nächsten Semester wiederholen. Studierende mit Nachteilsausgleich melden sich bitte bis zum 8. Januar direkt im Prüfungsamt und nicht über das Portal. Die Ergebnisse werden voraussichtlich Ende März im System veröffentlicht.",
    items: [
      {
        id: "x3-b2-5-a",
        question: "Nach dem 15. Januar ist eine Anmeldung noch möglich.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — التسجيل بيقفل ١٥ يناير ٢٣:٥٩، وبعده مفيش أي تعديل.",
      },
      {
        id: "x3-b2-5-b",
        question: "Wo melden sich Studierende mit Nachteilsausgleich an?",
        options: ["a) im Portal", "b) im Prüfungsamt", "c) per E-Mail bei der Dozentin"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — أصحاب التيسيرات بيسجلوا في مكتب الامتحانات مباشرة، مش من البوابة.",
      },
    ],
  },
];
