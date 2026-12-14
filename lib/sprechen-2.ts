// Model 2 speaking paper: the three B1 parts and the two B2 parts, each with
// the task text and the points the examiner listens for.
export interface SprechenTask2 {
  id: string;
  level: "B1" | "B2";
  part: number;
  titleAr: string;
  taskDe: string;
  pointsAr: string[];
  minutes: number;
}

export const SPRECHEN_TASKS_2: SprechenTask2[] = [
  {
    id: "m2-b1-sp1",
    level: "B1",
    part: 1,
    titleAr: "Teil 1 — تعارف",
    taskDe:
      "Stellen Sie sich vor: Name, Alter, woher Sie kommen, wo Sie wohnen, was Sie arbeiten oder studieren, welche Sprachen Sie sprechen und was Sie in der Freizeit machen. Danach stellen Sie dem Prüfer zwei Fragen.",
    pointsAr: ["عرّف بنفسك في جمل كاملة", "اتكلم عن شغلك أو دراستك", "اسأل سؤالين عن الممتحن"],
    minutes: 3,
  },
  {
    id: "m2-b1-sp2",
    level: "B1",
    part: 2,
    titleAr: "Teil 2 — تقديم موضوع",
    taskDe:
      "Präsentieren Sie das Thema „Einkaufen im Internet“. Sprechen Sie über Ihre eigenen Erfahrungen, die Situation in Ihrem Heimatland, Vor- und Nachteile und sagen Sie Ihre Meinung.",
    pointsAr: ["مقدمة قصيرة", "تجربتك الشخصية", "الوضع في بلدك", "مزايا وعيوب ورأيك"],
    minutes: 4,
  },
  {
    id: "m2-b1-sp3",
    level: "B1",
    part: 3,
    titleAr: "Teil 3 — التخطيط المشترك",
    taskDe:
      "Sie und Ihr Partner möchten für die Klasse ein Abschiedsfest organisieren. Planen Sie gemeinsam: Wann und wo findet das Fest statt, was bringen die Leute mit, und wie viel darf es kosten? Machen Sie Vorschläge und reagieren Sie auf die Vorschläge des Partners.",
    pointsAr: ["اقترح مكان وميعاد", "اتفق على التفاصيل", "رد على اقتراحات الطرف التاني"],
    minutes: 4,
  },
  {
    id: "m2-b2-sp1",
    level: "B2",
    part: 1,
    titleAr: "Teil 1 — محاضرة قصيرة",
    taskDe:
      "Halten Sie einen kurzen Vortrag (ca. 4 Minuten) zum Thema „Freiwilligenarbeit — Pflicht oder Privatsache?“. Struktur: Einleitung, Situation, Argumente mit Beispielen, eigene Meinung, Schluss. Danach beantworten Sie Rückfragen.",
    pointsAr: ["هيكل واضح", "حجج بأمثلة", "رأي شخصي وخاتمة"],
    minutes: 4,
  },
  {
    id: "m2-b2-sp2",
    level: "B2",
    part: 2,
    titleAr: "Teil 2 — مناقشة",
    taskDe:
      "Diskutieren Sie die Frage: „Sollten Städte den Autoverkehr in der Innenstadt stark einschränken?“ Vertreten Sie Ihre Position mit Argumenten und Beispielen, gehen Sie auf die Gegenargumente ein und versuchen Sie, sich zu einigen oder klar zu widersprechen.",
    pointsAr: ["موقف واضح", "رد على الاعتراضات", "أمثلة وأدلة"],
    minutes: 5,
  },
];
