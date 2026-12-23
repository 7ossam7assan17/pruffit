// Extra writing practice in the exam style: the points each task must cover and
// a model answer to compare against. Nothing here repeats an existing task.
import type { SchreibenTask } from "./schreiben-data";
import { SCHREIBEN_TASKS } from "./schreiben-data";
import { SCHREIBEN_EXTRA_2 } from "./schreiben-extra-2";

export const SCHREIBEN_EXTRA: SchreibenTask[] = [
  {
    id: "x-b1s1",
    level: "B1",
    part: 1,
    title: "Aufgabe 1 — E-Mail an eine Freundin (Urlaub und Wohnung)",
    task_de:
      "Ihre Freundin Nadia hat Ihnen geschrieben: Sie fährt im August für drei Wochen zu ihrer Familie und sucht jemanden, der in dieser Zeit auf ihre Wohnung und ihre Katze aufpasst. Antworten Sie ihr: Bedanken Sie sich für das Vertrauen, sagen Sie, ob Sie es machen können, und fragen Sie nach den wichtigsten Einzelheiten.",
    points_ar: [
      "اشكرها على ثقتها ورد على الرسالة",
      "قل هل أنت موافق أم لا ولماذا",
      "اسأل عن التفاصيل المهمة (الأكل، المفتاح، الجيران)",
    ],
    minWords: 80,
    model_de:
      "Liebe Nadia,\n\nvielen Dank für deine Nachricht und dass du an mich gedacht hast. Ich freue mich sehr, dass du mir deine Wohnung anvertrauen willst.\n\nGern passe ich im August auf die Wohnung und auf die Katze auf. In diesem Monat habe ich Urlaub, deshalb ist es kein Problem. Ich mag Katzen sehr, und ich habe auch früher auf die Katze meiner Schwester aufgepasst.\n\nKannst du mir noch ein paar Dinge sagen? Was frisst die Katze genau, und muss ich mit ihr zum Tierarzt? Wo bekomme ich den Schlüssel, und soll ich die Blumen gießen? Und soll ich die Nachbarn informieren, dass ich da bin?\n\nSchreib mir, wenn du die genauen Daten hast.\n\nLiebe Grüße\nHossam",
  },
  {
    id: "x-b1s2",
    level: "B1",
    part: 2,
    title: "Aufgabe 2 — Beitrag im Forum (Hausaufgaben am Wochenende)",
    task_de:
      "In einem Internetforum lesen Sie folgenden Beitrag: „Hausaufgaben am Wochenende sollten verboten werden – Kinder brauchen Zeit für Familie und Sport.“ Schreiben Sie einen Beitrag: Äußern Sie Ihre Meinung, nennen Sie ein Argument und geben Sie ein Beispiel.",
    points_ar: ["اذكر رأيك بصراحة", "اذكر حجة واحدة على الأقل", "مثال من حياتك أو من محيطك"],
    minWords: 80,
    model_de:
      "Ich verstehe den Vorschlag, aber ich bin nicht ganz einverstanden. Ein Wochenende ohne Hausaufgaben klingt schön, doch viele Kinder vergessen dann alles bis Montag. In meiner Schule hatten wir früher am Montag immer Probleme, weil niemand am Wochenende wiederholt hatte.\n\nIch finde, die Lösung ist nicht „keine Hausaufgaben“, sondern „weniger Hausaufgaben“. Ein Kind sollte am Wochenende höchstens eine halbe Stunde arbeiten und danach wirklich frei haben. So bleibt Zeit für Familie und Sport, und der Unterricht am Montag funktioniert trotzdem. Bei meinem Neffen ist es so geregelt, und es klappt gut.",
  },
  {
    id: "x-b1s3",
    level: "B1",
    part: 3,
    title: "Aufgabe 3 — E-Mail an den Vermieter (Heizung kaputt)",
    task_de:
      "In Ihrer Wohnung ist die Heizung seit drei Tagen kaputt. Sie haben schon zweimal angerufen, aber niemand ist gekommen. Schreiben Sie eine E-Mail an den Vermieter: Beschreiben Sie das Problem, sagen Sie, was Sie schon versucht haben, und bitten Sie um eine schnelle Lösung.",
    points_ar: [
      "تحية رسمية",
      "اشرح المشكلة وامتى بدأت",
      "قل إنك اتصلت مرتين ولم يأت أحد",
      "اطلب حل بسرعة وخاتمة رسمية",
    ],
    minWords: 40,
    model_de:
      "Sehr geehrter Herr Neumann,\n\nseit drei Tagen funktioniert die Heizung in meiner Wohnung (Wohnung 12) nicht mehr. Die Räume sind morgens nur 16 Grad warm.\n\nIch habe am Montag und am Dienstag bei Ihnen angerufen, aber es ist niemand gekommen. Ich habe auch versucht, die Heizung neu zu starten, aber das hat nicht geholfen.\n\nBitte schicken Sie so schnell wie möglich einen Techniker. Wenn es diese Woche nicht möglich ist, sagen Sie mir bitte, an welchem Tag er kommt.\n\nMit freundlichen Grüßen\nHossam Hassan",
  },
  {
    id: "x-b2s1",
    level: "B2",
    part: 1,
    title: "Aufgabe 1 — Forumsbeitrag (Praktikum als Pflicht)",
    task_de:
      "In einem Onlineforum lesen Sie: „Ein Praktikum sollte für alle Studierenden Pflicht sein – nur so lernt man den Beruf wirklich kennen.“ Schreiben Sie einen Forumsbeitrag: Gehen Sie auf die Aussage ein, nennen Sie zwei Argumente und äußern Sie Ihre eigene Position mit Begründung.",
    points_ar: [
      "اتكلم عن فكرة الإلزام نفسها",
      "اذكر حجتين (واحدة مع وواحدة ضد)",
      "اذكر موقفك النهائي مع تبرير",
    ],
    minWords: 150,
    model_de:
      "Die Forderung, ein Praktikum für alle Studierenden verpflichtend zu machen, klingt zunächst vernünftig. Wer einmal in einem Betrieb gearbeitet hat, versteht besser, wovon in den Vorlesungen die Rede ist, und merkt oft erst dort, welcher Bereich ihm wirklich liegt. Ein Pflichtpraktikum würde außerdem verhindern, dass sich nur Studierende mit guten Kontakten praktische Erfahrung sichern.\n\nAuf der anderen Seite ist ein Praktikum nicht für jeden gleich gut zu schaffen. Wer neben dem Studium arbeitet, Kinder versorgt oder in einer kleinen Wohnung weit weg von der nächsten Firma lebt, hat es deutlich schwerer. Wird das Praktikum zur Pflicht, ohne dass die Hochschule Plätze und finanzielle Unterstützung organisiert, wächst der Druck genau bei denen, die ohnehin wenig Zeit haben.\n\nMeiner Meinung nach ist ein Praktikum sinnvoll, aber nicht als starre Pflicht für alle. Besser wäre eine verpflichtende Praxisphase, die auch im Labor, in einem Forschungsprojekt oder in einem sozialen Bereich anerkannt wird – und die bezahlt oder wenigstens mit einem Stipendium unterstützt wird. Dann lernen alle den Beruf kennen, ohne dass einige dafür ein Semester verlieren.",
  },
  {
    id: "x-b2s2",
    level: "B2",
    part: 2,
    title: "Aufgabe 2 — E-Mail an eine Sprachschule (falsches Niveau)",
    task_de:
      "Sie haben an der Sprachschule Wortwerk einen Kurs „B2 Konversation“ gebucht und bezahlt. Am ersten Tag zeigt sich, dass die Gruppe deutlich auf B1-Niveau arbeitet. Schreiben Sie eine E-Mail an die Schulleitung: Beschreiben Sie den Unterschied zwischen Ankündigung und Realität, erklären Sie, warum das für Sie ein Problem ist, und fordern Sie eine konkrete Lösung.",
    points_ar: [
      "وصف الفرق بين الإعلان والواقع",
      "اشرح لماذا هذا مشكلة (موعد الامتحان مثلًا)",
      "اطلب حل محدد (دورة أخرى أو استرداد)",
      "اذكر موعدًا متوقعًا للرد وخاتمة رسمية",
    ],
    minWords: 100,
    model_de:
      "Sehr geehrte Frau Baumann,\n\nam 3. Dezember habe ich den Kurs „B2 Konversation“ (Kursnummer 2214) gebucht und die Gebühr von 240 Euro überwiesen. In der Ankündigung steht, dass die Teilnehmenden sicher auf B2-Niveau sprechen und dass wir mit Debatten und Präsentationen arbeiten.\n\nAm ersten Kurstag hat sich gezeigt, dass die Gruppe überwiegend auf B1-Niveau arbeitet. Wir haben einfache Fragen zur Person geübt und kurze Sätze wiederholt. Für mich ist das ein Problem, weil ich die Prüfung B2 im Februar ablegen möchte und die Zeit bis dahin knapp ist.\n\nIch bitte Sie um eine Lösung: entweder die Aufnahme in eine tatsächlich auf B2-Niveau arbeitende Gruppe oder die Erstattung der Kursgebühr. Ich erwarte Ihre Antwort bis zum 20. Dezember.\n\nMit freundlichen Grüßen\nHossam Hassan",
  },
];

export function tasksWithExtra(level: string): SchreibenTask[] {
  return [...SCHREIBEN_TASKS, ...SCHREIBEN_EXTRA, ...SCHREIBEN_EXTRA_2].filter((task) => task.level === level);
}
