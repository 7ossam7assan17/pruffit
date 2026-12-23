// Model 2 reading paper, written for PrüfFit in the official five-part
// structure. Nothing here repeats a text or a question from model 1.
import type { ReadingPart } from "./lesen-data";

export const READING_TESTS_2: ReadingPart[] = [
  {
    id: "m2-b1-teil1",
    level: "B1",
    part: 1,
    title: "B1 · Teil 1 — نص 1 من 1 — مدونة عن أول شهر في تدريب عملي",
    instruction_ar:
      "اقرأ النص ثم قرّر لكل جملة: صح (Richtig) أم خطأ (Falsch). النص تدريب مكتوب على نمط الامتحان، لا نص جوته الرسمي.",
    passage: `Mein erster Monat als Praktikant in Hamburg

Hallo zusammen! Ich heiße Omar, bin 24 Jahre alt und studiere Maschinenbau in Alexandria. Seit vier Wochen mache ich ein Praktikum in einer Firma in Hamburg. Ich wollte unbedingt ins Ausland, weil ich mein Deutsch verbessern und sehen wollte, wie ein deutsches Team arbeitet.

Am ersten Tag war ich sehr nervös. Meine Chefin hat mich aber freundlich empfangen und mir alles gezeigt: meinen Schreibtisch, die Küche, den Drucker. Danach hat sie mich zu einem Team-Meeting mitgenommen, und ich habe fast nichts verstanden, weil alle sehr schnell gesprochen haben.

Inzwischen ist es besser. Ich arbeite von neun bis siebzehn Uhr, und meine Aufgaben sind klar: Ich prüfe die Daten von neuen Bauteilen und schreibe kurze Berichte. Zweimal pro Woche gehe ich nach der Arbeit in einen Deutschkurs an der Volkshochschule. Das kostet mich 120 Euro im Monat, aber es hilft mir sehr.

Was mir am meisten geholfen hat, war die Mittagspause. Dort sitzen alle zusammen, und ich höre einfach zu und frage nach, wenn ich ein Wort nicht kenne. Niemand lacht, wenn ich einen Fehler mache.

Am Wochenende fahre ich meistens mit dem Rad an die Elbe. Hamburg ist teuer, aber ich wohne in einer WG mit zwei Studenten, und das ist bezahlbar. Ich kann das Praktikum jedem empfehlen.`,
    questions: [
      {
        id: "m2-b1t1-q1",
        text: "1. Omar macht das Praktikum, weil er sein Deutsch verbessern will.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — هو نفسه يقول إنه يريد تحسين ألمانيته ومشاهدة عمل الفريق الألماني.",
      },
      {
        id: "m2-b1t1-q2",
        text: "2. Am ersten Tag hat Omar im Meeting alles verstanden.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — يقول إنه لم يفهم شيئًا تقريبًا لأن الجميع كان يتحدث بسرعة.",
      },
      {
        id: "m2-b1t1-q3",
        text: "3. Der Deutschkurs kostet Omar 120 Euro pro Monat.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — النص يقول: Das kostet mich 120 Euro im Monat.",
      },
      {
        id: "m2-b1t1-q4",
        text: "4. Omar geht jeden Tag nach der Arbeit in den Deutschkurs.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — يذهب مرتين في الأسبوع فقط (zweimal pro Woche).",
      },
      {
        id: "m2-b1t1-q5",
        text: "5. Omar wohnt allein in einer Wohnung.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 1,
        explanation_ar: "خطأ — ساكن في شقة مشتركة (WG) مع طالبين.",
      },
      {
        id: "m2-b1t1-q6",
        text: "6. Omar empfiehlt das Praktikum weiter.",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "صح — في آخر النص يقول إنه يوصي أي شخص بهذا التدريب.",
      },
    ],
  },
  {
    id: "m2-b1-teil2",
    level: "B1",
    part: 2,
    title: "B1 · Teil 2 — نص 1 من 1 — إعلانان: دورة لغة ونادي رياضي",
    instruction_ar:
      "اقرأ الإعلانين واختر الإجابة الصحيحة لكل سؤال. النصان تدريب على نمط الامتحان.",
    passage: `Anzeige A — Sprachschule Nordwind

Sie wollen Deutsch lernen, aber Ihre Arbeit lässt keine festen Termine zu? Bei uns können Sie flexibel lernen: Sie buchen zehn Stunden und entscheiden selbst, wann Sie kommen. Unsere Kurse laufen montags bis freitags von acht bis zwanzig Uhr, samstags bis dreizehn Uhr. Jede Stunde dauert 45 Minuten. Ein Einstufungstest ist kostenlos und dauert etwa 20 Minuten. Prüfungsvorbereitung für B1 und B2 bieten wir als Blockkurs an: vier Wochen, jeden Abend drei Stunden, Preis 390 Euro.

Anzeige B — Sportverein Elbufer

Neu bei uns: das Kurzmitglied. Wer wenig Zeit hat, zahlt nur 15 Euro im Monat und darf dienstags und donnerstags von sechs bis acht Uhr ins Fitnessstudio. Alle anderen Angebote – Kurse, Sauna, Schwimmbad – sind im Kurzmitglied nicht enthalten. Für Schüler und Studenten gibt es 20 Prozent Rabatt auf den normalen Beitrag von 32 Euro. Das Probetraining ist immer kostenlos, auch am Wochenende. Bitte bringen Sie zum Probetraining Hallenschuhe mit.`,
    questions: [
      {
        id: "m2-b1t2-q1",
        text: "7. Was können die Lernenden bei der Sprachschule selbst entscheiden?",
        options: ["a) wann sie zum Unterricht kommen", "b) wie viel sie pro Stunde zahlen", "c) welche Lehrkraft sie bekommen"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الإعلان يقول إنك أنت من يحدد الموعد بعد حجز عشر ساعات.",
      },
      {
        id: "m2-b1t2-q2",
        text: "8. Wie lange dauert eine Stunde bei Nordwind?",
        options: ["a) 30 Minuten", "b) 45 Minuten", "c) 60 Minuten"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — مكتوب إن كل حصة ٤٥ دقيقة.",
      },
      {
        id: "m2-b1t2-q3",
        text: "9. Was kostet der Prüfungsvorbereitungskurs?",
        options: ["a) 290 Euro", "b) 390 Euro", "c) 450 Euro"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — البلوك دورة ٤ أسابيع بـ٣٩٠ يورو.",
      },
      {
        id: "m2-b1t2-q4",
        text: "10. Was ist im Kurzmitglied enthalten?",
        options: [
          "a) das Fitnessstudio am Dienstag und Donnerstag",
          "b) alle Kurse und die Sauna",
          "c) das Schwimmbad",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — العضوية المختصرة فيها الصالة الرياضية يوم الثلاثاء والخميس فقط، من غير ساونا ولا حمام سباحة.",
      },
      {
        id: "m2-b1t2-q5",
        text: "11. Was muss man zum Probetraining mitbringen?",
        options: ["a) Hallenschuhe", "b) ein eigenes Handtuch", "c) einen Mitgliedsausweis"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الإعلان طالب صريح بإحضار حذاء داخلي للتمرين التجريبي.",
      },
      {
        id: "m2-b1t2-q6",
        text: "12. Wie viel Rabatt bekommen Schüler und Studenten beim Sportverein?",
        options: ["a) 10 Prozent", "b) 20 Prozent", "c) 30 Prozent"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — ٢٠٪ خصم على الاشتراك العادي ٣٢ يورو.",
      },
    ],
  },
  {
    id: "m2-b1-teil3",
    level: "B1",
    part: 3,
    title: "B1 · Teil 3 — نص 1 من 1 — مواقف وإعلانات",
    instruction_ar:
      "لكل موقف اختار الإعلان المناسب. الإعلانات تدريب على نمط الامتحان.",
    passage: `a) Fahrradwerkstatt „Zwei Räder“: Reparatur in 24 Stunden, Öffnungszeiten Mo–Fr 10–18 Uhr, Samstag 10–14 Uhr. Wir verkaufen auch gebrauchte Räder mit einem Jahr Garantie.

b) Kino „Lichtblick“: Jeden Mittwoch Kinotag – alle Filme für 6 Euro. Reservierung online oder an der Kasse. Für Kinder unter 12 Jahren nur mit einem Erwachsenen.

c) Stadtbibliothek: Ausweise für 12 Euro pro Jahr. Bücher, Filme und Zeitungen. Leseabend jeden ersten Donnerstag im Monat, Eintritt frei.

d) Schwimmhalle Süd: Frühschwimmen Dienstag und Donnerstag ab 6.30 Uhr. Einzelkarte 5,50 Euro, Zehnerkarte 45 Euro. Kinder bis 6 Jahre frei.

e) Reisebüro „Fernweh“: Zugtickets und Flüge, auch kurzfristig. Beratung ohne Termin, Mo–Sa 9–19 Uhr. Wir buchen keine Hotels.

f) Tierheim Waldblick: Sucht Freiwillige für Spaziergänge mit Hunden, immer samstags von 9 bis 12 Uhr. Keine Vorkenntnisse nötig.

g) Nachbarschaftshaus: Deutsch-Konversationsabend jeden Freitag um 19 Uhr, kostenlos, ohne Anmeldung. Muttersprachler sind willkommen.

h) Möbelhaus „Eiche“: Lieferung und Aufbau von Möbeln, auch am Wochenende. Preis ab 39 Euro. Umtausch innerhalb von 30 Tagen mit Kassenbon.

i) Bäckerei Krume: Backkurs für Anfänger am Samstag von 14 bis 17 Uhr, 25 Euro inklusive Zutaten. Anmeldung nur in der Filiale, höchstens acht Plätze.

j) Fahrradverleih am See: Räder ab 12 Euro pro Tag, letzte Ausleihe um 18 Uhr. Bei Regen kann kostenlos storniert werden; Helme sind im Preis enthalten.

i) Bäckerei Krume: Backkurs für Anfänger am Samstag von 14 bis 17 Uhr, 25 Euro inklusive Zutaten. Anmeldung nur in der Filiale, höchstens acht Plätze.

j) Fahrradverleih am See: Räder ab 12 Euro pro Tag, letzte Ausleihe um 18 Uhr. Bei Regen kann kostenlos storniert werden; Helme sind im Preis enthalten.`,
    questions: [
      {
        id: "m2-b1t3-q1",
        text: "13. Sie möchten am Wochenende Ihr Fahrrad reparieren lassen.",
        options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — ورشة الدراجات تفتح السبت من ١٠ لـ٢.",
      },
      {
        id: "m2-b1t3-q2",
        text: "14. Sie wollen jeden Freitag kostenlos Deutsch sprechen.",
        options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"],
        correctIndex: 6,
        explanation_ar: "الإجابة (g) — بيت الجيران فيه أمسية محادثة ألمانية كل جمعة مجانًا دون تسجيل.",
      },
      {
        id: "m2-b1t3-q3",
        text: "15. Sie suchen eine günstige Möglichkeit, morgens vor der Arbeit zu schwimmen.",
        options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — السباحة الصباحية يوم الثلاثاء والخميس من 6:30.",
      },
      {
        id: "m2-b1t3-q4",
        text: "16. Sie möchten am Samstag mit Hunden spazieren gehen und haben keine Erfahrung.",
        options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"],
        correctIndex: 5,
        explanation_ar: "الإجابة (f) — ملجأ الحيوانات يطلب متطوعين السبت، ومن غير خبرة سابقة.",
      },
      {
        id: "m2-b1t3-q5",
        text: "17. Sie möchten ein gebrauchtes Fahrrad mit Garantie kaufen.",
        options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الورشة تبيع عجل مستعمل بضمان سنة.",
      },
      {
        id: "m2-b1t3-q6",
        text: "18. Sie brauchen kurzfristig eine Zugfahrkarte.",
        options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"],
        correctIndex: 4,
        explanation_ar: "الإجابة (e) — مكتب السفر يبيع تذاكر قطارات وطيران حتى في آخر لحظة.",
      },
      {
        id: "m2-b1t3-q7",
        text: "19. Sie möchten mit Ihrer achtjährigen Tochter einen Film sehen.",
        options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — السينما تقبل الأطفال تحت ١٢ سنة مع شخص بالغ.",
      },
    ],
  },
  {
    id: "m2-b1-teil4",
    level: "B1",
    part: 4,
    title: "B1 · Teil 4 — نص 1 من 1 — تعليقات عن الهاتف في المدرسة",
    instruction_ar:
      "اقرأ التعليقات ثم اقرر لكل جملة: هل رأي صاحب التعليق مطابق للجملة (Ja) أم مخالف لها (Nein)؟",
    passage: `a) Sibel: Handys gehören nicht in die Schule. In der Pause sehe ich nur Köpfe, die auf Bildschirme schauen. Früher haben wir Fußball gespielt oder Karten. Man kann den Eltern ja eine Nummer im Sekretariat geben, dann ist jeder erreichbar.

b) Karim: Ich verstehe die Aufregung nicht. Mein Sohn nutzt sein Handy im Unterricht für Wörterbücher und für Aufgaben. Verbote lösen kein Problem, sie verschieben es nur. Besser wäre: klare Regeln und ein Fach „Medien“.

c) Frau Otto (Lehrerin): Ich habe jeden Tag 30 Schüler. Wenn jeder in der Tasche ein Gerät hat, kann ich nicht kontrollieren, was passiert. In meinen Stunden sammle ich die Handys am Anfang ein, und es funktioniert gut.

d) Jonas (15): Wir brauchen das Handy für den Bus und für Nachrichten von zu Hause. Wenn die Schule es verbietet, nehmen wir es trotzdem mit, nur heimlich. Das ist doch keine Lösung.`,
    questions: [
      {
        id: "m2-b1t4-q1",
        text: "20. Sibel ist dagegen, dass Schüler Handys in der Schule haben.",
        options: ["Ja", "Nein"], optionsAr: ["رأيه مطابق للجملة", "رأيه مخالف للجملة"],
        correctIndex: 0,
        explanation_ar: "الإجابة (Ja) — سيبيل تقول إن الهاتف ليس ملك المدرسة وتشتكي من أن الجميع ينظرون إلى الشاشات.",
      },
      {
        id: "m2-b1t4-q2",
        text: "21. Karim findet ein Verbot sinnvoll.",
        options: ["Ja", "Nein"], optionsAr: ["رأيه مطابق للجملة", "رأيه مخالف للجملة"],
        correctIndex: 1,
        explanation_ar: "الإجابة (Nein) — كريم يرى أن المنع ليس حلًا، ويطالب بقواعد واضحة ومادة للميديا.",
      },
      {
        id: "m2-b1t4-q3",
        text: "22. Frau Otto sammelt die Handys am Stundenanfang ein.",
        options: ["Ja", "Nein"], optionsAr: ["رأيه مطابق للجملة", "رأيه مخالف للجملة"],
        correctIndex: 0,
        explanation_ar: "الإجابة (Ja) — هي تجمع الأجهزة في أول الحصة، وتقول إن ذلك يسير جيدًا.",
      },
      {
        id: "m2-b1t4-q4",
        text: "23. Jonas findet ein Verbot praktisch.",
        options: ["Ja", "Nein"], optionsAr: ["رأيه مطابق للجملة", "رأيه مخالف للجملة"],
        correctIndex: 1,
        explanation_ar: "الإجابة (Nein) — يوناس يقول إن الطلاب سيبقون يحضرونه سرًا، فليس حلًا.",
      },
      {
        id: "m2-b1t4-q5",
        text: "24. Karim möchte klare Regeln und ein Schulfach „Medien“.",
        options: ["Ja", "Nein"], optionsAr: ["رأيه مطابق للجملة", "رأيه مخالف للجملة"],
        correctIndex: 0,
        explanation_ar: "الإجابة (Ja) — كريم يطالب بقواعد واضحة ومادة للميديا بدل المنع.",
      },
      {
        id: "m2-b1t4-q6",
        text: "25. Jonas meint, ein Verbot würde nichts ändern.",
        options: ["Ja", "Nein"], optionsAr: ["رأيه مطابق للجملة", "رأيه مخالف للجملة"],
        correctIndex: 0,
        explanation_ar: "الإجابة (Ja) — يوناس يقول إن الطلاب سيكملون إحضار الهاتف سرًا.",
      },
      {
        id: "m2-b1t4-q7",
        text: "26. Sibel findet, dass Handys im Unterricht als Wörterbuch nützlich sind.",
        options: ["Ja", "Nein"], optionsAr: ["رأيه مطابق للجملة", "رأيه مخالف للجملة"],
        correctIndex: 1,
        explanation_ar: "الإجابة (Nein) — هذا الرأي لكريم لا لسيبيل؛ هي تريد منع الهاتف في المدرسة.",
      },
    ],
  },
  {
    id: "m2-b1-teil5",
    level: "B1",
    part: 5,
    title: "B1 · Teil 5 — نص 1 من 1 — لائحة نادي رياضي",
    instruction_ar:
      "اقرأ اللائحة واختر الإجابة الصحيحة لكل سؤال. اللائحة تدريب على نمط الامتحان.",
    passage: `Hausordnung des Sportvereins Elbufer

§ 1 Öffnungszeiten: Das Studio ist montags bis freitags von 6 bis 23 Uhr geöffnet, am Wochenende von 8 bis 20 Uhr. An Feiertagen bleibt das Studio geschlossen.

§ 2 Mitgliedsbeitrag: Der Beitrag wird am ersten Werktag jedes Monats abgebucht. Bei Kündigung gilt eine Frist von drei Monaten zum Monatsende. Eine Kündigung per E-Mail ist nicht gültig; bitte nutzen Sie das Formular am Empfang.

§ 3 Gäste: Mitglieder dürfen pro Monat zweimal einen Gast mitbringen. Der Gast zahlt 8 Euro und muss sich am Empfang mit einem Ausweis anmelden. Gäste unter 18 Jahren brauchen eine schriftliche Erlaubnis der Eltern.

§ 4 Handtücher und Kleidung: In den Kursräumen ist ein Handtuch Pflicht. Straßenschuhe sind im Trainingsbereich nicht erlaubt.

§ 5 Verlust: Für verlorene Gegenstände übernimmt der Verein keine Haftung. Für Spinde im Umkleideraum können Sie ein Schloss am Empfang kaufen (5 Euro).`,
    questions: [
      {
        id: "m2-b1t5-q1",
        text: "27. Wie lange ist das Studio am Wochenende geöffnet?",
        options: ["a) von 6 bis 23 Uhr", "b) von 8 bis 20 Uhr", "c) von 9 bis 18 Uhr"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — عطلة نهاية الأسبوع من الثامنة صباحًا حتى الثامنة ليلًا.",
      },
      {
        id: "m2-b1t5-q2",
        text: "28. Wie kann man kündigen?",
        options: [
          "a) mit einer E-Mail",
          "b) mit dem Formular am Empfang",
          "c) mündlich am Telefon",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — اللائحة تقول إن البريد الإلكتروني غير صالح، ويلزم استمارة الاستقبال.",
      },
      {
        id: "m2-b1t5-q3",
        text: "29. Wie oft darf ein Mitglied einen Gast mitbringen?",
        options: ["a) zweimal pro Monat", "b) einmal pro Woche", "c) jeden Tag"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — مرتين في الشهر، والضيف يدفع ٨ يورو.",
      },
      {
        id: "m2-b1t5-q4",
        text: "30. Was braucht ein Gast unter 18 Jahren?",
        options: [
          "a) ein eigenes Handtuch",
          "b) eine schriftliche Erlaubnis der Eltern",
          "c) ein Schloss für den Spind",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — لازم موافقة مكتوبة من الأهل للضيف تحت ١٨.",
      },
    ],
  },
];
