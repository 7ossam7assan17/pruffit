// Model 2 writing paper: three B1 tasks and two B2 tasks, in the exam style,
// with the points each one must cover and a model answer.
import type { SchreibenTask } from "./schreiben-data";

export const SCHREIBEN_TASKS_2: SchreibenTask[] = [
  {
    id: "m2-b1s1",
    level: "B1",
    part: 1,
    title: "Aufgabe 1 — E-Mail an einen Freund",
    task_de:
      "Ihr Freund Daniel hat Ihnen geschrieben, dass er am Wochenende heiratet und Sie einladen möchte. Antworten Sie ihm. Bedanken Sie sich für die Einladung, sagen Sie, ob Sie kommen können, und fragen Sie nach dem Ort und der Uhrzeit.",
    points_ar: ["اشكره على الدعوة", "اذكر هل ستأتي أم لا ولماذا", "اسأل عن المكان والميعاد"],
    minWords: 80,
    model_de:
      "Lieber Daniel,\n\nvielen Dank für deine Nachricht! Ich freue mich sehr über die Einladung, und ich gratuliere dir und Sara von ganzem Herzen. Das ist eine wunderbare Nachricht.\n\nNatürlich möchte ich an eurem Fest dabei sein. Am Wochenende habe ich keine Prüfung, und mein Chef hat mir schon freigegeben. Ich komme gern.\n\nEine Frage habe ich noch: Wo genau findet die Feier statt, und um wie viel Uhr sollen wir da sein? Gibt es auch einen Plan für die Kirche?\n\nLiebe Grüße\nHossam",
  },
  {
    id: "m2-b1s2",
    level: "B1",
    part: 2,
    title: "Aufgabe 2 — Beitrag im Forum",
    task_de:
      "In einem Internetforum lesen Sie folgenden Beitrag: „In unserer Stadt sollen alle Busse und Bahnen kostenlos werden – dafür werden die Steuern höher.“ Schreiben Sie einen Beitrag. Äußern Sie Ihre Meinung, nennen Sie ein Argument und ein Beispiel aus Ihrer Erfahrung.",
    points_ar: ["اذكر رأيك بصراحة", "اذكر حجة واحدة على الأقل", "مثال من تجربتك"],
    minWords: 80,
    model_de:
      "Ich finde die Idee grundsätzlich gut, aber ich habe auch Zweifel. Wenn Busse und Bahnen kostenlos sind, fahren mehr Menschen mit ihnen, und das ist gut für die Umwelt und für die Leute, die wenig Geld haben. In meiner Heimatstadt kostet die Monatskarte fast ein Drittel meines Gehalts, deshalb fahren viele lieber mit dem Auto. Das ist doch verrückt. Aber ich verstehe auch die Leute, die nicht mehr Steuern zahlen wollen. Vielleicht wäre es besser, zuerst die Preise für Schüler und Studenten auf null zu setzen und dann zu sehen, ob es funktioniert.",
  },
  {
    id: "m2-b1s3",
    level: "B1",
    part: 3,
    title: "Aufgabe 3 — E-Mail an den Kundenservice",
    task_de:
      "Sie haben bei einem Onlinehändler Kopfhörer bestellt. Das Paket ist angekommen, aber statt der Kopfhörer war eine falsche Ware im Paket. Schreiben Sie eine E-Mail an den Kundenservice: Beschreiben Sie das Problem, nennen Sie Ihre Bestellnummer (48123) und bitten Sie um eine Lösung.",
    points_ar: ["تحية رسمية", "اشرح المشكلة ورقم الطلب", "اطلب حل محدد وخاتمة رسمية"],
    minWords: 40,
    model_de:
      "Sehr geehrte Damen und Herren,\n\nam 12. Dezember habe ich bei Ihnen Kopfhörer bestellt (Bestellnummer 48123). Das Paket ist heute angekommen, aber darin war eine Kaffeemaschine und keine Kopfhörer.\n\nBitte schicken Sie mir die richtige Ware oder erstatten Sie den Betrag. Ich bitte um eine Antwort bis Ende der Woche.\n\nMit freundlichen Grüßen\nHossam Hassan",
  },
  {
    id: "m2-b2s1",
    level: "B2",
    part: 1,
    title: "Aufgabe 1 — Forumsbeitrag",
    task_de:
      "In einem Onlineforum lesen Sie: „Immer mehr Firmen verlangen, dass ihre Mitarbeiter wieder fünf Tage im Büro arbeiten. Manche nennen das ein Ende der Flexibilität, andere sprechen von mehr Teamgeist.“ Schreiben Sie einen Forumsbeitrag. Nehmen Sie Bezug auf beide Positionen, begründen Sie Ihre Meinung und gehen Sie auf die Situation in Ihrem Land ein.",
    points_ar: ["اعرض الرأيين", "برّر موقفك", "اربط بالواقع في بلدك", "اقترح حل عملي"],
    minWords: 150,
    model_de:
      "Die Rückkehr ins Büro wird gerade überall diskutiert, und ich kann beide Seiten verstehen. Die einen sagen: Wer fünf Tage zu Hause arbeitet, verliert den Kontakt zum Team, und neue Kollegen lernen viel langsamer, weil niemand ihnen über die Schulter schaut. Das stimmt – ich habe selbst erlebt, wie schwer es ist, in ein Team zu kommen, das man nur aus Videokonferenzen kennt.\n\nDie anderen sagen: Fünf Tage Büro bedeutet für viele zwei Stunden mehr Fahrtweg pro Tag. Wer Kinder hat oder pflegebedürftige Eltern, für den ist das keine Kleinigkeit. Und wer zu Hause konzentriert arbeiten kann, wird im Großraumbüro ständig unterbrochen.\n\nIn meinem Land ist das Thema noch ganz anders: Viele Büros sind klein und laut, und Homeoffice war vor 2020 fast unbekannt. Inzwischen erlauben große Firmen zwei Tage, kleine Betriebe fast gar nichts.\n\nMein Vorschlag: feste gemeinsame Tage – zum Beispiel Dienstag und Donnerstag – und die restliche Woche freiwillig. So bleibt der Teamgeist, und die Leute verlieren nicht ihre Zeit im Stau.",
  },
  {
    id: "m2-b2s2",
    level: "B2",
    part: 2,
    title: "Aufgabe 2 — E-Mail an eine Behörde",
    task_de:
      "Sie haben vor sechs Monaten einen Antrag auf ein Stipendium bei der Stiftung „Bildungsbrücke“ gestellt. Bis heute haben Sie keine Antwort erhalten, obwohl auf der Website steht, dass man innerhalb von acht Wochen antwortet. Schreiben Sie eine E-Mail: Beschreiben Sie den Antrag, äußern Sie Ihr Unverständnis über die Wartezeit und fordern Sie eine Entscheidung bis zu einem konkreten Datum.",
    points_ar: ["اذكر تفاصيل الطلب", "عبّر عن استيائك من الانتظار", "اطلب قرار بميعاد محدد", "خاتمة رسمية"],
    minWords: 100,
    model_de:
      "Sehr geehrte Damen und Herren,\n\nam 15. Juni habe ich mich um das Stipendium „Aufbau B2“ bei Ihrer Stiftung beworben (Antragsnummer 2026-1187). Die Bewerbung habe ich online eingereicht und die Bestätigung am selben Tag per E-Mail erhalten.\n\nAuf Ihrer Website steht, dass Bewerberinnen und Bewerber innerhalb von acht Wochen eine Antwort bekommen. Sechs Monate später habe ich weder eine Entscheidung noch eine Zwischennachricht erhalten. Auf meine telefonische Nachfrage im November wurde mir gesagt, mein Antrag sei „in Bearbeitung“, ohne weitere Erklärung.\n\nIch bitte Sie daher um eine schriftliche Entscheidung bis zum 15. Januar. Sollte mein Antrag abgelehnt werden, bitte ich um eine kurze Begründung, damit ich mich für das nächste Semester anders bewerben kann.\n\nMit freundlichen Grüßen\nHossam Hassan",
  },
];
