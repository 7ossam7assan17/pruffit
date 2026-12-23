// Model 2 listening paper for B1: four parts, eleven texts, nothing repeated
// from model 1. Audio is generated from these transcripts.
import type { HoerenText } from "./hoeren-data";

export const HOEREN_B1_2: HoerenText[] = [
  {
    id: "m2-b1h1",
    level: "B1",
    part: 1,
    title: "Ansage im Museum",
    audioSrc: "/audio/hoeren/m2-b1-1.mp3",
    transcript_de:
      "Liebe Besucherinnen und Besucher, das Museum schließt heute wegen einer Veranstaltung bereits um siebzehn Uhr, also eine Stunde früher als gewöhnlich. Die Ausstellung im ersten Stock bleibt bis sechzehn Uhr geöffnet. Taschen und Rucksäcke geben Sie bitte an der Garderobe im Erdgeschoss ab. Der Eingang an der Südseite ist heute geschlossen, benutzen Sie bitte den Haupteingang.",
    items: [
      {
        id: "m2-b1h1-a",
        question: "Das Museum schließt heute früher als sonst.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — الإعلان يقول إنه سيغلق الساعة ١٧ بدل الموعد المعتاد.",
      },
      {
        id: "m2-b1h1-b",
        question: "Wo gibt man die Rucksäcke ab?",
        options: ["a) im ersten Stock", "b) an der Garderobe im Erdgeschoss", "c) am Südeingang"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الحقائب تتساب في الأمانات في الدور الأرضي.",
      },
    ],
  },
  {
    id: "m2-b1h2",
    level: "B1",
    part: 1,
    title: "Gespräch in der Bäckerei",
    audioSrc: "/audio/hoeren/m2-b1-2.mp3",
    transcript_de:
      "Kundin: Guten Morgen, ich hätte gern vier Brötchen und ein Brot. Verkäuferin: Die Brötchen sind heute aus Vollkorn, sie kosten fünfzig Cent pro Stück. Das Brot ist leider ausverkauft, aber in zwanzig Minuten kommt neues. Kundin: Dann nehme ich nur die Brötchen. Und haben Sie noch Kuchen? Verkäuferin: Heute nur Apfelkuchen, ein Stück drei Euro zwanzig.",
    items: [
      {
        id: "m2-b1h2-a",
        question: "Das Brot ist im Moment nicht da.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — قالت البائعة إن الخبز نفد، وسيأتي جديد بعد ٢٠ دقيقة.",
      },
      {
        id: "m2-b1h2-b",
        question: "Was kostet ein Stück Kuchen?",
        options: ["a) 2,20 Euro", "b) 3,20 Euro", "c) 4,00 Euro"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — قطعة الكيكة بـ٣.٢٠ يورو.",
      },
    ],
  },
  {
    id: "m2-b1h3",
    level: "B1",
    part: 1,
    title: "Nachricht auf dem Handy",
    audioSrc: "/audio/hoeren/m2-b1-3.mp3",
    transcript_de:
      "Hallo Sara, hier ist Lena. Es tut mir leid, aber ich kann heute nicht um sechs ins Kino kommen. Mein Zug hat Verspätung, und ich bin erst um halb acht in der Stadt. Können wir uns um acht vor dem Kino treffen? Ich habe die Karten schon gekauft, wir sehen den Film um zwanzig nach acht. Schreib mir bitte kurz, ob das für dich passt.",
    items: [
      {
        id: "m2-b1h3-a",
        question: "Lena kommt pünktlich um sechs.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — قطارها متأخر وستصل ٧:٣٠، فلن تتمكن من الحضور ٦.",
      },
      {
        id: "m2-b1h3-b",
        question: "Wann beginnt der Film?",
        options: ["a) um 18 Uhr", "b) um 20.20 Uhr", "c) um 19.30 Uhr"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الفيلم الساعة ٨:٢٠.",
      },
    ],
  },
  {
    id: "m2-b1h4",
    level: "B1",
    part: 1,
    title: "Ansage am Flughafen",
    audioSrc: "/audio/hoeren/m2-b1-4.mp3",
    transcript_de:
      "Achtung, eine Durchsage für die Passagiere des Fluges AB 312 nach Wien: Der Abflug wurde von Gate B 12 nach Gate A 4 verlegt. Das Boarding beginnt in zehn Minuten. Passagiere mit Handgepäck können direkt zum neuen Gate gehen, alle anderen melden sich bitte zuerst am Schalter der Fluggesellschaft. Der Flug hat keine Verspätung.",
    items: [
      {
        id: "m2-b1h4-a",
        question: "Der Flug hat eine Stunde Verspätung.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — قال الإعلان صريحًا إن الرحلة دون تأخير، والذي تغير هو البوابة.",
      },
      {
        id: "m2-b1h4-b",
        question: "Von welchem Gate fliegt der Flug jetzt?",
        options: ["a) B 12", "b) A 4", "c) A 12"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — البوابة تغيّرت من B12 إلى A4.",
      },
    ],
  },
  {
    id: "m2-b1h5",
    level: "B1",
    part: 1,
    title: "Durchsage im Supermarkt",
    audioSrc: "/audio/hoeren/m2-b1-5.mp3",
    transcript_de:
      "Liebe Kundinnen und Kunden, heute im Angebot: Frischer Lachs aus Norwegen, das Pfund für neun Euro neunzig. Außerdem haben wir Kaffee aus Brasilien im Sonderangebot, zwei Packungen zum Preis von einer. Unser Café im ersten Stock schließt heute schon um achtzehn Uhr. Und bitte denken Sie daran: Ab morgen gilt wieder die normale Öffnungszeit bis zwanzig Uhr.",
    items: [
      {
        id: "m2-b1h5-a",
        question: "Man bekommt heute zwei Packungen Kaffee zum Preis von einer.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — قال الإعلان إن القهوة عرض: اثنان بسعر واحد.",
      },
      {
        id: "m2-b1h5-b",
        question: "Bis wann ist der Supermarkt ab morgen geöffnet?",
        options: ["a) bis 18 Uhr", "b) bis 20 Uhr", "c) bis 22 Uhr"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — من غدٍ المواعيد المعتادة حتى ٢٠:٠٠.",
      },
    ],
  },
  {
    id: "m2-b1h6",
    level: "B1",
    part: 2,
    title: "Radiobeitrag: Bibliothek am Abend",
    audioSrc: "/audio/hoeren/m2-b1-6.mp3",
    transcript_de:
      "Die Stadtbibliothek in Kassel öffnet ab Januar auch am Abend. Von Montag bis Donnerstag können Studenten und Berufstätige bis zweiundzwanzig Uhr lernen, bisher war um achtzehn Uhr Schluss. Die Leiterin sagt, die Nachfrage sei schon lange groß: Viele kommen erst nach der Arbeit. In den Abendstunden gibt es keine Beratung, man kann aber Bücher ausleihen und die Arbeitsplätze nutzen. Für die längeren Öffnungszeiten sucht die Bibliothek noch zwei Mitarbeiter.",
    items: [
      {
        id: "m2-b1h6-a",
        question: "Die Bibliothek schließt bisher um 18 Uhr.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — المقال يقول إن الموعد القديم كان ١٨:٠٠.",
      },
      {
        id: "m2-b1h6-b",
        question: "Was gibt es in den Abendstunden nicht?",
        options: ["a) Bücher ausleihen", "b) Beratung", "c) Arbeitsplätze"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — في الليل لا استشارة، لكن الإعارة وأماكن العمل متاحة.",
      },
      {
        id: "m2-b1h6-c",
        question: "Bis wann können Studenten ab Januar lernen?",
        options: ["a) bis 18 Uhr", "b) bis 20 Uhr", "c) bis 22 Uhr"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — من يناير المكتبة مفتوحة حتى ٢٢:٠٠ من الاثنين إلى الخميس.",
      },
    ],
  },
  {
    id: "m2-b1h7",
    level: "B1",
    part: 2,
    title: "Interview: Neue Buslinie",
    audioSrc: "/audio/hoeren/m2-b1-7.mp3",
    transcript_de:
      "Moderatorin: Herr Berger, Sie planen eine neue Buslinie in Ihrer Stadt. Warum? Herr Berger: Die Linie 7 verbindet zum ersten Mal das Krankenhaus mit der Universität. Bisher mussten die Leute zweimal umsteigen, das hat fast eine Stunde gedauert. Moderatorin: Und was kostet das die Stadt? Herr Berger: Im ersten Jahr etwa 400.000 Euro. Das klingt viel, aber wir sparen beim Schülerverkehr, weil weniger Taxis gebraucht werden. Moderatorin: Wann fährt der erste Bus? Herr Berger: Am 1. März, und zwar alle zwanzig Minuten von sechs bis zweiundzwanzig Uhr.",
    items: [
      {
        id: "m2-b1h7-a",
        question: "Mit der neuen Linie braucht man keinen Umstieg mehr zum Krankenhaus.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صحيح — الخط يوصل المستشفى بالجامعة مباشرة، دون تغيير.",
      },
      {
        id: "m2-b1h7-b",
        question: "Wie oft fährt der Bus?",
        options: ["a) alle 10 Minuten", "b) alle 20 Minuten", "c) jede Stunde"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — كل ٢٠ دقيقة من ٦ لـ٢٢.",
      },
    ],
  },
  {
    id: "m2-b1h8",
    level: "B1",
    part: 3,
    title: "Ansage in der Volkshochschule",
    audioSrc: "/audio/hoeren/m2-b1-8.mp3",
    transcript_de:
      "Liebe Kursteilnehmer, der Deutschkurs B1 am Dienstagabend muss leider in einen anderen Raum wechseln: statt Raum 204 findet er ab nächster Woche in Raum 118 im Erdgeschoss statt. Der Kurs am Donnerstag bleibt in Raum 204. Außerdem beginnt der Kurs am Dienstag eine halbe Stunde später, also um achtzehn Uhr dreißig, weil der Lehrer mit dem Zug kommt. Die Prüfung am Ende des Kurses ist am 20. März.",
    items: [
      {
        id: "m2-b1h8-a",
        question: "Der Dienstagskurs findet ab nächster Woche in Raum 118 statt.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — الإعلان يقول إنه انتقل من 204 إلى 118 في الدور الأرضي.",
      },
      {
        id: "m2-b1h8-b",
        question: "Der Kurs beginnt später, weil der Lehrer mit dem Zug kommt.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — هذا السبب الذي قيل في الإعلان.",
      },
      {
        id: "m2-b1h8-c",
        question: "Der Kurs am Donnerstag wechselt auch den Raum.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — دورة الخميس تبقى في 204.",
      },
    ],
  },
  {
    id: "m2-b1h9",
    level: "B1",
    part: 3,
    title: "Gespräch in der Arztpraxis",
    audioSrc: "/audio/hoeren/m2-b1-9.mp3",
    transcript_de:
      "Praxis: Guten Tag, Praxis Dr. Neumann. Patient: Guten Tag, ich brauche einen Termin. Ich habe seit drei Tagen starke Kopfschmerzen. Praxis: Der Doktor ist diese Woche krank. Ich kann Ihnen am Montag um neun Uhr einen Termin bei der Vertretung geben, oder heute noch um sechzehn Uhr, aber dann müssen Sie etwa eine Stunde warten. Patient: Dann nehme ich Montag um neun. Praxis: Bringen Sie bitte Ihre Versichertenkarte mit.",
    items: [
      {
        id: "m2-b1h9-a",
        question: "Der Patient bekommt heute einen Termin ohne Wartezeit.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — إن أخذ اليوم الساعة الرابعة سينتظر نحو ساعة.",
      },
      {
        id: "m2-b1h9-b",
        question: "Der Patient soll seine Versichertenkarte mitbringen.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — العيادة طلبت الكارنيه صريح.",
      },
      {
        id: "m2-b1h9-c",
        question: "Der Patient hat seinen Termin am Montag um neun Uhr.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صحيح — اختار كلاهما الساعة التاسعة.",
      },
      {
        id: "m2-b1h9-d",
        question: "Der Arzt ist diese Woche krank.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — قالت العيادة إن الطبيب مريض هذا الأسبوع.",
      },
    ],
  },
  {
    id: "m2-b1h10",
    level: "B1",
    part: 4,
    title: "Vortrag: Besser lernen",
    audioSrc: "/audio/hoeren/m2-b1-10.mp3",
    transcript_de:
      "Guten Abend, mein Name ist Frau Dr. Ritter, ich arbeite an der Universität und forsche über Lernmethoden. Viele Menschen lesen einen Text zehnmal und glauben, sie hätten ihn gelernt. Nach zwei Tagen ist fast alles weg. Besser ist es, den Text einmal zu lesen und sich danach selbst Fragen zu stellen: Was war die Hauptaussage? Welche Beispiele gab es? Dieses Abfragen ist anstrengender, aber genau deshalb wirkt es. Wichtig ist außerdem die Pause: Wer vier Stunden am Stück lernt, behält weniger als jemand, der nach einer Stunde zehn Minuten spazieren geht. Und schreiben Sie mit der Hand, nicht nur am Computer – beim Schreiben prüfen Sie jedes Wort.",
    items: [
      {
        id: "m2-b1h10-a",
        question: "Laut der Vortragenden ist es besser, sich selbst Fragen zu stellen, als den Text oft zu lesen.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — هي قالت إن الأسئلة على نفسك أصعب لكنها تفرق فعلاً، والقراءة المتكررة تتنسى.",
      },
      {
        id: "m2-b1h10-b",
        question: "Was empfiehlt sie für längere Lernphasen?",
        options: [
          "a) vier Stunden ohne Pause",
          "b) nach einer Stunde zehn Minuten Pause",
          "c) nur am Computer lernen",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — بعد ساعة تأخذ ١٠ دقائق مشي، وهذا أفضل من ٤ ساعات متواصلة.",
      },
      {
        id: "m2-b1h10-c",
        question: "Was passiert, wenn man einen Text zehnmal liest?",
        options: ["a) Man behält alles.", "b) Nach zwei Tagen ist fast alles weg.", "c) Man lernt schneller."],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — بعد يومين تقريبًا يُنسى كل شيء.",
      },
      {
        id: "m2-b1h10-d",
        question: "Wie soll man laut der Vortragenden schreiben?",
        options: ["a) mit der Hand", "b) nur am Computer", "c) gar nicht"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — تنصح بالكتابة باليد لا على الحاسوب.",
      },
    ],
  },
  {
    id: "m2-b1h11",
    level: "B1",
    part: 4,
    title: "Interview: Wohnen auf dem Land",
    audioSrc: "/audio/hoeren/m2-b1-11.mp3",
    transcript_de:
      "Moderator: Frau Wolf, Sie sind vor zwei Jahren von München aufs Land gezogen. Bereuen Sie das? Frau Wolf: Nein, überhaupt nicht. Ich zahle für ein Haus mit Garten weniger als vorher für eine Zweizimmerwohnung. Moderator: Und was vermissen Sie? Frau Wolf: Das Kino und die Freunde, die ich spontan treffen konnte. Hier muss ich alles planen, weil der Bus nur zweimal am Tag fährt. Moderator: Arbeiten Sie noch in der Stadt? Frau Wolf: Drei Tage pro Woche, die anderen zwei Tage arbeite ich zu Hause. Das war die Bedingung von meinem Chef.",
    items: [
      {
        id: "m2-b1h11-a",
        question: "Frau Wolf zahlt für ihr Haus weniger als früher für die Wohnung.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — قالت إن البيت بحديقة أرخص من شقة الغرفتين التي كانت فيها.",
      },
      {
        id: "m2-b1h11-b",
        question: "Warum muss sie alles planen?",
        options: [
          "a) weil der Bus nur zweimal am Tag fährt",
          "b) weil sie kein Auto hat",
          "c) weil sie zu Hause arbeitet",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الحافلة مرتين في اليوم فقط، فلا خروج مفاجئ.",
      },
      {
        id: "m2-b1h11-c",
        question: "Was vermisst Frau Wolf?",
        options: ["a) das Kino und spontane Treffen", "b) den Garten", "c) die Arbeit im Büro"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — تفتقد السينما وأصدقاءها الذين كانت تلتقي بهم دون ترتيب.",
      },
      {
        id: "m2-b1h11-d",
        question: "Wie oft arbeitet sie in der Stadt?",
        options: ["a) jeden Tag", "b) drei Tage pro Woche", "c) zwei Tage pro Woche"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — ٣ أيام في المدينة ويومين من البيت.",
      },
    ],
  },
];
