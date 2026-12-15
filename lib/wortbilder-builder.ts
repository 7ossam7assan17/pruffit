import type { Thema, Wortbild } from "./wortbilder-data";

export type WordRow = [id: string, wort: string, artikel: NonNullable<Wortbild["artikel"]>, plural: string, arabisch: string, niveau: Wortbild["niveau"], beispiel: string, beispielAr: string];

export function makeWortbilder(thema: Thema, words: WordRow[]): Wortbild[] {
  return words.map(([slug, wort, artikel, plural, arabisch, niveau, beispiel, beispielAr]) => {
    const id = `${thema}-${slug}`;
    return { id, wort, artikel, plural: plural || undefined, arabisch, niveau, thema, icon: id, beispiel, beispielAr };
  });
}
