// A fourth practice set of listening texts: five B1 and five B2, written on the
// exam's own pattern for PrüfFit. Every topic is new; nothing here repeats a
// text from the banks above. Recordings live in public/audio/hoeren.
import type { HoerenText } from "./hoeren-data";

export const TEXTS_EXTRA_3: HoerenText[] = [
  {
    id: "x4-b1-1",
    level: "B1",
    part: 1,
    title: "Ansage in der Zahnarztpraxis",
    audioSrc: "/audio/hoeren/x4-b1-1.mp3",
    audioPending: true,
    transcript_de:
      "Guten Tag, hier ist die Zahnarztpraxis Dr. Weber. Leider müssen wir Ihren Termin am Donnerstag um 15 Uhr verschieben, weil die Ärztin krank ist. Wir können Ihnen am Freitag um 11 Uhr oder am Montag um 16 Uhr einen neuen Termin anbieten. Bitte rufen Sie uns bis morgen Mittag zurück. Wenn Sie starke Schmerzen haben, kommen Sie bitte sofort in die Praxis, dann finden wir eine Lösung.",
    items: [
      {
        id: "x4-b1-1-a",
        question: "Der Termin am Donnerstag findet wie geplant statt.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — العيادة أجّلت الموعد لأن الدكتورة مريضة (verschieben = يأجّل).",
      },
      {
        id: "x4-b1-1-b",
        question: "Bis wann soll man zurückrufen?",
        options: ["a) bis heute Abend", "b) bis morgen Mittag", "c) bis Freitag"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — النص قال: bitte rufen Sie uns bis morgen Mittag zurück.",
      },
    ],
  },
  {
    id: "x4-b1-2",
    level: "B1",
    part: 3,
    title: "Telefonat mit dem Stromanbieter",
    audioSrc: "/audio/hoeren/x4-b1-2.mp3",
    audioPending: true,
    transcript_de:
      "Kundin: Guten Tag, ich habe eine Frage zu meiner letzten Rechnung. Mitarbeiter: Gerne, nennen Sie mir bitte Ihre Kundennummer. Kundin: Die Nummer ist 442109. Mitarbeiter: Danke. Ihr Abschlag steigt ab Januar von 65 auf 78 Euro, weil Sie im letzten Jahr mehr Strom verbraucht haben. Kundin: Kann ich den Abschlag niedriger lassen? Mitarbeiter: Ja, das geht, aber dann kann es am Jahresende eine Nachzahlung geben. Kundin: Und wie wechsle ich den Tarif? Mitarbeiter: Das können Sie jederzeit online machen. Der neue Tarif gilt dann ab dem nächsten Monat.",
    items: [
      {
        id: "x4-b1-2-a",
        question: "Der Abschlag steigt, weil der Verbrauch höher war.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — الموظف قال إن الاستهلاك زاد (mehr Strom verbraucht).",
      },
      {
        id: "x4-b1-2-b",
        question: "Ab wann gilt ein neuer Tarif?",
        options: ["a) sofort", "b) ab dem nächsten Monat", "c) ab Januar"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — «Der neue Tarif gilt ab dem nächsten Monat».",
      },
    ],
  },
  {
    id: "x4-b1-3",
    level: "B1",
    part: 1,
    title: "Durchsage im Baumarkt",
    audioSrc: "/audio/hoeren/x4-b1-3.mp3",
    audioPending: true,
    transcript_de:
      "Liebe Kundinnen und Kunden, wegen einer Inventur schließen wir heute schon um 18 Uhr. Die Kasse am Haupteingang ist ab 17:30 Uhr geschlossen, bitte benutzen Sie die Kassen im Gartenbereich. Online bestellte Waren können Sie noch bis Samstag abholen, danach gehen sie zurück ins Lager. Der Lieferservice ist heute ausgebucht, neue Termine vergeben wir ab Montag.",
    items: [
      {
        id: "x4-b1-3-a",
        question: "Der Markt schließt heute früher als sonst.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — «schließen wir heute schon um 18 Uhr» بسبب الجرد (Inventur).",
      },
      {
        id: "x4-b1-3-b",
        question: "Bis wann kann man online bestellte Waren abholen?",
        options: ["a) bis heute 18 Uhr", "b) bis Samstag", "c) bis Montag"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — «noch bis Samstag abholen».",
      },
    ],
  },
  {
    id: "x4-b1-4",
    level: "B1",
    part: 1,
    title: "Nachricht von der Hausverwaltung",
    audioSrc: "/audio/hoeren/x4-b1-4.mp3",
    audioPending: true,
    transcript_de:
      "Guten Tag, hier ist die Hausverwaltung Schmitt. Es geht um die Wohnungsbesichtigung am Dienstag: Der Interessent kommt schon um 10 Uhr, nicht um 14 Uhr. Bitte lassen Sie die Wohnung bis dahin aufgeräumt und sorgen Sie dafür, dass jemand zu Hause ist. Wenn Ihnen der neue Termin nicht passt, rufen Sie mich bitte heute noch zurück, dann verschieben wir die Besichtigung. Den Schlüssel müssen Sie nicht abgeben.",
    items: [
      {
        id: "x4-b1-4-a",
        question: "Die Besichtigung findet früher statt als geplant.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — المهتم جاي الساعة 10 بدل 14.",
      },
      {
        id: "x4-b1-4-b",
        question: "Was soll man tun, wenn der Termin nicht passt?",
        options: [
          "a) den Schlüssel abgeben",
          "b) heute noch zurückrufen",
          "c) eine E-Mail an den Interessenten schreiben",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — «rufen Sie mich bitte heute noch zurück».",
      },
    ],
  },
  {
    id: "x4-b1-5",
    level: "B1",
    part: 1,
    title: "Ansage im Kino",
    audioSrc: "/audio/hoeren/x4-b1-5.mp3",
    audioPending: true,
    transcript_de:
      "Liebe Gäste, die Vorstellung von „Der lange Sommer“ beginnt heute nicht um 20 Uhr, sondern um 20:30 Uhr, weil der Film davor länger dauert. Ihre Karten behalten ihre Gültigkeit. Wer nicht so lange warten möchte, bekommt das Geld an der Kasse zurück. Getränke gibt es heute nicht im Foyer, sondern am Kiosk im ersten Stock.",
    items: [
      {
        id: "x4-b1-5-a",
        question: "Der Film beginnt später als geplant.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — العرض اتبدّل من 20:00 لـ20:30.",
      },
      {
        id: "x4-b1-5-b",
        question: "Wo bekommt man heute Getränke?",
        options: ["a) im Foyer", "b) am Kiosk im ersten Stock", "c) an der Kasse"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — «am Kiosk im ersten Stock».",
      },
    ],
  },
  {
    id: "x4-b2-1",
    level: "B2",
    part: 2,
    title: "Radiobeitrag: Reparieren statt wegwerfen",
    audioSrc: "/audio/hoeren/x4-b2-1.mp3",
    audioPending: true,
    transcript_de:
      "Einmal im Monat treffen sich in vielen Städten Menschen in einem Repair-Café. Sie bringen kaputte Geräte mit: Toaster, Lampen, Fahrräder. Ehrenamtliche Helfer schauen, ob sich die Geräte noch reparieren lassen. Bezahlt wird nur das Material, die Arbeit ist kostenlos. „Viele Geräte sind gar nicht richtig kaputt“, sagt Frau Klein, die das Café in Leipzig organisiert. „Oft ist nur ein Kabel defekt oder ein Teil, das man für wenige Euro kaufen kann.“ Die Idee kommt aus den Niederlanden und ist inzwischen auch in Deutschland sehr beliebt. Kritiker halten das aber nicht für die Lösung: Die Hersteller müssten Geräte produzieren, die länger halten und sich leichter reparieren lassen. Sonst bleibe das Repair-Café nur ein Tropfen auf den heißen Stein.",
    items: [
      {
        id: "x4-b2-1-a",
        question: "Für die Reparatur im Repair-Café bezahlt man nur das Material.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — «Bezahlt wird nur das Material, die Arbeit ist kostenlos».",
      },
      {
        id: "x4-b2-1-b",
        question: "Was kritisieren Kritiker am Repair-Café?",
        options: [
          "a) Es ist zu teuer für die Besucher.",
          "b) Es reicht nicht, solange die Geräte nicht langlebiger gebaut werden.",
          "c) Es gibt zu wenige ehrenamtliche Helfer.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الناقد بيقول إن الحل الحقيقي إن المصانع تبني أجهزة تعيش أطول.",
      },
    ],
  },
  {
    id: "x4-b2-2",
    level: "B2",
    part: 4,
    title: "Interview: Wohnungssuche in der Großstadt",
    audioSrc: "/audio/hoeren/x4-b2-2.mp3",
    audioPending: true,
    transcript_de:
      "Moderator: Frau Aydin, Sie suchen seit einem halben Jahr eine Wohnung in München. Warum ist das so schwierig? Frau Aydin: Auf eine Anzeige kommen manchmal über hundert Anfragen. Wer zuerst schreibt, bekommt oft nicht einmal eine Antwort. Ich habe angefangen, ein kurzes Profil über mich mitzuschicken: Beruf, wie viele Personen einziehen, ob ich Haustiere habe. Seitdem bekomme ich mehr Termine. Moderator: Was raten Sie anderen? Frau Aydin: Nicht nur online suchen. Meine jetzige Wohnung habe ich über eine Nachbarin gefunden, die jemanden kannte. Und man sollte flexibel sein: Wer keinen Keller und keinen Balkon unbedingt braucht, hat mehr Chancen. Moderator: Und was kostet die Wohnung? Frau Aydin: 950 Euro warm für zwei Zimmer. Für München ist das fast günstig.",
    items: [
      {
        id: "x4-b2-2-a",
        question: "Frau Aydin bekommt seit ihrem kurzen Profil mehr Besichtigungstermine.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — «Seitdem bekomme ich mehr Termine».",
      },
      {
        id: "x4-b2-2-b",
        question: "Wie hat sie ihre jetzige Wohnung gefunden?",
        options: [
          "a) über eine Anzeige im Internet",
          "b) über eine Nachbarin, die jemanden kannte",
          "c) über eine große Wohnungsgesellschaft",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — لقيتها عن طريق جارة كانت تعرف حد.",
      },
    ],
  },
  {
    id: "x4-b2-3",
    level: "B2",
    part: 2,
    title: "Vortrag: Sprachenlernen im Alltag",
    audioSrc: "/audio/hoeren/x4-b2-3.mp3",
    audioPending: true,
    transcript_de:
      "Sprecherin: Viele Erwachsene sagen: Ich habe keine Zeit, eine Sprache zu lernen. Dabei muss man nicht jeden Tag eine Stunde am Schreibtisch sitzen. Kleine Gewohnheiten helfen mehr als ein großer Plan. Hören Sie zum Beispiel beim Kochen einen Podcast in der neuen Sprache, auch wenn Sie nicht alles verstehen. Schreiben Sie jeden Abend drei Sätze über Ihren Tag. Sprechen Sie mit sich selbst, während Sie putzen. Wichtig ist die Regelmäßigkeit, nicht die Länge. Wer täglich zehn Minuten übt, kommt nach einem Jahr weiter als jemand, der einmal pro Woche zwei Stunden lernt. Und noch etwas: Fehler sind kein Problem. Wer beim Sprechen immer auf das richtige Grammatikwort wartet, spricht am Ende gar nicht.",
    items: [
      {
        id: "x4-b2-3-a",
        question: "Laut dem Vortrag ist Regelmäßigkeit wichtiger als lange Lerneinheiten.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — «Wichtig ist die Regelmäßigkeit, nicht die Länge».",
      },
      {
        id: "x4-b2-3-b",
        question: "Was sagt die Sprecherin über Fehler?",
        options: [
          "a) Man sollte erst sprechen, wenn die Grammatik perfekt ist.",
          "b) Fehler sind kein Problem, man sollte trotzdem sprechen.",
          "c) Man sollte jeden Fehler sofort korrigieren lassen.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الأخطاء مش مشكلة، واللي يستنى الجملة المثالية مش هيتكلم خالص.",
      },
    ],
  },
  {
    id: "x4-b2-4",
    level: "B2",
    part: 4,
    title: "Interview: Teilzeit arbeiten",
    audioSrc: "/audio/hoeren/x4-b2-4.mp3",
    audioPending: true,
    transcript_de:
      "Moderator: Herr Böhm, Sie arbeiten seit zwei Jahren nur vier Tage pro Woche. Bereuen Sie das? Herr Böhm: Nein, überhaupt nicht. Ich verdiene etwa zwanzig Prozent weniger, aber ich habe den Freitag für meine Familie. Früher war ich am Wochenende oft müde und gestresst. Jetzt mache ich mit meinem Sohn Sport, und ich schlafe besser. Moderator: Hat Ihr Arbeitgeber das ohne Probleme erlaubt? Herr Böhm: Es war nicht einfach. Mein Chef hatte Angst, dass Projekte liegen bleiben. Wir haben dann einen Plan gemacht: An vier Tagen arbeite ich länger, und freitags ist eine Kollegin meine Vertretung. Nach einem halben Jahr hat es gut funktioniert. Moderator: Würden Sie wieder Vollzeit arbeiten? Herr Böhm: Vielleicht später, wenn das Haus abbezahlt ist. Aber im Moment nicht.",
    items: [
      {
        id: "x4-b2-4-a",
        question: "Herr Böhm verdient weniger, seit er Teilzeit arbeitet.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — «Ich verdiene etwa zwanzig Prozent weniger».",
      },
      {
        id: "x4-b2-4-b",
        question: "Wie hat er das Problem mit seinem Chef gelöst?",
        options: [
          "a) Er arbeitet jetzt nur noch drei Tage.",
          "b) Er arbeitet an vier Tagen länger, und eine Kollegin vertritt ihn freitags.",
          "c) Er arbeitet nur noch von zu Hause.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — بيشتغل أطول في الأربعة أيام وزملية بتغطيه يوم الجمعة.",
      },
    ],
  },
  {
    id: "x4-b2-5",
    level: "B2",
    part: 2,
    title: "Radiobeitrag: Prüfungsangst",
    audioSrc: "/audio/hoeren/x4-b2-5.mp3",
    audioPending: true,
    transcript_de:
      "Sprecher: Kurz vor Prüfungen schlafen viele schlecht, essen wenig und können sich nicht konzentrieren. Prüfungsangst ist normal, aber sie kann blockieren. Psychologen raten zu drei Dingen. Erstens: früh genug anfangen. Wer erst in der letzten Nacht lernt, hat mehr Angst. Zweitens: den Ablauf der Prüfung genau kennen. Wer weiß, wie lange sie dauert und welche Aufgaben kommen, ist ruhiger. Drittens: Atemübungen. Schon zwei Minuten langsames Atmen vor der Prüfung senken den Puls. Wichtig ist auch die Nacht davor: Sieben Stunden Schlaf bringen mehr als zwei Stunden zusätzliches Lernen. Wenn die Angst aber jedes Mal so stark ist, dass man gar nicht antreten kann, sollte man professionelle Hilfe suchen.",
    items: [
      {
        id: "x4-b2-5-a",
        question: "Laut dem Beitrag ist Lernen in der letzten Nacht besonders sinnvoll.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — النص قال العكس: اللي يذاكر ليلة الامتحان بس بيخاف أكتر.",
      },
      {
        id: "x4-b2-5-b",
        question: "Was empfehlen Psychologen vor der Prüfung?",
        options: ["a) möglichst viel Kaffee", "b) zwei Minuten langsames Atmen", "c) den Ablauf der Prüfung ignorieren"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — «zwei Minuten langsames Atmen senken den Puls».",
      },
    ],
  },
];
