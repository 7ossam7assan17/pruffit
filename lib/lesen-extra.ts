// Extra reading practice. Same shape as the official parts, written for PrüfFit;
// none of these texts or questions repeats an existing one. They appear on the
// practice page only, so the timed exam keeps the official five-part structure.
import type { ReadingPart } from "./lesen-data";

export const READING_EXTRA: ReadingPart[] = [
  {
    id: "x-b1-teil1-umzug",
    level: "B1",
    part: 1,
    title: "مدونة عن أول أسبوع في مدينة جديدة",
    instruction_ar:
      "اقرأ النص ثم اقرر لكل جملة: صح (Richtig) أم خطأ (Falsch). النص تدريب مكتوب على نمط الامتحان، مش نص جوته الرسمي.",
    passage: `Meine erste Woche in Freiburg

Hallo! Ich bin Lina, 26, und komme aus Tunesien. Vor einer Woche bin ich nach Freiburg gezogen, weil ich hier eine Ausbildung als Krankenpflegerin anfange. Die Wohnung habe ich schon im Sommer gesucht — das war schwer, weil viele Vermieter kein Zimmer an jemanden ohne deutschen Arbeitsvertrag geben wollten. Am Ende habe ich über eine Kollegin ein kleines Zimmer in einer Dreier-WG gefunden.

Die erste Woche war anstrengend. Ich musste mich beim Einwohnermeldeamt anmelden, ein Bankkonto eröffnen und eine Krankenversicherung abschließen. Ohne Termin geht hier fast nichts: Für die Anmeldung habe ich vierzehn Tage gewartet. Das war neu für mich, denn zu Hause regelt man so etwas oft am selben Tag.

Mein Deutsch ist noch nicht perfekt. Im Supermarkt verstehe ich fast alles, aber wenn zwei Leute schnell miteinander sprechen, verliere ich den Faden. Meine Mitbewohner sind geduldig und korrigieren mich freundlich. Am Wochenende waren wir zusammen wandern, und ich habe zum ersten Mal „Grüß Gott“ gehört — hier sagt man das oft.

Was mir am meisten hilft: jeden Tag zwanzig Minuten Nachrichten auf Deutsch hören. Das habe ich mir fest vorgenommen.`,
    questions: [
      {
        id: "x-b1-t1-q1",
        text: "1. Lina hat ihre Wohnung in Freiburg schon vor dem Umzug gefunden.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — هي دوّرت على الشقة في الصيف قبل ما تنتقل.",
      },
      {
        id: "x-b1-t1-q2",
        text: "2. Viele Vermieter wollten ihr ohne deutschen Arbeitsvertrag kein Zimmer geben.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — النص بيقول إن ده كان أصعب حاجة.",
      },
      {
        id: "x-b1-t1-q3",
        text: "3. Für die Anmeldung beim Amt hat sie keinen Termin gebraucht.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — استنت أربعتاشر يوم لميعاد التسجيل.",
      },
      {
        id: "x-b1-t1-q4",
        text: "4. Was macht sie jeden Tag für ihr Deutsch?",
        options: [
          "a) Sie liest ein Buch.",
          "b) Sie hört zwanzig Minuten Nachrichten.",
          "c) Sie schreibt E-Mails an die Kollegin.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — بتسمع أخبار بالألماني عشرين دقيقة كل يوم.",
      },
      {
        id: "x-b1-t1-q5",
        text: "5. Ihre Mitbewohner ärgern sich über ihre Fehler.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — بيصححوا لها بلطف (freundlich).",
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
        explanation_ar: "الإجابة (a) — الورشة بتسمح لأقل من ١٤ سنة بمرافقة شخص كبير.",
      },
      {
        id: "x-b1-t3-q3",
        text: "3. Sie suchen kostenlos Lesestoff für sich selbst.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — أتوبيس الكتب فيه استعارة مجانية للكبار بأربع أسابيع.",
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
        explanation_ar: "الإجابة (b) — إعلان C بيتدفع فيه ٨ يورو كل ليلة في الكورس نفسه.",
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
        explanation_ar: "الإجابة (a) — المياه مقطوعة من ٨ الصبح لـ ٤ العصر أيام الأسبوع.",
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
        explanation_ar: "الإجابة (a) — مطلوب منهم يسيبوا الأسانسير فاضي للعمال.",
      },
      {
        id: "x-b1-t5-q3",
        text: "3. Wann darf man in den Keller?",
        options: ["a) jederzeit", "b) nur morgens vor 8 Uhr", "c) nur am Wochenende"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — القبو متاح بس الصبح قبل ٨.",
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
      {
        id: "x-b1-t5-q5",
        text: "5. Muss man während der Arbeiten in der Wohnung sein?",
        options: [
          "a) Nein, die Handwerker kommen allein hinein.",
          "b) Ja, nur nach Anmeldung und man muss dabei sein.",
          "c) Nur am Wochenende.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — لازم ميعاد متفق عليه وحضور المستأجر.",
      },
    ],
  },

  {
    id: "x-b1-teil2-fahrrad",
    level: "B1",
    part: 2,
    title: "مقال عن الدراجة بدل العربية في بلدة صغيرة",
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
    title: "آراء أربعة أشخاص عن الشغل من البيت",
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
    title: "مقال عن الشركات اللي بتدّي موظفيها وقت للتطوع",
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
    title: "آراء عن أسبوع العمل أربعة أيام",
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
