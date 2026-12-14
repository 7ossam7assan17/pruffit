// Model 2 reading paper for B2, five parts, written for PrüfFit in the exam
// structure. Nothing repeats model 1.
import type { ReadingPart } from "./lesen-data";

export const READING_TESTS_2_B2: ReadingPart[] = [
  {
    id: "m2-b2-teil1",
    level: "B2",
    part: 1,
    title: "B2 · Teil 1 — نص 1 من 1 — منتدى: الحياة بدون هاتف ذكي",
    instruction_ar:
      "اقرأ آراء الأشخاص a إلى d، وحدد الشخص الذي تنطبق عليه كل جملة. الشخص ممكن يتكرر. النص تدريب على نمط الامتحان.",
    passage: `a) Miriam: Ich habe mein Smartphone vor einem Jahr abgeschafft, und ich bereue es nicht. Am Anfang war es seltsam, ohne Karten-App durch eine fremde Stadt zu laufen. Aber ich habe gelernt, Leute zu fragen, und das ist oft netter als jede App. Was mir fehlt, ist die Musik auf dem Weg zur Arbeit. Dafür schlafe ich besser, weil ich abends nicht mehr durch Nachrichten scrolle.

b) Tobias: Ohne Smartphone könnte ich meinen Job nicht machen. Ich bin Krankenpfleger, und der Dienstplan ändert sich ständig. Wer da nicht erreichbar ist, macht das Leben für alle anderen schwerer. Ich verstehe die Leute, die weniger Zeit am Bildschirm wollen, aber ich glaube, das Problem ist nicht das Gerät, sondern die Erwartung, dass man immer antwortet.

c) Anna: Ich habe zwei Kinder, und wir haben zu Hause klare Regeln: kein Handy am Esstisch, keins im Schlafzimmer. Meine Tochter ist dreizehn und hat ein Gerät, aber nur mit Vertrag. Sie hat sich verpflichtet, es abends in der Küche zu lassen. Das klappt erstaunlich gut, und wir streiten viel weniger als meine Freundinnen mit ihren Kindern.

d) Pedro: Ich lebe seit zwei Jahren in Deutschland und musste eine neue Sprache lernen. Ohne Smartphone wäre das kaum möglich gewesen: Wörterbuch, Podcasts, Übersetzer. Für mich ist das Gerät ein Werkzeug, das mir Chancen gegeben hat. Ich finde es ungerecht, dass Leute mit einem guten Leben sagen, man solle es weglassen.

Aussagen:
1. Diese Person hat das Gerät ganz aufgegeben.
2. Diese Person braucht es beruflich, weil sich Pläne kurzfristig ändern.
3. Diese Person hat in der Familie Regeln für die Nutzung aufgestellt.
4. Diese Person nutzt es vor allem zum Lernen einer Sprache.
5. Diese Person vermisst eine Funktion des Geräts.
6. Diese Person findet es unfair, dass Menschen mit einem guten Leben zum Verzicht raten.
7. Diese Person sagt, dass die Regeln zu Hause besser funktionieren als in anderen Familien.
8. Diese Person schläft besser, seit sie das Gerät nicht mehr nutzt.
9. Diese Person meint, das Problem sei nicht das Gerät, sondern die Erwartung, immer erreichbar zu sein.`,
    questions: [
      {
        id: "m2-b2t1-q1",
        text: "1. Diese Person hat das Gerät ganz aufgegeben.",
        options: ["a", "b", "c", "d"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — ميريام بتقول إنها استغنت عن الموبايل من سنة ومندمانة.",
      },
      {
        id: "m2-b2t1-q2",
        text: "2. Diese Person braucht es beruflich, weil sich Pläne kurzfristig ändern.",
        options: ["a", "b", "c", "d"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — توبياس ممرض وجدول الشغل بيتغير دايمًا، فلازم يكون متاح.",
      },
      {
        id: "m2-b2t1-q3",
        text: "3. Diese Person hat in der Familie Regeln für die Nutzung aufgestellt.",
        options: ["a", "b", "c", "d"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — آنا حطت قواعد في البيت (مفيش موبايل على السفرة ولا في أوضة النوم).",
      },
      {
        id: "m2-b2t1-q4",
        text: "4. Diese Person nutzt es vor allem zum Lernen einer Sprache.",
        options: ["a", "b", "c", "d"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — بيدرو استخدمه في تعلم الألماني: قاموس وبودكاست ومترجم.",
      },
      {
        id: "m2-b2t1-q5",
        text: "5. Diese Person vermisst eine Funktion des Geräts.",
        options: ["a", "b", "c", "d"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — ميريام بتقول اللي بيوحشها هو الموسيقى في الطريق للشغل.",
      },
      {
        id: "m2-b2t1-q6",
        text: "6. Diese Person findet es unfair, dass Menschen mit einem guten Leben zum Verzicht raten.",
        options: ["a", "b", "c", "d"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — بيدرو شايف إن اللي عايشين مرتاحين مش من حقهم يقولوا للناس استغنوا عنه.",
      },
      {
        id: "m2-b2t1-q7",
        text: "7. Diese Person sagt, dass die Regeln zu Hause besser funktionieren als in anderen Familien.",
        options: ["a", "b", "c", "d"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — آنا بتقول إنهم بيتخانقوا أقل بكتير من صاحباتها.",
      },
      {
        id: "m2-b2t1-q8",
        text: "8. Diese Person schläft besser, seit sie das Gerät nicht mehr nutzt.",
        options: ["a", "b", "c", "d"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — ميريام بتنام أحسن لأنها مبقتش تفضل تتفرج على الرسايل بالليل.",
      },
      {
        id: "m2-b2t1-q9",
        text: "9. Diese Person meint, das Problem sei nicht das Gerät, sondern die Erwartung, immer erreichbar zu sein.",
        options: ["a", "b", "c", "d"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — توبياس بيقول المشكلة مش في الجهاز لكن في توقع إنك ترد دايمًا.",
      },
    ],
  },
  {
    id: "m2-b2-teil2",
    level: "B2",
    part: 2,
    title: "B2 · Teil 2 — نص 1 من 1 — مقال عن الدراسة في الخارج",
    instruction_ar: "اقرأ المقال ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال.",
    passage: `Ein Jahr im Ausland: Was wirklich bleibt

Wer ein Auslandssemester plant, denkt an Sprache, Reisen und neue Freunde. Die Wirklichkeit beginnt mit Papieren: Anmeldung, Versicherung, Aufenthaltstitel. Viele unterschätzen, wie viel Zeit das kostet. An der Universität Bergen, die jedes Jahr rund 400 Austauschstudierende aufnimmt, beschreibt die Koordinatorin die häufigste Schwierigkeit nicht als Sprachproblem, sondern als Wohnungsproblem: In der Stadt gibt es zu wenige Zimmer, und wer erst im August ankommt, wohnt oft wochenlang im Hostel.

Auch im Studium selbst überrascht die Struktur. In Deutschland und Norwegen muss man Kurse selbst wählen und Fristen selbst beachten. Wer aus einem System kommt, in dem alles vorgegeben wird, ist im ersten Semester oft überfordert. Die Universität bietet deshalb seit zwei Jahren ein Mentorprogramm: Erfahrene Studierende helfen den Neuen in den ersten Wochen.

Was bleibt am Ende? Eine Untersuchung unter Rückkehrerinnen und Rückkehrern zeigt: Die fachlichen Kenntnisse sind wichtig, aber der größte Gewinn ist die Fähigkeit, mit Unsicherheit umzugehen. Wer ein Semester allein in einem fremden Land organisiert hat, fürchtet sich später weniger vor neuen Aufgaben.`,
    questions: [
      {
        id: "m2-b2t2-q1",
        text: "1. Was ist laut der Koordinatorin das größte Problem für neue Austauschstudierende?",
        options: ["a) die Sprache", "b) ein Zimmer zu finden", "c) die Anmeldung an der Universität"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — قالت إن المشكلة الأساسية السكن مش اللغة.",
      },
      {
        id: "m2-b2t2-q2",
        text: "2. Warum sind manche im ersten Semester überfordert?",
        options: [
          "a) weil sie Kurse und Fristen selbst organisieren müssen",
          "b) weil die Kurse zu schwer sind",
          "c) weil es keine Mentorinnen gibt",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — النظام بيسيب اختيار الكورسات والمواعيد على الطالب نفسه.",
      },
      {
        id: "m2-b2t2-q3",
        text: "3. Was ist laut der Untersuchung der größte Gewinn?",
        options: [
          "a) die fachlichen Kenntnisse",
          "b) die Sprachkenntnisse",
          "c) der Umgang mit Unsicherheit",
        ],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — الدراسة قالت إن أهم مكسب هو القدرة على التعامل مع عدم اليقين.",
      },
      {
        id: "m2-b2t2-q4",
        text: "4. Wie viele Austauschstudierende nimmt die Universität Bergen jedes Jahr auf?",
        options: ["a) rund 200", "b) rund 400", "c) rund 600"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — النص بيقول rund 400 Austauschstudierende.",
      },
      {
        id: "m2-b2t2-q5",
        text: "5. Wo wohnen viele Studierende, die erst im August ankommen?",
        options: ["a) im Hostel", "b) bei Gastfamilien", "c) im Studentenwohnheim"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — لأن الشقق قليلة، بيفضلوا في الهوستل أسابيع.",
      },
      {
        id: "m2-b2t2-q6",
        text: "6. Seit wann gibt es das Mentorprogramm?",
        options: ["a) seit einem Jahr", "b) seit zwei Jahren", "c) seit fünf Jahren"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — seit zwei Jahren.",
      },
    ],
  },
  {
    id: "m2-b2-teil3",
    level: "B2",
    part: 3,
    title: "B2 · Teil 3 — نص 1 من 1 — مقال: أشجار المدينة والحرارة",
    instruction_ar: "اقرأ مقال الجريدة واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال.",
    passage: `Warum Städte Bäume brauchen – und sie trotzdem fällen

In Hitzesommern wird der Unterschied deutlich: In einer Straße mit alten Bäumen ist es am Nachmittag bis zu fünf Grad kühler als in einer Straße ohne. Bäume verdunsten Wasser und werfen Schatten; beides senkt die Temperatur. Für Städte, in denen immer mehr Menschen leben, ist das kein Schönheitsdetail, sondern Gesundheitsvorsorge: Hitze belastet vor allem ältere Menschen und kleine Kinder.

Trotzdem werden in vielen Städten jedes Jahr mehr Bäume gefällt als gepflanzt. Die Gründe sind selten böswillig. Alte Bäume haben Wurzeln, die Gehwege und Leitungen heben; eine Sanierung der Straße kostet dann schnell ein Vielfaches. Manche Bäume sind krank und drohen umzustürzen. Und bei Bauprojekten ist der Platz knapp.

Fachleute schlagen deshalb einen anderen Weg vor: nicht jeden Baum retten, aber jeden Verlust ausgleichen – und zwar am selben Ort. Eine junge Eiche ersetzt eine alte Platane nicht sofort; sie braucht Jahrzehnte, bis sie Schatten wirft. Genau diese Zeit fehlt in den Quartieren, die schon heute am heißesten sind.`,
    questions: [
      {
        id: "m2-b2t3-q1",
        text: "1. Warum sind Bäume laut dem Text wichtig für die Gesundheit?",
        options: [
          "a) weil sie Wasser speichern",
          "b) weil sie die Temperatur senken",
          "c) weil sie die Luft reinigen",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — المقال بيربط بين الشجر ودرجة الحرارة: الظل والتبخير بيقللوها لحد ٥ درجات.",
      },
      {
        id: "m2-b2t3-q2",
        text: "2. Warum werden trotzdem Bäume gefällt?",
        options: [
          "a) weil die Stadt kein Geld für Pflege hat und Wurzeln Leitungen beschädigen",
          "b) weil die Bürger es fordern",
          "c) weil Bäume zu viel Wasser brauchen",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الجذور بتضر الأرصفة والمواسير، وإصلاح الشارع بيبقى مكلف، وفيه كمان أشجار مريضة وضيق مساحة.",
      },
      {
        id: "m2-b2t3-q3",
        text: "3. Was schlagen die Fachleute vor?",
        options: [
          "a) jeden Baum zu retten",
          "b) jeden Verlust am selben Ort auszugleichen",
          "c) Bäume nur in Parks zu pflanzen",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — مش إنقاذ كل شجرة، لكن تعويض كل شجرة بتتشال في نفس المكان.",
      },
      {
        id: "m2-b2t3-q4",
        text: "4. Um wie viel kühler ist eine Straße mit alten Bäumen?",
        options: ["a) bis zu zwei Grad", "b) bis zu fünf Grad", "c) bis zu zehn Grad"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — لحد ٥ درجات أقل بعد الضهر.",
      },
      {
        id: "m2-b2t3-q5",
        text: "5. Welche Gruppen leiden laut Text besonders unter Hitze?",
        options: ["a) ältere Menschen und kleine Kinder", "b) Studenten", "c) Autofahrer"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الحرارة بتتعب كبار السن والأطفال الصغار أكتر.",
      },
      {
        id: "m2-b2t3-q6",
        text: "6. Wie lange dauert es, bis eine junge Eiche Schatten wirft?",
        options: ["a) wenige Jahre", "b) Jahrzehnte", "c) ein Jahr"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — محتاجة عشرات السنين، والوقت ده هو اللي ناقص في الأحياء الأكثر حرّاً.",
      },
    ],
  },
  {
    id: "m2-b2-teil4",
    level: "B2",
    part: 4,
    title: "B2 · Teil 4 — نص 1 من 1 — آراء: تقصير سنوات الدراسة",
    instruction_ar:
      "اقرأ الآراء من a إلى e، وحدد الرأي المناسب لكل عنوان. رأي واحد مش مستخدم.",
    passage: `a) Ich habe selbst in zwölf Jahren Abitur gemacht und später in einem dreizehnjährigen System studiert. Der Unterschied lag nicht im Wissen, sondern im Tempo. Wer ein Jahr mehr hat, kann ein Fach, das ihm schwerfällt, wirklich lernen, statt es nur zu überstehen. (Katrin, Jena)

b) Unsere Firma stellt jedes Jahr Auszubildende ein. Mit dreizehn Jahren Schule kommen sie mit neunzehn, und das ist ein gutes Alter: Sie sind reifer, können besser planen und brechen seltener ab. Wer mit siebzehn anfängt, braucht oft länger. (Herr Adeyemi, Personalchef)

c) Die Debatte ist doch scheinheilig. Niemand sagt, was in dem zusätzlichen Jahr passieren soll. Meine Kinder hatten in der Oberstufe Nachmittagsunterricht bis sechzehn Uhr und trotzdem Freizeit. Es geht nicht um Jahre, es geht um die Qualität des Unterrichts. (Sabine, Bremen)

d) Ich war mit siebzehn fertig und bin sofort ins Ausland gegangen. Das war die beste Entscheidung meines Lebens: Ich habe ein Jahr gearbeitet, eine Sprache gelernt und erst danach studiert. Ohne das frühe Ende hätte ich das nie gemacht. (Yusuf, Hamburg)

e) Was oft vergessen wird: Das zusätzliche Jahr kostet die Eltern Geld und den Staat Geld, und die Betroffenen verlieren ein Jahr Gehalt. Wenn das Ergebnis nur ein bisschen mehr Freizeit ist, ist das ein teurer Kompromiss. (Markus, Leipzig)`,
    questions: [
      {
        id: "m2-b2t4-q1",
        text: "1. Mit mehr Zeit kann man ein schwieriges Fach wirklich lernen.",
        options: ["a", "b", "c", "d", "e"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — كاترين بتقول إن الفرق مش في المعرفة لكن في السرعة، والسنة الزيادة بتخليك تتعلم بجد.",
      },
      {
        id: "m2-b2t4-q2",
        text: "2. Ältere Auszubildende brechen die Ausbildung seltener ab.",
        options: ["a", "b", "c", "d", "e"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — مدير التوظيف بيقول إن اللي بيبدأوا في ١٩ بيكونوا أنضج وبيعملوا استمرارية أكتر.",
      },
      {
        id: "m2-b2t4-q3",
        text: "3. Es kommt nicht auf die Zahl der Jahre, sondern auf den Unterricht an.",
        options: ["a", "b", "c", "d", "e"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — سابينه بتقول النقاش مش عن السنوات لكن عن جودة التدريس.",
      },
      {
        id: "m2-b2t4-q4",
        text: "4. Ein früher Abschluss hat mir ein Jahr im Ausland ermöglicht.",
        options: ["a", "b", "c", "d", "e"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — يوسف خلص في ١٧ وسافر واشتغل واتعلم لغة قبل الجامعة.",
      },
      {
        id: "m2-b2t4-q5",
        text: "5. Das zusätzliche Jahr kostet Geld und ein Jahr Gehalt.",
        options: ["a", "b", "c", "d", "e"],
        correctIndex: 4,
        explanation_ar: "الإجابة (e) — ماركوس بيتكلم عن التكلفة على الأهل والدولة وفقدان سنة دخل.",
      },
    ],
  },
  {
    id: "m2-b2-teil5",
    level: "B2",
    part: 5,
    title: "B2 · Teil 5 — نص 1 من 1 — لائحة سكن مشترك",
    instruction_ar:
      "اقرأ بنود لائحة المبنى واختار العنوان المناسب لكل بند من العناوين a إلى h. أربع عناوين مش هتستخدم.",
    passage: `Inhaltsverzeichnis der Hausordnung

a) Ruhezeiten
b) Mülltrennung und Entsorgung
c) Fahrräder und Keller
d) Renovierung bei Auszug
e) Haustiere
f) Besuch und Übernachtung
g) Waschmaschine und Trockner
h) Schlüssel und Zugang

§ 8 Zwischen 22 und 7 Uhr sowie sonntags ganztägig ist die Lautstärke im Haus so zu halten, dass niemand gestört wird. Musikinstrumente dürfen in dieser Zeit nicht gespielt werden.

§ 9 Gäste dürfen bis zu drei Nächte bleiben. Längerer Besuch ist der Verwaltung vorher zu melden. Jede Person, die länger als zwei Wochen im Haus wohnt, muss im Mietvertrag stehen.

§ 10 Die Waschküche im Erdgeschoss ist von 6 bis 22 Uhr geöffnet. Die Nutzung wird über ein Buch am Eingang geregelt; wer nicht eingetragen ist, darf die Geräte nicht benutzen.

§ 11 Beim Auszug ist die Wohnung gestrichen und besenrein zu übergeben. Kleinere Schäden, die durch normale Nutzung entstanden sind, müssen nicht ersetzt werden.`,
    questions: [
      {
        id: "m2-b2t5-q1",
        text: "26. § 8",
        options: ["a", "b", "c", "d", "e", "f", "g", "h"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — البند عن أوقات الهدوء من ١٠ لـ٧ والأحد، وده Ruhezeiten.",
      },
      {
        id: "m2-b2t5-q2",
        text: "27. § 9",
        options: ["a", "b", "c", "d", "e", "f", "g", "h"],
        correctIndex: 5,
        explanation_ar: "الإجابة (f) — البند عن الزوار والمبيت، وده Besuch und Übernachtung.",
      },
      {
        id: "m2-b2t5-q3",
        text: "28. § 10",
        options: ["a", "b", "c", "d", "e", "f", "g", "h"],
        correctIndex: 6,
        explanation_ar: "الإجابة (g) — البند عن غرفة الغسيل والمواعيد والدفتر، وده Waschmaschine und Trockner.",
      },
      {
        id: "m2-b2t5-q4",
        text: "29. § 11",
        options: ["a", "b", "c", "d", "e", "f", "g", "h"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — البند عن حالة الشقة عند الخروج والدهان، وده Renovierung bei Auszug.",
      },
    ],
  },
];
