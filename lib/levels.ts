// The levels of the platform, in the order a learner walks them. This is the
// one place the list lives; every page that offers a level reads it from here
// instead of repeating the union.
//
// A page that picks content by level does not offer every level here: it offers
// the levels that actually have content, so a level appears the moment its
// material lands and never shows an empty list.

export const LEVELS = ["A1", "A2", "B1", "B2", "C1"] as const;
export type Level = (typeof LEVELS)[number];

/** The level written in a value, or null when it names no level. */
export function alsLevel(wert: string | undefined | null): Level | null {
  const oben = (wert ?? "").toUpperCase();
  return (LEVELS as readonly string[]).includes(oben) ? (oben as Level) : null;
}

/** The levels that appear in a set of items, in course order. */
export function stufenAus<T>(items: T[], levelVon: (item: T) => string): Level[] {
  const vorhanden = new Set(items.map((item) => levelVon(item).toUpperCase()));
  return LEVELS.filter((level) => vorhanden.has(level));
}

/** The name of the course path a level belongs to, as the pages label it. */
export function pfadName(level: string | undefined | null): string {
  const stufe = alsLevel(level);
  if (stufe === "B1" || stufe === "B2") return "مسار المتوسطين";
  if (stufe === "C1") return "مسار المتقدمين";
  return "مسار المبتدئين";
}
