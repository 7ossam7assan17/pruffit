// Short German encouragement with its Arabic meaning. One line, no modal, no
// sound, no confetti: it sits quietly under the thing that went well.

export const CHEERS = [
  { de: "Weiter so", ar: "كمّل كده" },
  { de: "Du schaffst das", ar: "انت هتقدر" },
  { de: "Schritt für Schritt", ar: "خطوة خطوة" },
  { de: "Übung macht den Meister", ar: "التدريب هو اللي بيعمل الفرق" },
] as const;

export function cheerFor(seed: number) {
  return CHEERS[Math.abs(seed) % CHEERS.length];
}
