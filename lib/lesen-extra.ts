// Extra reading practice. Same shape as the official parts, written for PrüfFit;
// none of these texts or questions repeats an existing one. They appear on the
// practice page only, so the timed exam keeps the official five-part structure.
import type { ReadingPart } from "./lesen-data";

export const READING_EXTRA: ReadingPart[] = [
  {
    id: "x-b1-teil2-fahrrad",
    level: "B1",
    part: 2,
    title: "B1 · Teil 2 — نص إضافي 1 — مقال عن الدراجة بدل العربية في بلدة صغيرة",
    instruction_ar:
      "اقرأ المقال ثم اختر الإجابة الصحيحة لكل سؤال. النص تدريب مكتوب على نمط الامتحان، مش نص جوته الرسمي.",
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
        explanation_ar: "الإجابة (b) — النص بيقول إنهم كانوا خايفين إن مفيش زباين هتيجي.",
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
        explanation_ar: "الإجابة (a) — بتبيع بروت أكتر من الأول لأن الناس بتمشي على رجليها.",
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
        explanation_ar: "الإجابة (b) — اللي ساكنين برّه المدينة محتاجين عربية لأن الأتوبيس مرتين في اليوم بس.",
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
        explanation_ar: "الإجابة (b) — عايز يشتري أتوبيس كهربائي صغير بين القرى والمركز.",
      },
    ],
  },
  {
    id: "x-b1-teil4-homeoffice",
    level: "B1",
    part: 4,
    title: "B1 · Teil 4 — نص إضافي 1 — آراء أربعة أشخاص عن الشغل من البيت",
    instruction_ar:
      "اقرأ آراء الأشخاص الأربعة، ثم اقرر لكل جملة: هل يوافق عليها أحد الأشخاص (Ja) أم لا يوافق عليها أحد (Nein)؟ النص تدريب على نمط الامتحان.",
    passage: `Vier Meinungen: Arbeiten von zu Hause

Anna (28, Grafikerin): Ich arbeite seit zwei Jahren von zu Hause und möchte es nicht mehr anders. Ich spare jeden Tag eine Stunde Fahrt und kann mittags mit meinem Sohn essen. Das Problem ist nur: Ich arbeite oft bis acht Uhr abends, weil ich kein klares Ende habe.

Karim (35, Vertrieb): Bei mir funktioniert Homeoffice nicht. Ich brauche die Gespräche im Büro, sonst verliere ich Ideen. Außerdem habe ich zu Hause keinen ruhigen Platz — meine Wohnung ist klein und laut.

Sofia (41, Buchhalterin): Ich mag den Wechsel. Drei Tage im Büro, zwei zu Hause. Zwei Tage allein sind perfekt für die Zahlen, und an den anderen Tagen klären wir alles im Team. Wichtig ist, dass der Chef klare Regeln macht.

Jonas (24, Student und Werkstudent): Ich arbeite lieber im Büro, weil ich dort Leute kennenlerne. Zu Hause bin ich zu oft abgelenkt — der Kühlschrank, das Handy, das Sofa.`,
    questions: [
      {
        id: "x-b1-t4-q1",
        text: "1. Eine Person sagt, dass sie zu Hause zu wenig Platz zum Arbeiten hat.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — Karim بيقول إن شقته صغيرة وصاخبة ومفيهاش مكان هادي.",
      },
      {
        id: "x-b1-t4-q2",
        text: "2. Eine Person arbeitet zu Hause länger als geplant.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — Anna بتشتغل لحد تمانية بالليل لأن مفيش حدد لنهاية اليوم.",
      },
      {
        id: "x-b1-t4-q3",
        text: "3. Alle vier Personen möchten nur noch zu Hause arbeiten.",
        options: ["Ja", "Nein"],
        correctIndex: 1,
        explanation_ar: "Nein — تلاتة منهم بس بيحبوا الشغل من البيت أو جزء منه؛ Karim وJonas بيفضلوا المكتب.",
      },
      {
        id: "x-b1-t4-q4",
        text: "4. Eine Person findet klare Regeln vom Chef wichtig.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — Sofia بتقول إن المهم إن المدير يحط قواعد واضحة.",
      },
    ],
  },
  {
    id: "x-b2-teil2-ehrenamt",
    level: "B2",
    part: 2,
    title: "B2 · Teil 2 — نص إضافي 1 — مقال عن العمل التطوعي في الشركات",
    instruction_ar:
      "اقرأ المقال ثم اختر الإجابة الصحيحة لكل سؤال. النص تدريب مكتوب على نمط الامتحان، مش نص جوته الرسمي.",
    passage: `Wenn Firmen ihre Mitarbeiter freistellen

Immer mehr Unternehmen erlauben ihren Angestellten, einige Stunden pro Monat für ein Ehrenamt zu nutzen — bezahlt. Die Idee klingt gut, doch die Praxis ist komplizierter, als sie aussieht.

Bei der Softwarefirma Neuhaus in Leipzig dürfen die Beschäftigten zwei Arbeitstage im Jahr in einem Verein arbeiten. Die Personalchefin sagt, das Programm koste das Unternehmen kaum etwas, weil die Mitarbeiter danach motivierter zurückkämen. Eine Umfrage unter den 300 Beschäftigten zeigt allerdings ein anderes Bild: Nur ein Viertel hat das Angebot überhaupt genutzt. Die häufigsten Gründe waren Zeitdruck und die Sorge, dass die eigene Arbeit liegen bleibt.

Genau hier liegt das Problem. Wer freigestellt wird, dessen Aufgaben muss jemand anders übernehmen. In Teams mit knappen Fristen entsteht dadurch leicht Konkurrenz: Die Kollegen, die bleiben, tragen die zusätzliche Last. Einige Firmen lösen das, indem sie für die Zeit eine Vertretung bezahlen oder das Engagement in die Arbeitszeit einrechnen und Projekte entsprechend später ansetzen.

Fachleute warnen zudem davor, soziales Engagement als Werbemaßnahme zu planen. Wer nur Fotos für die Website wolle, erreiche das Gegenteil: Die Belegschaft merke sehr schnell, ob es ernst gemeint ist.`,
    questions: [
      {
        id: "x-b2-t2-q1",
        text: "1. Wie viele Beschäftigte bei Neuhaus haben das Angebot genutzt?",
        options: ["a) fast alle", "b) etwa die Hälfte", "c) ungefähr ein Viertel"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — الاستطلاع بيقول إن ربع الموظفين بس اللي استخدموا العرض.",
      },
      {
        id: "x-b2-t2-q2",
        text: "2. Was ist laut Text das zentrale Problem bezahlter Freistellung?",
        options: [
          "a) Die Arbeit der Freigestellten muss von anderen übernommen werden.",
          "b) Die Vereine sind schlecht organisiert.",
          "c) Die Firmen zahlen zu wenig Steuern.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — المشكلة إن شغل اللي بياخد إجازة تطوعية بيتحمّله زمايله.",
      },
      {
        id: "x-b2-t2-q3",
        text: "3. Welche Lösung nennt der Text?",
        options: [
          "a) längere Arbeitszeiten für alle",
          "b) eine bezahlte Vertretung oder spätere Projekttermine",
          "c) weniger Urlaubstage",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — بعض الشركات بتدفع لبديل أو بتأجّل مواعيد المشاريع.",
      },
      {
        id: "x-b2-t2-q4",
        text: "4. Wovor warnen Fachleute?",
        options: [
          "a) vor zu viel Freizeit",
          "b) davor, Engagement nur als Werbung zu planen",
          "c) vor Vereinen ohne Versicherung",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — بيحذروا من إن الشركة تستخدم التطوع دعاية بس، لأن الموظفين بيلاحظوا.",
      },
      {
        id: "x-b2-t2-q5",
        text: "5. Die Personalchefin von Neuhaus …",
        options: [
          "a) hält das Programm für teuer.",
          "b) glaubt, dass es die Firma kaum etwas kostet.",
          "c) will das Programm beenden.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — مديرة الموارد البشرية شايفة إن التكلفة قليلة جدًا.",
      },
    ],
  },
  {
    id: "x-b2-teil4-vier-tage",
    level: "B2",
    part: 4,
    title: "B2 · Teil 4 — نص إضافي 1 — آراء عن أسبوع العمل أربعة أيام",
    instruction_ar:
      "اقرأ الآراء ثم اقرر لكل جملة: هل يوافق عليها أحد الأشخاص (Ja) أم لا يوافق عليها أحد (Nein)؟ النص تدريب على نمط الامتحان.",
    passage: `Vier Meinungen: Die Vier-Tage-Woche

Miriam (Projektleiterin, 38): Wir haben die Vier-Tage-Woche vor einem Jahr getestet. Die Produktivität ist gleich geblieben, weil wir weniger und kürzere Besprechungen machen. Zwei Kollegen sind allerdings ausgestiegen, weil sie an ihrem freien Tag ständig erreichbar sein mussten.

Tarek (Logistiker, 45): In meinem Bereich ist das nicht machbar. Unsere Kunden brauchen Lieferungen an fünf Tagen. Wer vier Tage arbeitet, muss die Stunden auf die übrigen Tage verteilen — und dann sind die Schichten so lang, dass die Fehler zunehmen.

Lea (Softwareentwicklerin, 29): Ich arbeite seit zwei Jahren vier Tage und möchte nicht zurück. Der freie Tag ist kein zusätzlicher Urlaub: Ich nutze ihn für Arzttermine und Behördengänge, die sonst Arbeitszeit kosten. Entscheidend ist, dass das Team die Erreichbarkeit klar regelt.

Bernd (Inhaber eines Cafés, 52): Bei uns geht es nicht um Produktivität, sondern um Öffnungszeiten. Ein Café muss samstags offen sein. Wir haben es mit mehr Personal versucht, aber gute Leute zu finden ist schwer. Für uns bleibt die Fünf-Tage-Woche realistisch.`,
    questions: [
      {
        id: "x-b2-t4-q1",
        text: "1. Eine Person sagt, dass die Leistung trotz eines kürzeren Arbeitstages gleich blieb.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — Miriam بتقول إن الإنتاجية فضلت زي ما هي لأن الاجتماعات قلت.",
      },
      {
        id: "x-b2-t4-q2",
        text: "2. Eine Person berichtet, dass längere Schichten zu mehr Fehlern führen.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — Tarek بيقول إن الشيفتات الطويلة بتزوّد الأخطاء.",
      },
      {
        id: "x-b2-t4-q3",
        text: "3. Alle Befragten finden die Vier-Tage-Woche gut.",
        options: ["Ja", "Nein"],
        correctIndex: 1,
        explanation_ar: "Nein — Tarek وBernd شايفين إنها مش مناسبة لشغلهم.",
      },
      {
        id: "x-b2-t4-q4",
        text: "4. Eine Person nutzt den freien Tag für private Termine.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — Lea بتستخدم اليوم الفاضي في مواعيد الدكتور والمصالح.",
      },
      {
        id: "x-b2-t4-q5",
        text: "5. Eine Person nennt Personalprobleme als Grund gegen das Modell.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — Bernd بيقول إنه صعب يلاقي ناس شغالة كويسة.",
      },
    ],
  },
];
