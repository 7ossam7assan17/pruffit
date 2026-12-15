// B2 Hören texts written to complete the official paper. Their recordings are
// not on the site yet, so every one carries audioPending and the exam says so
// instead of offering a play button that does nothing.
import type { HoerenText } from "./hoeren-data";

export const TEXTS_B2_FULL: HoerenText[] = [
  {
    id: "b2-6",
    level: "B2",
    part: 1,
    title: "Durchsage am Flughafen",
    audioSrc: "/audio/hoeren/b2-6.mp3",
    audioPending: true,
    transcript_de:
      "Sehr geehrte Fluggäste, der Flug LH 2043 nach Wien startet heute nicht von Gate B12, sondern von Gate A7. Der Abflug verschiebt sich um zwanzig Minuten auf 14:40 Uhr. Passagiere mit Anschlussflügen wenden sich bitte an den Schalter der Fluggesellschaft neben Gate A7. Wir bitten um Ihr Verständnis.",
    items: [
      {
        id: "b2-6-a",
        question: "Der Flug startet von Gate B12.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — البوابة اتغيرت من B12 لـA7.",
      },
      {
        id: "b2-6-b",
        question: "Wie viel später startet der Flug?",
        options: ["a) zehn Minuten", "b) zwanzig Minuten", "c) vierzig Minuten"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — التأخير ٢٠ دقيقة، والرحلة بقت ١٤:٤٠.",
      },
    ],
  },
  {
    id: "b2-7",
    level: "B2",
    part: 1,
    title: "Nachricht auf dem Anrufbeantworter",
    audioSrc: "/audio/hoeren/b2-7.mp3",
    audioPending: true,
    transcript_de:
      "Guten Tag, hier ist Brandt von der Hausverwaltung. Es geht um die Wohnung in der Lindenstraße 14. Der Besichtigungstermin am Mittwoch muss leider ausfallen, weil der Mieter krank ist. Wir bieten Ihnen stattdessen Freitag um siebzehn Uhr oder Samstag um elf Uhr an. Bitte bringen Sie die letzten drei Gehaltsnachweise mit. Rufen Sie mich bis Donnerstag zurück.",
    items: [
      {
        id: "b2-7-a",
        question: "Der Termin am Mittwoch findet nicht statt.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — المعاينة اتلغت لأن الساكن عيان.",
      },
      {
        id: "b2-7-b",
        question: "Was soll der Interessent mitbringen?",
        options: ["a) eine Ausweiskopie", "b) die letzten drei Gehaltsnachweise", "c) eine Mietbescheinigung"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — آخر ٣ قسائم راتب.",
      },
    ],
  },
  {
    id: "b2-8",
    level: "B2",
    part: 1,
    title: "Ansage im Museum",
    audioSrc: "/audio/hoeren/b2-8.mp3",
    audioPending: true,
    transcript_de:
      "Liebe Besucherinnen und Besucher, wegen einer Sonderausstellung schließt die Sammlung des 19. Jahrhunderts heute bereits um 16 Uhr. Die Ausstellung „Licht und Schatten“ im Neubau bleibt bis 20 Uhr geöffnet. Ihre Eintrittskarte gilt für beide Häuser. Führungen finden heute nur um 11 und um 14 Uhr statt.",
    items: [
      {
        id: "b2-8-a",
        question: "Die Sammlung des 19. Jahrhunderts schließt heute früher.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — بتقفل النهاردة الساعة ٤ بسبب معرض خاص.",
      },
      {
        id: "b2-8-b",
        question: "Wie viele Führungen gibt es heute?",
        options: ["a) eine", "b) zwei", "c) drei"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — جولتين بس: ١١ و٢.",
      },
    ],
  },
  {
    id: "b2-9",
    level: "B2",
    part: 3,
    title: "Diskussion: Homeoffice oder Büro?",
    audioSrc: "/audio/hoeren/b2-9.mp3",
    audioPending: true,
    transcript_de:
      "Moderator: Frau Klein, Sie leiten ein Software-Unternehmen. Wie haben Sie die Rückkehr ins Büro geregelt? Frau Klein: Bei uns muss niemand kommen. Wer möchte, arbeitet zwei Tage im Büro, die anderen Tage zu Hause. Entscheidend ist, dass die Teams ihre gemeinsamen Tage selbst festlegen, sonst sitzen alle allein im Großraumbüro. Herr Roth: Ich sehe das anders. In meiner Abteilung hat die Qualität gelitten, weil neue Kolleginnen niemanden fragen konnten. Junge Leute lernen durch Zuhören. Deshalb halte ich mindestens drei gemeinsame Tage für notwendig. Frau Klein: Man kann nicht alle über einen Kamm scheren. Wer neu anfängt, braucht Nähe, das stimmt. Erfahrene Leute brauchen eher Ruhe für konzentrierte Arbeit. Wir lösen das mit Patenschaften statt mit Anwesenheitspflicht. Herr Roth: Patenschaften klingen gut, kosten aber Zeit. Und die Kosten für die Büros zahlen wir weiter, auch wenn die Hälfte der Plätze leer bleibt. Das lässt sich den Eigentümern schwer erklären. Moderator: Frau Klein, was sagen Sie dazu? Frau Klein: Wir haben die Fläche tatsächlich verkleinert und Arbeitsplätze geteilt. Das war am Anfang unbequem, aber es funktioniert.",
    items: [
      {
        id: "b2-9-a",
        question: "Bei uns muss niemand ins Büro kommen.",
        options: ["Moderator", "Frau Klein", "Herr Roth"],
        correctIndex: 1,
        explanation_ar: "الإجابة (Frau Klein) — قالت إن محدش ملزم يجي المكتب.",
      },
      {
        id: "b2-9-b",
        question: "Junge Mitarbeitende lernen durch Zuhören.",
        options: ["Moderator", "Frau Klein", "Herr Roth"],
        correctIndex: 2,
        explanation_ar: "الإجابة (Herr Roth) — حجته إن الشباب بيتعلموا من سماع زمايلهم.",
      },
      {
        id: "b2-9-c",
        question: "Die Teams sollen ihre gemeinsamen Bürotage selbst festlegen.",
        options: ["Moderator", "Frau Klein", "Herr Roth"],
        correctIndex: 1,
        explanation_ar: "الإجابة (Frau Klein) — الفرق هي اللي تختار أيامها المشتركة.",
      },
      {
        id: "b2-9-d",
        question: "Die Kosten für die Büroflächen lassen sich schwer erklären.",
        options: ["Moderator", "Frau Klein", "Herr Roth"],
        correctIndex: 2,
        explanation_ar: "الإجابة (Herr Roth) — بيقول صعب تشرح للمالك إن نص الأماكن فاضية والإيجار شغال.",
      },
      {
        id: "b2-9-e",
        question: "Erfahrene Mitarbeitende brauchen Ruhe für konzentrierte Arbeit.",
        options: ["Moderator", "Frau Klein", "Herr Roth"],
        correctIndex: 1,
        explanation_ar: "الإجابة (Frau Klein) — الخبرة محتاجة هدوء للشغل المركّز.",
      },
      {
        id: "b2-9-f",
        question: "Wie hat das Unternehmen auf die leeren Plätze reagiert?",
        options: ["Moderator", "Frau Klein", "Herr Roth"],
        correctIndex: 1,
        explanation_ar: "الإجابة (Frau Klein) — قللت المساحة وبقت تشارك المكاتب.",
      },
    ],
  },
];
