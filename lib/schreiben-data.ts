// Writing tasks in the exam style, one per official part, with the points the
// task must cover and a model answer to compare against. These are practice
// tasks written for PrüfFit, not the official Goethe Aufgaben.

export interface SchreibenTask {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  part: number;
  title: string;
  task_de: string;
  points_ar: string[];
  minWords: number;
  model_de: string;
}

export const SCHREIBEN_TASKS: SchreibenTask[] = [
  {
    id: "b1s1",
    level: "B1",
    part: 1,
    title: "Aufgabe 1 — E-Mail an eine Freundin",
    task_de:
      "Ihre Freundin Julia hat Ihnen geschrieben, dass sie im Sommer in eine andere Stadt ziehen will. Antworten Sie ihr. Bedanken Sie sich für die Nachricht, erklären Sie, wie Sie sich fühlen, und schlagen Sie vor, sich vor dem Umzug noch einmal zu treffen.",
    points_ar: ["رد على الرسالة واشكرها", "اذكر إحساسك من الخبر", "اقترح موعدًا ومكانًا قبل النقل"],
    minWords: 80,
    model_de:
      "Liebe Julia,\n\nvielen Dank für deine Nachricht. Ich freue mich, dass du mir geschrieben hast, aber ich bin auch ein bisschen traurig. Du wohnst seit drei Jahren hier, und wir haben so viel zusammen gemacht. Natürlich verstehe ich, dass die neue Stadt dir mehr Chancen gibt, und das wünsche ich dir von ganzem Herzen.\n\nBevor du umziehst, möchte ich dich gern noch einmal sehen. Hast du am Samstag Zeit? Wir könnten ins Café am Markt gehen oder zusammen kochen.\n\nLiebe Grüße\nHossam",
  },
  {
    id: "b1s2",
    level: "B1",
    part: 2,
    title: "Aufgabe 2 — Beitrag im Forum",
    task_de:
      "Sie lesen in einem Internetforum folgenden Beitrag: „Kinder sollten schon mit sechs Jahren ein eigenes Handy bekommen – dann sind sie immer erreichbar.“ Schreiben Sie einen Beitrag. Äußern Sie Ihre Meinung, nennen Sie einen Grund und geben Sie ein Beispiel aus Ihrem Leben.",
    points_ar: ["اذكر رأيك بصراحة", "اذكر سبب واحد", "مثال من حياتك"],
    minWords: 80,
    model_de:
      "Ich finde, sechs Jahre ist zu früh für ein eigenes Handy. In diesem Alter spielen Kinder lieber draußen und brauchen das Handy nicht wirklich. Mein Neffe hat mit sieben ein Handy bekommen, und danach hat er fast nur noch Spiele gespielt und weniger mit seinen Freunden im Hof gespielt. Natürlich möchten die Eltern wissen, wo die Kinder sind, aber dafür gibt es bessere Wege. Meiner Meinung nach sollte man ab zehn Jahren darüber reden, nicht schon in der ersten Klasse.",
  },
  {
    id: "b1s3",
    level: "B1",
    part: 3,
    title: "Aufgabe 3 — E-Mail an die Sprachschule",
    task_de:
      "Sie haben einen Deutschkurs an der Sprachschule Lingua gemacht und waren nicht zufrieden: Der Kurs hat erst eine Woche später angefangen, und die Gruppe war zu groß. Schreiben Sie eine E-Mail an die Sprachschule. Erklären Sie Ihr Problem und bitten Sie um eine Antwort.",
    points_ar: ["تحية رسمية", "اشرح المشكلة (تأخير البداية والعدد الكبير)", "اطلب رد أو حل، وخاتمة رسمية"],
    minWords: 40,
    model_de:
      "Sehr geehrte Damen und Herren,\n\nim Oktober habe ich den Kurs A2/B1 bei Ihrer Schule besucht. Der Kurs sollte am 1. Oktober beginnen, aber er hat erst eine Woche später angefangen. Außerdem waren 22 Personen in der Gruppe, und das war zu viel.\n\nIch bitte Sie um eine Antwort und um eine Lösung, zum Beispiel einen Gutschein für einen weiteren Kurs.\n\nMit freundlichen Grüßen\nHossam Hassan",
  },
  {
    id: "b2s1",
    level: "B2",
    part: 1,
    title: "Aufgabe 1 — Forumsbeitrag",
    task_de:
      "In einem Onlineforum lesen Sie: „In immer mehr Städten gibt es Autofreie Tage. Manche finden das gut für Umwelt und Stadtleben, andere fühlen sich eingeschränkt.“ Schreiben Sie einen Forumsbeitrag. Nehmen Sie Bezug auf die beiden Positionen, äußern Sie Ihre eigene Meinung mit Begründung und gehen Sie auf die Situation in Ihrem Land ein.",
    points_ar: ["أتحدث عن الرأيين", "اذكر رأيك مع تبرير", "اربط الموضوع ببلدك", "اقترح خطوة عملية"],
    minWords: 150,
    model_de:
      "Der Vorschlag von autofreien Tagen in der Innenstadt wird oft sehr emotional diskutiert. Die Befürworter argumentieren, dass weniger Autos sauberere Luft, weniger Lärm und mehr Platz für Fußgänger und Kinder bedeuten. Die Gegner sagen, dass nicht alle Menschen auf Bus und Bahn umsteigen können, zum Beispiel Handwerker oder Menschen mit Behinderung, und dass Geschäfte dadurch Kunden verlieren.\n\nIch finde, ein autofreier Tag pro Monat ist ein guter Anfang, aber er löst nicht das ganze Problem. In meinem Land ist das Auto für viele Familien sehr wichtig, weil die öffentlichen Verkehrsmittel auf dem Land kaum vorhanden sind. In der Innenstadt dagegen fahren viele nur kurze Strecken mit dem Auto, und das könnte man ändern. Außerdem würden die Geschäfte in der Innenstadt mehr Laufkundschaft bekommen, weil ruhigere Straßen mehr Menschen zum Bummeln einladen.\n\nMein Vorschlag: Man sollte autofreie Tage nur in Bereichen einführen, wo Busse und Bahnen wirklich gut fahren, und gleichzeitig das Parken am Stadtrand günstiger machen. So bleiben die Städte lebendig und die Menschen beweglich.",
  },
  {
    id: "b2s2",
    level: "B2",
    part: 2,
    title: "Aufgabe 2 — E-Mail an eine Firma",
    task_de:
      "Sie haben bei der Firma TechnoMarkt einen Laptop gekauft. Nach zwei Wochen funktioniert der Akku nicht mehr richtig, und die Reparatur dauert laut Hotline vier Wochen. Schreiben Sie eine E-Mail an die Firma: Beschreiben Sie das Problem, äußern Sie Ihre Unzufriedenheit mit dem Service und fordern Sie eine konkrete Lösung (Ersatzgerät oder Geld zurück).",
    points_ar: ["وصف المشكلة بدقة", "عبّر عن عدم الرضا عن الخدمة", "اطلب حل واضح (بديل أو استرداد)", "اذكر موعدًا وتوقع ردًا"],
    minWords: 100,
    model_de:
      "Sehr geehrte Damen und Herren,\n\nam 20. November habe ich in Ihrer Filiale in Nürnberg einen Laptop der Marke TechnoMarkt X14 gekauft (Rechnung Nr. 44821). Bereits nach zwei Wochen hielt der Akku nur noch etwa eine Stunde. Ich habe mich sofort an Ihre Hotline gewandt, und mir wurde gesagt, dass die Reparatur vier Wochen dauern kann.\n\nFür ein Gerät, das ich beruflich jeden Tag brauche, ist das keine akzeptable Lösung. Ich erwarte, dass Sie mir innerhalb der nächsten sieben Tage ein Ersatzgerät zur Verfügung stellen oder den Kaufpreis erstatten.\n\nIch bitte um eine schriftliche Antwort bis zum 20. Dezember und behalte mir vor, mich an die Verbraucherzentrale zu wenden.\n\nMit freundlichen Grüßen\nHossam Hassan",
  },
];

export function tasksFor(level: string): SchreibenTask[] {
  return SCHREIBEN_TASKS.filter((task) => task.level === level);
}
