// One slug per word, so every word page has a stable, readable URL.
const UMLAUTS: Record<string, string> = {
  ä: "ae", ö: "oe", ü: "ue", ß: "ss",
  á: "a", à: "a", â: "a", é: "e", è: "e", ê: "e", í: "i", ì: "i",
  ó: "o", ò: "o", ô: "o", ú: "u", ù: "u", ç: "c", ñ: "n",
};

export function wordSlug(wort: string): string {
  return wort
    .toLowerCase()
    .replace(/[äöüßáàâéèêíìóòôúùçñ]/g, (letter) => UMLAUTS[letter] ?? letter)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function wordPath(wort: string): string {
  return `/wort/${wordSlug(wort)}`;
}
