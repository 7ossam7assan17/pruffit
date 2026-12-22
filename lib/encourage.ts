// Short German encouragement with its Arabic meaning. One line, no modal, no
// sound, no confetti: it sits quietly under the thing that went well.

export const CHEERS = [
  { de: "Weiter so", ar: "واصل على هذا النحو" },
  { de: "Du schaffst das", ar: "أنت تستطيع" },
  { de: "Schritt für Schritt", ar: "خطوة خطوة" },
  { de: "Übung macht den Meister", ar: "التدريب هو الذي يصنع الفرق" },
] as const;

export function cheerFor(seed: number) {
  return CHEERS[Math.abs(seed) % CHEERS.length];
}
