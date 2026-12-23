// The platform's assistant has a name and a face the student can trust: Leil.
// The German name stays German everywhere, the Arabic first mention explains it
// once, and the copy always says plainly that she is a smart assistant — never a
// human teacher, never a title, never a credential she does not have.

export const LEIL_DE = "Frau Leil";
export const LEIL_AR = "الأستاذة ليل";
export const LEIL_FIRST_MENTION = `${LEIL_DE} (${LEIL_AR})`;
export const LEIL_WHAT_AR = "مساعدة ذكية على المنصة، لا مدرّسة بشرية.";
export const LEIL_TONE_AR = "تشرح بالألمانية المهذبة وبالعربية البسيطة.";

export function leilIntroAr(): string {
  return `${LEIL_FIRST_MENTION} — ${LEIL_WHAT_AR} ${LEIL_TONE_AR}`;
}

export function leilLineAr(what: string): string {
  return `${LEIL_DE} ${what}`;
}
