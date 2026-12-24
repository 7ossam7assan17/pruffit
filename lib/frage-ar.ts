// The Arabic meaning of a German question title, shown behind «المعنى بالعربي».
// Keyed by the German line itself, so a title that is reworded simply loses its
// translation instead of showing the meaning of a different question.
export const FRAGE_AR: Record<string, string> = {
  "Welche Wortstellung ist richtig?": "أي ترتيب للكلمات صحيح؟",
  "Welche Reihenfolge ist richtig?": "أي ترتيب صحيح؟",
  "Was steht im Text?": "ماذا يقول النص؟",
  "Richtig oder falsch?": "صحيح أم خطأ؟",
  "Welche Aussage ist richtig?": "أي عبارة صحيحة؟",
  "Welche Antwort passt?": "أي إجابة مناسبة؟",
  "Was passt in die Lücke?": "ماذا يناسب الفراغ؟",
  "Ergänzen Sie die Lücke.": "أكمل الفراغ.",
  "Wählen Sie die richtige Antwort.": "اختر الإجابة الصحيحة.",
  "Wo steht das im Text?": "أين ورد هذا في النص؟",
  "Wer sagt das?": "من يقول هذا؟",
  "Welches Wort passt?": "أي كلمة مناسبة؟",
  "Ordnen Sie zu.": "صل كل عنصر بما يناسبه.",
  "Was ist richtig?": "ما الصحيح؟",
};

/** The meaning of a title, also for a title that carries a hint in brackets. */
export function frageAr(text: string): string | undefined {
  const sauber = text.trim();
  const direkt = FRAGE_AR[sauber];
  if (direkt) return direkt;
  const klammer = sauber.indexOf(" (");
  if (klammer > 0) {
    const stamm = FRAGE_AR[sauber.slice(0, klammer)];
    if (stamm) return stamm;
  }
  return undefined;
}
