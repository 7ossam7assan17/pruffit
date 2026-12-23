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
        options: ["a) Miriam", "b) Tobias", "c) Anna", "d) Pedro"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — ميريام تقول إنها استغنت عن الهاتف منذ سنة وليست نادمة.",
      },
      {
        id: "m2-b2t1-q2",
        text: "2. Diese Person braucht es beruflich, weil sich Pläne kurzfristig ändern.",
        options: ["a) Miriam", "b) Tobias", "c) Anna", "d) Pedro"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — توبياس ممرض وجدول العمل يتغير دايمًا، فلازم يكون متاح.",
      },
      {
        id: "m2-b2t1-q3",
        text: "3. Diese Person hat in der Familie Regeln für die Nutzung aufgestellt.",
        options: ["a) Miriam", "b) Tobias", "c) Anna", "d) Pedro"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — آنا وضعت قواعد في البيت (لا هاتف على المائدة ولا في غرفة النوم).",
      },
      {
        id: "m2-b2t1-q4",
        text: "4. Diese Person nutzt es vor allem zum Lernen einer Sprache.",
        options: ["a) Miriam", "b) Tobias", "c) Anna", "d) Pedro"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — بيدرو استخدمه في تعلم الألماني: قاموس وبودكاست ومترجم.",
      },
      {
        id: "m2-b2t1-q5",
        text: "5. Diese Person vermisst eine Funktion des Geräts.",
        options: ["a) Miriam", "b) Tobias", "c) Anna", "d) Pedro"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — ميريام تقول إن ما تفتقده هو الموسيقى في الطريق إلى العمل.",
      },
      {
        id: "m2-b2t1-q6",
        text: "6. Diese Person findet es unfair, dass Menschen mit einem guten Leben zum Verzicht raten.",
        options: ["a) Miriam", "b) Tobias", "c) Anna", "d) Pedro"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — بيدرو يرى أن من يعيشون مرتاحين ليس من حقهم أن يقولوا للناس استغنوا عنه.",
      },
      {
        id: "m2-b2t1-q7",
        text: "7. Diese Person sagt, dass die Regeln zu Hause besser funktionieren als in anderen Familien.",
        options: ["a) Miriam", "b) Tobias", "c) Anna", "d) Pedro"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — آنا تقول إنهم يتشاجرون أقل بكثير من صديقاتها.",
      },
      {
        id: "m2-b2t1-q8",
        text: "8. Diese Person schläft besser, seit sie das Gerät nicht mehr nutzt.",
        options: ["a) Miriam", "b) Tobias", "c) Anna", "d) Pedro"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — ميريام تنام أحسن لأنها مبقتش تفضل تتفرج على الرسايل ليلًا.",
      },
      {
        id: "m2-b2t1-q9",
        text: "9. Diese Person meint, das Problem sei nicht das Gerät, sondern die Erwartung, immer erreichbar zu sein.",
        options: ["a) Miriam", "b) Tobias", "c) Anna", "d) Pedro"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — توبياس يقول إن المشكلة ليست في الجهاز بل في توقع أن ترد دائمًا.",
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
        text: "10. Was ist laut der Koordinatorin das größte Problem für neue Austauschstudierende?",
        options: ["a) Fatima", "b) Tim", "c) Yara", "d) Simon", "e) Amélie", "f) Deniz"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — قالت إن المشكلة الأساسية هي السكن لا اللغة.",
      },
      {
        id: "m2-b2t2-q2",
        text: "11. Warum sind manche im ersten Semester überfordert?",
        options: ["a) Fatima", "b) Tim", "c) Yara", "d) Simon", "e) Amélie", "f) Deniz"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — النظام يترك اختيار الدورات والمواعيد للطالب نفسه.",
      },
      {
        id: "m2-b2t2-q3",
        text: "12. Was ist laut der Untersuchung der größte Gewinn?",
        options: ["a) Fatima", "b) Tim", "c) Yara", "d) Simon", "e) Amélie", "f) Deniz"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — الدراسة قالت إن أهم مكسب هو القدرة على التعامل مع عدم اليقين.",
      },
      {
        id: "m2-b2t2-q4",
        text: "13. Wie viele Austauschstudierende nimmt die Universität Bergen jedes Jahr auf?",
        options: ["a) Fatima", "b) Tim", "c) Yara", "d) Simon", "e) Amélie", "f) Deniz"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — النص يقول rund 400 Austauschstudierende.",
      },
      {
        id: "m2-b2t2-q5",
        text: "14. Wo wohnen viele Studierende, die erst im August ankommen?",
        options: ["a) Fatima", "b) Tim", "c) Yara", "d) Simon", "e) Amélie", "f) Deniz"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — لأن الشقق قليلة، يبقون في الهوستل أسابيع.",
      },
      {
        id: "m2-b2t2-q6",
        text: "15. Seit wann gibt es das Mentorprogramm?",
        options: ["a) Fatima", "b) Tim", "c) Yara", "d) Simon", "e) Amélie", "f) Deniz"],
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
        text: "16. Warum sind Bäume laut dem Text wichtig für die Gesundheit?",
        options: [
          "a) weil sie Wasser speichern",
          "b) weil sie die Temperatur senken",
          "c) weil sie die Luft reinigen",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — المقال يربط بين الشجر ودرجة الحرارة: الظل والتبخير يقللانها حتى ٥ درجات.",
      },
      {
        id: "m2-b2t3-q2",
        text: "17. Warum werden trotzdem Bäume gefällt?",
        options: [
          "a) weil die Stadt kein Geld für Pflege hat und Wurzeln Leitungen beschädigen",
          "b) weil die Bürger es fordern",
          "c) weil Bäume zu viel Wasser brauchen",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الجذور تضر الأرصفة والمواسير، وإصلاح الشارع يصبح مكلفًا، وهناك أيضًا أشجار مريضة وضيق مساحة.",
      },
      {
        id: "m2-b2t3-q3",
        text: "18. Was schlagen die Fachleute vor?",
        options: [
          "a) jeden Baum zu retten",
          "b) jeden Verlust am selben Ort auszugleichen",
          "c) Bäume nur in Parks zu pflanzen",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — ليس إنقاذ كل شجرة، بل تعويض كل شجرة تُزال في المكان نفسه.",
      },
      {
        id: "m2-b2t3-q4",
        text: "19. Um wie viel kühler ist eine Straße mit alten Bäumen?",
        options: ["a) bis zu zwei Grad", "b) bis zu fünf Grad", "c) bis zu zehn Grad"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — حتى ٥ درجات أقل بعد الظهر.",
      },
      {
        id: "m2-b2t3-q5",
        text: "20. Welche Gruppen leiden laut Text besonders unter Hitze?",
        options: ["a) ältere Menschen und kleine Kinder", "b) Studenten", "c) Autofahrer"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الحرارة تُتعب كبار السن والأطفال الصغار أكثر.",
      },
      {
        id: "m2-b2t3-q6",
        text: "21. Wie lange dauert es, bis eine junge Eiche Schatten wirft?",
        options: ["a) wenige Jahre", "b) Jahrzehnte", "c) ein Jahr"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — تحتاج عشرات السنين، وهذا الوقت هو الناقص في الأحياء الأكثر حرارة.",
      },
    ],
  },
  {
    id: "m2-b2-teil4",
    level: "B2",
    part: 4,
    title: "B2 · Teil 4 — نص 1 من 1 — آراء: تقصير سنوات الدراسة",
    instruction_ar:
      "اقرأ الآراء الثمانية (a–h) وحدد لكل جملة (22–27) الرأي الذي يناسبها. رأيان لن تستخدمهما.",
    passage: `a) Ich habe selbst in zwölf Jahren Abitur gemacht und später in einem dreizehnjährigen System studiert. Der Unterschied lag nicht im Wissen, sondern im Tempo. Wer ein Jahr mehr hat, kann ein Fach, das ihm schwerfällt, wirklich lernen, statt es nur zu überstehen. (Katrin, Jena)

b) Unsere Firma stellt jedes Jahr Auszubildende ein. Mit dreizehn Jahren Schule kommen sie mit neunzehn, und das ist ein gutes Alter: Sie sind reifer, können besser planen und brechen seltener ab. Wer mit siebzehn anfängt, braucht oft länger. (Herr Adeyemi, Personalchef)

c) Die Debatte ist doch scheinheilig. Niemand sagt, was in dem zusätzlichen Jahr passieren soll. Meine Kinder hatten in der Oberstufe Nachmittagsunterricht bis sechzehn Uhr und trotzdem Freizeit. Es geht nicht um Jahre, es geht um die Qualität des Unterrichts. (Sabine, Bremen)

d) Ich war mit siebzehn fertig und bin sofort ins Ausland gegangen. Das war die beste Entscheidung meines Lebens: Ich habe ein Jahr gearbeitet, eine Sprache gelernt und erst danach studiert. Ohne das frühe Ende hätte ich das nie gemacht. (Yusuf, Hamburg)

e) Was oft vergessen wird: Das zusätzliche Jahr kostet die Eltern Geld und den Staat Geld, und die Betroffenen verlieren ein Jahr Gehalt. Wenn das Ergebnis nur ein bisschen mehr Freizeit ist, ist das ein teurer Kompromiss. (Markus, Leipzig)

f) Frau Kolb, Lehrerin in Göttingen: Ich unterrichte seit zwanzig Jahren in der Oberstufe. Die Schülerinnen und Schüler, die ein Jahr länger bleiben, sind nicht besser — sie sind müder. Viele wissen mit sechzehn noch nicht, was sie wollen; ein Jahr mehr Schule löst das nicht, ein Pflichtpraktikum schon.

g) Herr Brandt, Kiel: Mein Sohn ist mit siebzehn fertig geworden und hat eine Ausbildung angefangen. Er verdient seitdem sein eigenes Geld und ist stolzer als je zuvor. Ein weiteres Jahr Schule hätte ich ihm nicht zugemutet.

h) Nora, 22, Wien: Ich habe beide Systeme erlebt: In Österreich war ich mit achtzehn fertig, in Deutschland hätte ich ein Jahr länger gebraucht. Rückblickend war das österreichische System für mich besser, weil ich früher selbst entscheiden konnte, was ich studiere.`,
    questions: [
      {
        id: "m2-b2t4-q1",
        text: "22. Mit mehr Zeit kann man ein schwieriges Fach wirklich lernen.",
        options: ["a) Katrin", "b) Herr Adeyemi", "c) Sabine", "d) Yusuf", "e) Markus", "f) Frau Kolb", "g) Herr Brandt", "h) Nora"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — كاترين تقول إن الفرق ليس في المعرفة بل في السرعة، والسنة الزائدة تجعلك تتعلم بجدية.",
      },
      {
        id: "m2-b2t4-q2",
        text: "23. Ältere Auszubildende brechen die Ausbildung seltener ab.",
        options: ["a) Katrin", "b) Herr Adeyemi", "c) Sabine", "d) Yusuf", "e) Markus", "f) Frau Kolb", "g) Herr Brandt", "h) Nora"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — مدير التوظيف يقول إن من يبدأون في ١٩ يكونون أنضج ويحققون استمرارية أكثر.",
      },
      {
        id: "m2-b2t4-q3",
        text: "24. Es kommt nicht auf die Zahl der Jahre, sondern auf den Unterricht an.",
        options: ["a) Katrin", "b) Herr Adeyemi", "c) Sabine", "d) Yusuf", "e) Markus", "f) Frau Kolb", "g) Herr Brandt", "h) Nora"],
        correctIndex: 2,
        explanation_ar: "الإجابة (c) — سابينه تقول إن النقاش ليس عن السنوات بل عن جودة التدريس.",
      },
      {
        id: "m2-b2t4-q4",
        text: "25. Ein früher Abschluss hat mir ein Jahr im Ausland ermöglicht.",
        options: ["a) Katrin", "b) Herr Adeyemi", "c) Sabine", "d) Yusuf", "e) Markus", "f) Frau Kolb", "g) Herr Brandt", "h) Nora"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — يوسف أنهى في السابعة عشرة، وسافر وعمل وتعلم لغة قبل الجامعة.",
      },
      {
        id: "m2-b2t4-q5",
        text: "26. Das zusätzliche Jahr kostet Geld und ein Jahr Gehalt.",
        options: ["a) Katrin", "b) Herr Adeyemi", "c) Sabine", "d) Yusuf", "e) Markus", "f) Frau Kolb", "g) Herr Brandt", "h) Nora"],
        correctIndex: 4,
        explanation_ar: "الإجابة (e) — ماركوس يتكلم عن التكلفة على الأهل والدولة وفقدان سنة دخل.",
      },
      {
        id: "m2-b2t4-q6",
        text: "27. Diese Person sagt, dass ein Pflichtpraktikum mehr bringt als ein zusätzliches Schuljahr.",
        options: ["a) Katrin", "b) Herr Adeyemi", "c) Sabine", "d) Yusuf", "e) Markus", "f) Frau Kolb", "g) Herr Brandt", "h) Nora"],
        correctIndex: 5,
        explanation_ar: "الإجابة (f) — المدرسة كولب تقول إن السنة الزائدة ليست الحل، والتدريب العملي الإلزامي هو الحل.",
      },
    ],
  },
  {
    id: "m2-b2-teil5",
    level: "B2",
    part: 5,
    title: "B2 · Teil 5 — نص 1 من 1 — لائحة سكن مشترك",
    instruction_ar:
      "اقرأ بنود لائحة المبنى واختر العنوان المناسب لكل بند من العناوين a إلى h. خمسة عناوين لن تُستخدم.",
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
        text: "28. § 8",
        options: ["a) Ruhezeiten", "b) Mülltrennung und Entsorgung", "c) Fahrräder und Keller", "d) Renovierung bei Auszug", "e) Haustiere", "f) Besuch und Übernachtung", "g) Waschmaschine und Trockner", "h) Schlüssel und Zugang"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — البند عن أوقات الهدوء من ١٠ لـ٧ والأحد = Ruhezeiten.",
      },
      {
        id: "m2-b2t5-q2",
        text: "29. § 9",
        options: ["a) Ruhezeiten", "b) Mülltrennung und Entsorgung", "c) Fahrräder und Keller", "d) Renovierung bei Auszug", "e) Haustiere", "f) Besuch und Übernachtung", "g) Waschmaschine und Trockner", "h) Schlüssel und Zugang"],
        correctIndex: 5,
        explanation_ar: "الإجابة (f) — البند عن الزوار والمبيت = Besuch und Übernachtung.",
      },
      {
        id: "m2-b2t5-q3",
        text: "30. § 10",
        options: ["a) Ruhezeiten", "b) Mülltrennung und Entsorgung", "c) Fahrräder und Keller", "d) Renovierung bei Auszug", "e) Haustiere", "f) Besuch und Übernachtung", "g) Waschmaschine und Trockner", "h) Schlüssel und Zugang"],
        correctIndex: 6,
        explanation_ar: "الإجابة (g) — البند عن غرفة الغسيل والدفتر = Waschmaschine und Trockner.",
      },
      {
        id: "m2-b2t5-q4",
        text: "31. § 11",
        options: ["a) Ruhezeiten", "b) Mülltrennung und Entsorgung", "c) Fahrräder und Keller", "d) Renovierung bei Auszug", "e) Haustiere", "f) Besuch und Übernachtung", "g) Waschmaschine und Trockner", "h) Schlüssel und Zugang"],
        correctIndex: 3,
        explanation_ar: "الإجابة (d) — البند عن حالة الشقة عند الخروج والدهان، وهذا Renovierung bei Auszug.",
      },
    ],
  },
];
