// The name a question type carries on screen. Both the lesson quiz and the level
// exam read from here, so a new type can never appear without a label.
import type { KursFrage } from "./kurs";

export const KURS_TYP_LABEL: Record<KursFrage["typ"], string> = {
  wort: "كلمة",
  regel: "قاعدة",
  dialog: "الحوار",
  verb: "تصريف",
  luecke: "فراغ",
  mc: "اختيار",
  ordnung: "ترتيب",
  konjugation: "تصريف",
};

/** The same names in the plural, for the exam's per-type breakdown. */
export const KURS_TYP_LABEL_MEHRZAHL: Record<KursFrage["typ"], string> = {
  wort: "الكلمات",
  regel: "القواعد",
  dialog: "فهم الحوار",
  verb: "التصريف",
  luecke: "الفراغات",
  mc: "الاختيار",
  ordnung: "الترتيب",
  konjugation: "التصريف",
};
