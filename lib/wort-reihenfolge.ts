// A lesson's word list reads as a list, not as a jumble: the pronouns come in
// their grammatical order, the numbers in counting order, and the weekdays from
// Monday to Sunday. Everything else keeps the order it already had.

const PRONOMEN = ["ich", "du", "er", "sie", "es", "wir", "ihr", "Sie", "man"];

const TAGE = [
  "Montag",
  "Dienstag",
  "Mittwoch",
  "Donnerstag",
  "Freitag",
  "Samstag",
  "Sonntag",
  "Wochenende",
];

const EINER: Record<string, number> = {
  null: 0, eins: 1, zwei: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9,
};
const ZEHNER: Record<string, number> = {
  zehn: 10, elf: 11, zwölf: 12, sechzehn: 16, siebzehn: 17,
  zwanzig: 20, dreißig: 30, vierzig: 40, fünfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90,
};
const GROSS: Record<string, number> = {
  hundert: 100, tausend: 1000, million: 1_000_000, milliarde: 1_000_000_000,
};

// The value a German number word stands for, or null when the word is not one.
// Compound forms (einundzwanzig, hundert) are read the way they are built.
function zahlwert(wort: string): number | null {
  const klein = wort.toLowerCase();
  if (klein in EINER) return EINER[klein];
  if (klein in ZEHNER) return ZEHNER[klein];
  if (klein in GROSS) return GROSS[klein];

  const zehnerEiner = /^([a-zäöüß]+)und([a-zäöüß]+)$/.exec(klein);
  if (zehnerEiner) {
    const einer = EINER[zehnerEiner[1]];
    const zehner = ZEHNER[zehnerEiner[2]];
    if (einer !== undefined && zehner !== undefined && einer < 10) return zehner + einer;
    return null;
  }

  const mitZehner = /^([a-zäöüß]+)zehn$/.exec(klein);
  if (mitZehner) {
    const einer = EINER[mitZehner[1]];
    if (einer !== undefined && einer > 0 && einer < 10) return 10 + einer;
  }

  return null;
}

function pronomenRang(wort: string): number | null {
  const genau = PRONOMEN.indexOf(wort);
  if (genau >= 0) return genau;
  const klein = PRONOMEN.findIndex((item) => item.toLowerCase() === wort.toLowerCase());
  return klein >= 0 ? klein : null;
}

function tageRang(wort: string): number | null {
  const genau = TAGE.indexOf(wort);
  if (genau >= 0) return genau;
  const klein = TAGE.findIndex((item) => item.toLowerCase() === wort.toLowerCase());
  return klein >= 0 ? klein : null;
}

// Pronouns first, then the numbers, then the weekdays, then whatever is left in
// the order it came in. The sort is stable, so a list that was alphabetical
// stays alphabetical inside each block.
export function ordneWoerter<T extends { wort: string }>(worte: T[]): T[] {
  const gruppe = (wort: string): number => {
    if (pronomenRang(wort) !== null) return 0;
    if (zahlwert(wort) !== null) return 1;
    if (tageRang(wort) !== null) return 2;
    return 3;
  };
  return worte
    .map((wort, index) => ({ wort, index }))
    .sort((a, b) => {
      const ga = gruppe(a.wort.wort);
      const gb = gruppe(b.wort.wort);
      if (ga !== gb) return ga - gb;
      if (ga === 0) return (pronomenRang(a.wort.wort) ?? 0) - (pronomenRang(b.wort.wort) ?? 0);
      if (ga === 1) return (zahlwert(a.wort.wort) ?? 0) - (zahlwert(b.wort.wort) ?? 0);
      if (ga === 2) return (tageRang(a.wort.wort) ?? 0) - (tageRang(b.wort.wort) ?? 0);
      return a.index - b.index;
    })
    .map((item) => item.wort);
}
