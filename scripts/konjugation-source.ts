// Every conjugation table the lessons carry, one row per verb.
import { KURS_LEKTIONEN } from "../lib/kurs";

export interface KonjugationsZeile {
  level: string;
  verb: string;
  ich: string;
  du: string;
  er: string;
  wir: string;
  ihr: string;
  sie: string;
}

const alle: KonjugationsZeile[] = [];
for (const lektion of KURS_LEKTIONEN as unknown as {
  id: string;
  konjugation?: Array<Record<string, string>>;
}[]) {
  for (const zeile of lektion.konjugation ?? []) {
    alle.push({
      level: lektion.id.slice(0, 2).toUpperCase(),
      verb: zeile.verb ?? "",
      ich: zeile.ich ?? "",
      du: zeile.du ?? "",
      er: zeile.er ?? "",
      wir: zeile.wir ?? "",
      ihr: zeile.ihr ?? "",
      sie: zeile.sie ?? "",
    });
  }
}

const gesehen = new Set<string>();
export const KONJUGATIONEN = alle.filter((zeile) => {
  const key = zeile.verb.toLowerCase();
  if (!key || gesehen.has(key)) return false;
  gesehen.add(key);
  return true;
});
