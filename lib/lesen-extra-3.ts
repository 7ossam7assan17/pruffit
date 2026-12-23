// A third practice set in the exam's own shape: one part per Goethe part, with
// new topics. No text or question here repeats anything from the banks above.
// Practice page only — the timed exam keeps its own paper.
import type { ReadingPart } from "./lesen-data";

export const READING_EXTRA_3: ReadingPart[] = [
  {
    id: "x3-b1-teil1-kasse",
    level: "B1",
    part: 1,
    title: "مدونة: سنة شغل على الكاشير (صح/خطأ)",
    instruction_ar:
      "اقرأ النص ثم اختر صح (Richtig) أو خطأ (Falsch) لكل جملة. النص تدريب مكتوب على نمط الامتحان، لا نص جوته الرسمي.",
    passage: `Ein Jahr an der Kasse

Hallo, ich heiße Omar, bin 21 und studiere Informatik in Dortmund. Seit einem Jahr arbeite ich dreimal pro Woche an der Kasse in einem Supermarkt, immer von 17 bis 21 Uhr. Am Wochenende kommt manchmal eine Schicht am Samstagmorgen dazu.

Am Anfang war der Job schwerer, als ich gedacht hatte. Man muss schnell tippen, die Kundinnen und Kunden begrüßen und gleichzeitig aufpassen, dass niemand etwas in den Einkaufswagen legt, ohne zu bezahlen. Nach zwei Wochen hatte ich die Codes für Obst und Gemüse im Kopf, und danach wurde es ruhiger.

Das Geld ist nicht viel: 13 Euro pro Stunde. Aber ich habe gelernt, mit Menschen zu sprechen, auch wenn sie ungeduldig sind. Einmal hat sich ein Kunde über die lange Schlange beschwert, obwohl er selbst zwanzig Minuten im Laden gestanden hatte. Ich habe ihm einfach erklärt, dass heute nur zwei Kassen offen sind.

Am schwierigsten sind die Samstage. Dann ist der Laden voll, und wir haben nur eine halbe Stunde Pause. Dafür ist das Team gut: Wenn jemand krank wird, springt fast immer jemand ein.

Nächstes Jahr möchte ich aufhören und ein Praktikum in einer Firma machen. Die Erfahrung an der Kasse nehme ich trotzdem mit — ich weiß jetzt, wie anstrengend es ist, den ganzen Tag freundlich zu sein.`,
    questions: [
      {
        id: "x3-b1-t1-q1",
        text: "1. Omar arbeitet jeden Tag im Supermarkt.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — يعمل ثلاث مرات في الأسبوع فقط (dreimal pro Woche).",
      },
      {
        id: "x3-b1-t1-q2",
        text: "2. Am Anfang fand Omar den Job schwieriger als erwartet.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — قال إنه كان أصعب مما كان متوقع (schwerer, als ich gedacht hatte).",
      },
      {
        id: "x3-b1-t1-q3",
        text: "3. Omar verdient 15 Euro pro Stunde.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — الأجر ١٣ يورو في الساعة، لا ١٥.",
      },
      {
        id: "x3-b1-t1-q4",
        text: "4. Ein Kunde hat sich über die lange Schlange beschwert.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — زبون اشتكى من الطابور الطويل.",
      },
      {
        id: "x3-b1-t1-q5",
        text: "5. Am Samstag haben die Mitarbeiter eine längere Pause.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — السبت البريك نصف ساعة فقط، وهو أصعب يوم.",
      },
      {
        id: "x3-b1-t1-q6",
        text: "6. Nächstes Jahr möchte Omar weiter an der Kasse arbeiten.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — يريد ترك العمل والقيام بتدريب (Praktikum) في شركة.",
      },
    ],
  },
  {
    id: "x3-b1-teil2-sparen",
    level: "B1",
    part: 2,
    title: "مقال: كيف عيلتين يوفروا من مرتب بسيط",
    instruction_ar:
      "اقرأ المقال ثم اختر الإجابة الصحيحة لكل سؤال. النص تدريب مكتوب على نمط الامتحان، لا نص جوته الرسمي.",
    passage: `Sparen mit wenig Geld

Lena ist 24 und arbeitet als Auszubildende in einer Zahnarztpraxis. Sie verdient im Monat 780 Euro. Trotzdem legt sie jeden Monat etwas zur Seite. „Ich schreibe jeden Abend in mein Heft, was ich ausgegeben habe, auch Kleinigkeiten wie einen Kaffee“, sagt sie. „Am Anfang war das peinlich, weil ich gesehen habe, wie viel Geld für Essen bestellen weggeht.“ Heute kocht sie fünfmal pro Woche selbst und bestellt nur am Wochenende. Außerdem überweist sie am Monatsanfang 80 Euro auf ein zweites Konto, an das sie nicht so leicht herankommt.

Karim ist 31, Krankenpfleger und Vater von zwei Kindern. Er spart nicht mit einem Heft, sondern mit Regeln. Kleidung kauft er nur im Schlussverkauf und nie spontan. Bei größeren Sachen wartet er eine Woche: „Wenn ich es danach noch brauche, kaufe ich es. Meistens brauche ich es nicht mehr.“ Am meisten geholfen hat ihm etwas anderes: Er hat zwei Streaming-Abos gekündigt und nutzt nur noch eins. Das sind fast 20 Euro im Monat.

Beide sagen, dass Sparen nicht bedeutet, auf alles zu verzichten. Lena geht weiter zweimal im Monat mit Freunden essen, Karim fährt jedes Jahr mit der Familie für eine Woche ans Meer. „Man muss wissen, wofür man spart“, sagt Karim. „Bei uns ist das der Urlaub. Dafür kaufe ich keine neuen Schuhe.“`,
    questions: [
      {
        id: "x3-b1-t2-q1",
        text: "1. Was schreibt Lena jeden Abend auf?",
        options: [
          "a) ihre Arbeitszeiten",
          "b) alles, was sie ausgegeben hat",
          "c) was sie gekocht hat",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تكتب كل ما أنفقته، حتى القهوة.",
      },
      {
        id: "x3-b1-t2-q2",
        text: "2. Warum war das Aufschreiben am Anfang unangenehm für Lena?",
        options: [
          "a) Sie hat gesehen, wie viel sie für bestelltes Essen ausgibt.",
          "b) Sie hatte kein Geld für ein Heft.",
          "c) Ihre Kollegin hat mitgelesen.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — فوجئت بمصاريف الأكل الذي تطلبه من الخارج.",
      },
      {
        id: "x3-b1-t2-q3",
        text: "3. Was macht Lena mit den 80 Euro?",
        options: [
          "a) Sie kauft Kleidung davon.",
          "b) Sie überweist sie auf ein zweites Konto.",
          "c) Sie gibt sie ihren Eltern.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تحوّل ٨٠ يورو أول الشهر لحساب مرة أخرى.",
      },
      {
        id: "x3-b1-t2-q4",
        text: "4. Wie entscheidet Karim bei größeren Käufen?",
        options: [
          "a) Er kauft sofort, wenn es ein Angebot ist.",
          "b) Er fragt seine Frau.",
          "c) Er wartet eine Woche und überlegt noch einmal.",
        ],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — ينتظر أسبوعًا، وإن كان ما زال بحاجتها يشتريها.",
      },
      {
        id: "x3-b1-t2-q5",
        text: "5. Was hat Karim gekündigt?",
        options: [
          "a) sein Handy-Abo",
          "b) zwei Streaming-Abos",
          "c) die Zeitung",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — لغى اشتراكين ستريمنج وخلّى واحد.",
      },
      {
        id: "x3-b1-t2-q6",
        text: "6. Was sagen beide über das Sparen?",
        options: [
          "a) Man muss auf alles verzichten.",
          "b) Man muss wissen, wofür man spart.",
          "c) Sparen lohnt sich nur mit einem Heft.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — كلاهما يقول إن عليك معرفة الغرض من التوفير (الفسحة مثلًا).",
      },
    ],
  },
  {
    id: "x3-b1-teil3-viertel",
    level: "B1",
    part: 3,
    title: "إعلانات: خدمات وأماكن في الحي",
    instruction_ar:
      "اقرأ الإعلانات الستة (A–G)، ثم اختر الإعلان المناسب لكل موقف:",
    passage: `Anzeige A — Nachhilfe in Mathematik

Studentin (5. Semester, Lehramt) gibt Nachhilfe für Klassen 5 bis 10. Eine Stunde kostet 12 Euro, bei zwei Stunden pro Woche 10 Euro pro Stunde. Unterricht bei Ihnen zu Hause oder online. Termine nachmittags ab 15 Uhr.

Anzeige B — Fahrradservice kommt zu Ihnen

Platter Reifen, defekte Bremse, Licht kaputt? Wir kommen mit Werkzeug und Ersatzteilen zu Ihrer Adresse. Anfahrt 15 Euro, die Reparatur kostet je nach Teil zwischen 10 und 40 Euro. Termine von Montag bis Freitag, 9 bis 17 Uhr.

Anzeige C — Umzugshilfe mit Transporter

Zwei Helfer und ein Transporter für Ihren Umzug. 25 Euro pro Stunde, mindestens zwei Stunden. Wir tragen auch schwere Möbel, Werkzeug bringen wir mit. Samstags nur vormittags, bitte drei Tage vorher anrufen.

Anzeige D — Brotbackkurs am Samstag

In vier Stunden lernen Sie Sauerteigbrot und Brötchen backen. 35 Euro, alle Zutaten und ein Brot zum Mitnehmen sind inklusive. Kleine Gruppe mit maximal acht Personen, Anmeldung in der Bäckerei am Markt.

Anzeige E — Bücherflohmarkt in der Stadthalle

Am Samstag von 10 bis 15 Uhr verkaufen wir gebrauchte Romane, Krimis und Kinderbücher. Jedes Buch kostet 1 Euro, ab zehn Büchern 8 Euro. Kaffee und Kuchen gibt es im Foyer.

Anzeige F — Yoga im Park

Jeden Dienstag um 18 Uhr treffen wir uns am Eingang des Stadtparks. Der Kurs ist kostenlos und für Anfänger geeignet. Bringen Sie eine eigene Matte und bequeme Kleidung mit. Bei Regen fällt der Kurs aus.

Anzeige G — Werkzeugverleih im Baumarkt

Bohrmaschinen, Sägen und Leitern können Sie bei uns tageweise leihen. Eine Bohrmaschine kostet 8 Euro pro Tag, die Kaution beträgt 20 Euro. Sie brauchen einen Ausweis. Abholung nur mit Termin.`,
    questions: [
      {
        id: "x3-b1-t3-q1",
        text: "1. Ihr Neffe hat große Probleme in Mathematik und braucht Hilfe.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C", "d) Anzeige D", "e) Anzeige E", "f) Anzeige F", "g) Anzeige G"],
        correctIndex: 0,
        explanation_ar: "الإجابة (A) — دروس خصوصية رياضيات للصفوف ٥–١٠.",
      },
      {
        id: "x3-b1-t3-q2",
        text: "2. Ihr Fahrrad hat einen platten Reifen, aber Sie können es nicht wegbringen.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C", "d) Anzeige D", "e) Anzeige E", "f) Anzeige F", "g) Anzeige G"],
        correctIndex: 1,
        explanation_ar: "الإجابة (B) — خدمة الدراجات تأتي إليك حيث أنت.",
      },
      {
        id: "x3-b1-t3-q3",
        text: "3. Sie ziehen nächste Woche um und brauchen zwei Helfer mit einem Transporter.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C", "d) Anzeige D", "e) Anzeige E", "f) Anzeige F", "g) Anzeige G"],
        correctIndex: 2,
        explanation_ar: "الإجابة (C) — مساعدان وشاحنة نقل للنقل.",
      },
      {
        id: "x3-b1-t3-q4",
        text: "4. Sie möchten lernen, wie man selbst Brot backt.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C", "d) Anzeige D", "e) Anzeige E", "f) Anzeige F", "g) Anzeige G"],
        correctIndex: 3,
        explanation_ar: "الإجابة (D) — دورة عيش يوم السبت، والمكونات داخلة في السعر.",
      },
      {
        id: "x3-b1-t3-q5",
        text: "5. Sie suchen viele gebrauchte Romane für wenig Geld.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C", "d) Anzeige D", "e) Anzeige E", "f) Anzeige F", "g) Anzeige G"],
        correctIndex: 4,
        explanation_ar: "الإجابة (E) — سوق كتب مستعملة، الكتاب يورو.",
      },
      {
        id: "x3-b1-t3-q6",
        text: "6. Sie haben Rückenschmerzen und möchten draußen etwas für den Körper tun.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C", "d) Anzeige D", "e) Anzeige E", "f) Anzeige F", "g) Anzeige G"],
        correctIndex: 5,
        explanation_ar: "الإجابة (F) — يوجا في الحديقة، مجانًا، للمبتدئين.",
      },
      {
        id: "x3-b1-t3-q7",
        text: "7. Sie brauchen eine Bohrmaschine, aber nur für ein Wochenende.",
        options: ["a) Anzeige A", "b) Anzeige B", "c) Anzeige C", "d) Anzeige D", "e) Anzeige E", "f) Anzeige F", "g) Anzeige G"],
        correctIndex: 6,
        explanation_ar: "الإجابة (G) — تأجير عدد، المثقاب بـ٨ يورو في اليوم.",
      },
    ],
  },
  {
    id: "x3-b1-teil4-mittagessen",
    level: "B1",
    part: 4,
    title: "سبع آراء: أكل مجاني في العمل؟ (Ja/Nein)",
    instruction_ar:
      "اقرأ آراء الأشخاص السبعة (a–g)، ثم أجب عن كل سؤال بـJa أو Nein: هل الكلام في السؤال مطابق لرأي الشخص؟ النص تدريب على نمط الامتحان.",
    passage: `Sieben Meinungen: Soll der Betrieb das Mittagessen bezahlen?

a) Frau Albers (44, Verkäuferin): Bei uns gibt es seit einem Jahr ein warmes Mittagessen für drei Euro. Das ist der beste Beschluss der letzten Jahre. Früher habe ich mir jeden Tag ein Brot gekauft und im Auto gegessen. Jetzt setze ich mich mit Kolleginnen an einen Tisch und wir reden auch über die Arbeit. Das ist besser als jede Besprechung.

b) Herr Nowak (37, Techniker): Ich bin dagegen. Ich esse lieber allein oder mit meinem Bruder, der zwei Straßen weiter arbeitet. Ein Betrieb sollte nicht bestimmen, wo ich mittags sitze. Außerdem zahlt man das Essen am Ende doch selbst: über das Gehalt.

c) Selma (26, Marketing): Für mich wäre es wichtig, aber nicht warm. Ich habe nur dreißig Minuten Pause und schaffe kein ganzes Menü. Ein Salat, ein Joghurt und Obst reichen. Wenn der Betrieb das anbietet, bin ich zufrieden.

d) Herr Kirch (52, Lagerleiter): Wir haben es versucht und wieder abgeschafft. Die Leute haben sich beschwert, weil es immer dasselbe gab, und am Ende ist die Hälfte der Portionen im Müll gelandet. Wer es will, soll es bezahlt bekommen, aber nicht als Essen in der Kantine.

e) Nadia (31, Erzieherin): Ich arbeite in einer Kita, und wir haben alle nur eine halbe Stunde Zeit. Ein kostenloses Mittagessen würde ich sehr begrüßen, weil ich mir morgens nichts vorbereiten kann — ich bringe die Kinder um sieben Uhr weg.

f) Jonas (23, Werkstudent): Ich brauche kein kostenloses Essen, ich brauche Zeit. In meiner Pause muss ich oft noch Aufgaben fertig machen. Wenn der Betrieb will, dass ich gesund esse, soll er lieber länger Pause geben.

g) Frau Beck (48, Buchhaltung): Bei uns kocht der Chef freitags selbst und alle essen zusammen. Das kostet den Betrieb fast nichts, weil jeder einmal etwas mitbringt. Ich finde, so ein Angebot bringt mehr als ein Zuschuss in der Abrechnung.`,
    questions: [
      {
        id: "x3-b1-t4-q1",
        text: "1. Diese Person ist der Meinung, dass gemeinsames Essen mit Kollegen gut für die Arbeit ist.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — السيدة ألبرز تقول إن الجلوس مع الزملاء على الطاولة أفضل من أي اجتماع.",
      },
      {
        id: "x3-b1-t4-q2",
        text: "2. Diese Person findet es gut, wenn der Betrieb entscheidet, wo man in der Pause isst.",
        options: ["Ja", "Nein"],
        correctIndex: 1,
        explanation_ar: "Nein — السيد نوفاك يقول العكس تمامًا: يريد أن يختار هو مكان الأكل.",
      },
      {
        id: "x3-b1-t4-q3",
        text: "3. Diese Person will kein warmes Essen, sondern etwas Leichtes.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — سلمى تريد سلطة وزبادي، لا وجبة ساخنة، لأن وقتها نصف ساعة.",
      },
      {
        id: "x3-b1-t4-q4",
        text: "4. Diese Person sagt, dass ein solches Angebot bei ihnen gut funktioniert.",
        options: ["Ja", "Nein"],
        correctIndex: 1,
        explanation_ar: "Nein — السيد كيرش جرّبوه ولغوه: الطعام كان مكررًا وانتهى نصف الوجبات في سلة المهملات.",
      },
      {
        id: "x3-b1-t4-q5",
        text: "5. Diese Person würde das Angebot nutzen, weil sie morgens keine Zeit hat, etwas vorzubereiten.",
        options: ["Ja", "Nein"],
        correctIndex: 0,
        explanation_ar: "Ja — نادية تبدأ العمل الساعة ٧، فلا تلحق إعداد الطعام.",
      },
      {
        id: "x3-b1-t4-q6",
        text: "6. Diese Person möchte lieber ein kostenloses Essen als mehr Freizeit.",
        options: ["Ja", "Nein"],
        correctIndex: 1,
        explanation_ar: "Nein — يوناس يقول: لا أحتاج طعامًا مجانيًا، بل أحتاج وقتًا أطول.",
      },
      {
        id: "x3-b1-t4-q7",
        text: "7. Diese Person findet, dass Geld vom Betrieb mehr bringt als ein gemeinsames Essen.",
        options: ["Ja", "Nein"],
        correctIndex: 1,
        explanation_ar: "Nein — السيدة بيك ترى العكس: الجمعة التي يأكلون فيها معًا تفعل أكثر من أي بدل.",
      },
    ],
  },
  {
    id: "x3-b2-teil2-nachtzug",
    level: "B2",
    part: 2,
    title: "مقال: القطارات الليلية تعود مرة أخرى في أوروبا",
    instruction_ar:
      "اقرأ المقال ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال. النص تدريب مكتوب على نمط الامتحان، لا نص جوته الرسمي.",
    passage: `Die Rückkehr der Nachtzüge

Zwanzig Jahre lang sah es so aus, als würde der Nachtzug in Europa verschwinden. Immer mehr Strecken wurden gestrichen, weil die Wagen alt waren und die Züge kaum Gewinn brachten. Wer von Berlin nach Wien wollte, nahm den Billigflieger oder fuhr am Tag.

Seit einigen Jahren geht die Entwicklung in die andere Richtung. Die österreichischen Bundesbahnen haben den Nightjet aufgebaut und fahren heute mehr als zwanzig Städte an, darunter Rom, Paris und Amsterdam. Andere Länder ziehen nach: Frankreich hat zwei neue Nachtverbindungen bestellt, Schweden und Deutschland planen gemeinsame Strecken. Die Nachfrage ist so groß, dass manche Züge Wochen im Voraus ausgebucht sind.

Für Reisende gibt es zwei Arten von Plätzen. Im Liegewagen schlafen sechs Personen in einem Abteil, es gibt kein Waschbecken und der Preis liegt meist zwischen 40 und 70 Euro. Im Schlafwagen hat ein Abteil höchstens drei Betten, eine Tür, die man abschließen kann, und ein kleines Waschbecken. Dafür zahlt man oft das Doppelte.

Aus Klimasicht ist die Rechnung einfach: Ein Flug von Berlin nach Rom verursacht pro Person etwa zwanzigmal so viel CO2 wie dieselbe Strecke im Nachtzug. Genau dieses Argument hat in mehreren Ländern dazu geführt, dass Nachtzüge gefördert werden.

Trotzdem bleibt der Ausbau schwierig. Es fehlen Wagen: Die alten sind verschlissen, und neue zu bestellen dauert Jahre, weil es nur noch wenige Hersteller gibt. Dazu kommen Baustellen auf den Strecken, die nachts liegen müssen, und die Frage, wer die Trassen bezahlt. Kritiker weisen außerdem darauf hin, dass ein Schlafwagenplatz oft teurer ist als ein Flug — dann entscheiden sich Familien trotz Klima für das Flugzeug.`,
    questions: [
      {
        id: "x3-b2-t2-q1",
        text: "1. Warum wurden viele Nachtzüge gestrichen?",
        options: [
          "a) weil die Nachfrage zu groß war",
          "b) weil sie kaum Gewinn brachten",
          "c) weil die Strecken zu kurz waren",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — كانت العربات قديمة والقطارات لا تحقق أرباحًا.",
      },
      {
        id: "x3-b2-t2-q2",
        text: "2. Wer hat den Ausbau der Nachtzüge vorangetrieben?",
        options: [
          "a) die österreichischen Bundesbahnen",
          "b) eine private Fluggesellschaft",
          "c) die EU-Kommission",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — السكك النمساوية هي التي بنت الـNightjet.",
      },
      {
        id: "x3-b2-t2-q3",
        text: "3. Was ist der Unterschied zwischen Liegewagen und Schlafwagen?",
        options: [
          "a) Im Liegewagen gibt es weniger Betten.",
          "b) Im Schlafwagen schlafen mehr Personen in einem Abteil.",
          "c) Im Schlafwagen gibt es weniger Betten und ein Waschbecken.",
        ],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — عربة النوم فيها ٣ أسرّة على الأكثر وحوض صغير، وبالتالي أغلى.",
      },
      {
        id: "x3-b2-t2-q4",
        text: "4. Warum werden Nachtzüge aus Klimasicht gefördert?",
        options: [
          "a) weil sie schneller sind als Flugzeuge",
          "b) weil ein Flug pro Person viel mehr CO2 verursacht",
          "c) weil sie weniger Strom brauchen als Busse",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الطائرة تطلع حوالي ٢٠ ضعف ثاني أكسيد الكربون لنفس المسافة.",
      },
      {
        id: "x3-b2-t2-q5",
        text: "5. Was ist laut Text das größte Hindernis für den Ausbau?",
        options: [
          "a) Es fehlen Wagen, und neue zu bestellen dauert Jahre.",
          "b) Es gibt zu wenig Personal im Zug.",
          "c) Die Fahrgäste wollen nicht nachts reisen.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — لا توجد عربات، وتصنيع عربات جديدة يستغرق سنوات.",
      },
      {
        id: "x3-b2-t2-q6",
        text: "6. Was kritisieren manche Leute?",
        options: [
          "a) Die Züge seien zu langsam.",
          "b) Ein Schlafwagenplatz sei oft teurer als ein Flug.",
          "c) Es gebe zu wenige Haltestellen.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — السرير في عربة النوم أغلى من تذكرة طيارة أحيانًا، فالعائلة تسافر بالطائرة.",
      },
    ],
  },
  {
    id: "x3-b2-teil5-lastenrad",
    level: "B2",
    part: 5,
    title: "ورقة شروط: استخدام عجلة نقل مشتركة",
    instruction_ar:
      "اقرأ ورقة الشروط ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال.",
    passage: `Nutzungsordnung für das Lastenrad „Kiezkiste“

Das Lastenrad kann von allen Bewohnerinnen und Bewohnern des Viertels ausgeliehen werden, die sich vorher im Stadtteilbüro angemeldet haben. Die Anmeldung ist kostenlos, man braucht einen Ausweis und eine Telefonnummer.

Die Ausleihe ist an sieben Tagen pro Woche möglich, jeweils von 7 bis 21 Uhr. Ein Tag beginnt um 7 Uhr und endet um 21 Uhr. Wer das Rad länger als einen Tag braucht, muss es spätestens zwei Tage vorher telefonisch reservieren. Ohne Reservierung gilt: höchstens vier Stunden pro Haushalt und Tag.

Die Nutzung kostet 3 Euro pro angefangene Stunde, für Mitglieder des Trägervereins 1,50 Euro. Bezahlt wird beim Zurückbringen im Stadtteilbüro, bar oder mit Karte. Das Rad muss mit dem mitgelieferten Schloss abgeschlossen und an der Station am Stadtteilbüro zurückgebracht werden; wer es woanders abstellt, zahlt zusätzlich 10 Euro.

Schäden, die während der Ausleihe entstehen, meldet man sofort unter der Nummer auf dem Rahmenschloss. Kleine Reparaturen übernimmt der Verein, bei größeren Schäden entscheidet der Vorstand im Einzelfall. Wer das Rad nach 21 Uhr nicht zurückbringt, erhält für vier Wochen keine Ausleihe.`,
    questions: [
      {
        id: "x3-b2-t5-q1",
        text: "1. Was braucht man für die Anmeldung?",
        options: [
          "a) einen Ausweis und eine Telefonnummer",
          "b) eine Mitgliedschaft im Verein",
          "c) eine Kaution in bar",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — التسجيل مجاني ويحتاج بطاقة ورقم هاتف.",
      },
      {
        id: "x3-b2-t5-q2",
        text: "2. Sie möchten das Rad drei Tage hintereinander nutzen. Was müssen Sie tun?",
        options: [
          "a) nichts, drei Tage sind immer möglich",
          "b) spätestens zwei Tage vorher reservieren",
          "c) den Vorstand fragen",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — أكثر من يوم يجب الحجز بالهاتف قبلها يومين.",
      },
      {
        id: "x3-b2-t5-q3",
        text: "3. Was passiert, wenn man das Rad nach 21 Uhr zurückbringt?",
        options: [
          "a) Man zahlt 10 Euro extra.",
          "b) Man darf vier Wochen lang nicht ausleihen.",
          "c) Man verliert die Mitgliedschaft im Verein.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — التأخير بعد ٢١ يمنعك من الاستعارة ٤ أسابيع. الـ١٠ يورو تاعت المكان الثاني.",
      },
    ],
  },
];
