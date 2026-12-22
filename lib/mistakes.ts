// Rule-based classifier for the mistakes the grader already found.
//
// Every card in /karten is a pair: what the learner wrote and what it should
// have been. This file turns those pairs into a category, so the mistake map
// is a count over real corrections instead of a guess. No model call, no
// invented data: the same pair always lands in the same bucket.

export type MistakeCategory =
  | "artikel"
  | "grossschreibung"
  | "wortstellung"
  | "zeitform"
  | "verbform"
  | "praeposition"
  | "plural"
  | "rechtschreibung"
  | "satzzeichen"
  | "wortschatz"
  | "sonstiges";

export interface CategoryMeta {
  de: string;
  ar: string;
  hint: string;
}

export const CATEGORIES: Record<MistakeCategory, CategoryMeta> = {
  artikel: { de: "Artikel / Kasus", ar: "أدوات التعريف والحالات", hint: "der/die/das و den/dem الخاص به" },
  grossschreibung: { de: "Großschreibung", ar: "الحروف الكبيرة", hint: "الأسماء في الألماني بحرف كبير" },
  wortstellung: { de: "Wortstellung", ar: "ترتيب الكلمات", hint: "مكان الفعل في الجملة" },
  zeitform: { de: "Zeitform", ar: "الأزمنة", hint: "haben/sein والفعل التاني في الماضي" },
  verbform: { de: "Verbform", ar: "تصريف الفعل", hint: "الفعل مطابق للفاعل" },
  praeposition: { de: "Präposition", ar: "حروف الجر", hint: "حرف الجر الصحيح مع الفعل أو المكان" },
  plural: { de: "Plural / Endung", ar: "الجمع والنهايات", hint: "جمع الاسم ونهاية الحالة" },
  rechtschreibung: { de: "Rechtschreibung", ar: "الإملاء", hint: "حرف ناقص أو زيادة في الكلمة" },
  satzzeichen: { de: "Satzzeichen", ar: "علامات الترقيم", hint: "النقطة والفاصلة" },
  wortschatz: { de: "Wortschatz", ar: "اختيار الكلمة", hint: "الكلمة نفسها غير المناسبة" },
  sonstiges: { de: "Sonstiges", ar: "أشياء أخرى", hint: "أخطاء غير داخلة في تصنيف" },
};

const ARTICLES = new Set([
  "der", "die", "das", "den", "dem", "des",
  "ein", "eine", "einen", "einem", "einer", "eines",
  "kein", "keine", "keinen", "keinem", "keiner", "keines",
]);

// Possessives behave like articles in a correction: they carry the case.
const POSSESSIVES = new Set([
  "mein", "meine", "meinen", "meinem", "meiner",
  "dein", "deine", "deinen", "deinem", "deiner",
  "sein", "seine", "seinen", "seinem", "seiner",
  "ihr", "ihre", "ihren", "ihrem", "ihrer",
  "unser", "unsere", "unseren", "unserem", "unserer",
  "euer", "eure", "euren", "eurem", "eurer",
]);

const PREPOSITIONS = new Set([
  "in", "im", "an", "am", "auf", "für", "mit", "nach", "bei", "beim", "aus", "von", "vom",
  "zu", "zum", "zur", "über", "unter", "vor", "seit", "bis", "gegen", "ohne", "um", "durch", "trotz", "wegen",
]);

const AUX = new Set([
  "habe", "hast", "hat", "haben", "habt", "hatte", "hatten", "hattest",
  "bin", "bist", "ist", "sind", "seid", "war", "waren", "warst",
  "werde", "wirst", "wird", "werden", "wurde", "wurden",
]);

const VERB_ENDINGS = ["en", "e", "st", "t", "et", "est", "te", "ten", "test", "tet"];

function tokenize(text: string): string[] {
  return text
    .replace(/[.,;:!?"„“»«()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function punctuationOf(text: string): string {
  return (text.match(/[.,;:!?]/g) ?? []).join("");
}

function lower(tokens: string[]): string[] {
  return tokens.map((token) => token.toLowerCase());
}

function sameMultiset(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((token, index) => token === sortedB[index]);
}

function levenshtein(a: string, b: string): number {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const grid: number[][] = Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
  for (let i = 0; i < rows; i += 1) grid[i][0] = i;
  for (let j = 0; j < cols; j += 1) grid[0][j] = j;
  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      grid[i][j] = Math.min(grid[i - 1][j] + 1, grid[i][j - 1] + 1, grid[i - 1][j - 1] + cost);
    }
  }
  return grid[rows - 1][cols - 1];
}

function stemOf(word: string): string {
  return word.replace(/(en|e|st|et|est|te|ten|test|tet|t)$/, "");
}

function shareStem(a: string, b: string): boolean {
  const shortest = Math.min(a.length, b.length);
  if (shortest < 3) return false;
  const stem = a.slice(0, Math.max(3, shortest - 2)).toLowerCase();
  return b.toLowerCase().startsWith(stem);
}

export function classify(wrong: string, right: string): MistakeCategory {
  const wrongText = wrong.trim();
  const rightText = right.trim();
  if (!wrongText || !rightText || wrongText === rightText) return "sonstiges";

  const wrongTokens = tokenize(wrongText);
  const rightTokens = tokenize(rightText);
  const w = lower(wrongTokens);
  const r = lower(rightTokens);

  // Only the punctuation moved.
  if (w.join(" ") === r.join(" ") && punctuationOf(wrongText) !== punctuationOf(rightText)) {
    return "satzzeichen";
  }

  // Same words, different capitalisation only.
  if (w.join(" ") === r.join(" ")) {
    return "grossschreibung";
  }

  // Same words, different order.
  if (sameMultiset(w, r) && w.join(" ") !== r.join(" ")) {
    return "wortstellung";
  }

  const changed: { index: number; from: string; to: string }[] = [];
  const maxLen = Math.max(w.length, r.length);
  for (let i = 0; i < maxLen; i += 1) {
    if (w[i] !== r[i]) changed.push({ index: i, from: w[i] ?? "", to: r[i] ?? "" });
  }

  if (changed.length === 1) {
    const { index, from, to } = changed[0];
    if (ARTICLES.has(from) || ARTICLES.has(to) || POSSESSIVES.has(from) || POSSESSIVES.has(to)) return "artikel";
    if (PREPOSITIONS.has(from) || PREPOSITIONS.has(to)) return "praeposition";
    if (AUX.has(from) || AUX.has(to)) return "zeitform";

    // German capitalises nouns, so a changed capitalised word is a noun: its
    // ending is case or plural, never a verb form.
    const written = rightTokens[index] ?? "";
    const isNoun = /^[A-ZÄÖÜ]/.test(written);

    // A short added or dropped ending is declension (plural, case), not a
    // different word and not a verb conjugation.
    const added = from && to ? Math.abs(to.length - from.length) : 99;
    const prefix = Boolean(from && to) && (to.startsWith(from) || from.startsWith(to));

    // A lowercase word that only gained or lost an ending ("muss" -> "musst")
    // is a conjugation mistake. Nouns are capitalised in German, so a lowercase
    // pair sharing a stem is never the plural bucket.
    let shared = 0;
    while (shared < Math.min(from.length, to.length) && from[shared] === to[shared]) shared += 1;
    const bothLower = from === from.toLowerCase() && to === to.toLowerCase();
    if (from && to && !isNoun && bothLower && shared >= 3 && added <= 2) return "verbform";

    if (prefix && added <= 3 && (isNoun || added > 0)) return "plural";

    if (from && to && !isNoun && stemOf(from) === stemOf(to) && stemOf(from).length >= 3) {
      return "verbform";
    }
    if (from && to && levenshtein(from, to) <= 2) return "rechtschreibung";
    return "wortschatz";
  }

  if (changed.length === 2 && changed.some((item) => ARTICLES.has(item.from) || ARTICLES.has(item.to))) {
    return "artikel";
  }
  if (changed.some((item) => AUX.has(item.from) || AUX.has(item.to))) return "zeitform";
  if (changed.some((item) => PREPOSITIONS.has(item.from) || PREPOSITIONS.has(item.to))) return "praeposition";

  return "wortschatz";
}

export interface CategoryCount {
  category: MistakeCategory;
  count: number;
}

export function countByCategory(pairs: { wrong: string; right: string }[]): CategoryCount[] {
  const counts = new Map<MistakeCategory, number>();
  for (const pair of pairs) {
    const category = classify(pair.wrong, pair.right);
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);
}
