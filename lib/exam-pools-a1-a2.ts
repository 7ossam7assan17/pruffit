// Which texts the A1 and A2 papers run. The bank holds far more material per
// part than one paper needs, so each level gets a fixed pick: part 1 of model 1
// takes the first text of that part, model 2 the next one, and so on. The pick
// is sorted by id, so the same paper comes back on every visit and the two
// models never share a text.
import { READING_TESTS } from "./lesen-data";
import { READING_EXTRA } from "./lesen-extra";
import { READING_EXTRA_3 } from "./lesen-extra-3";
import { BANK_LESEN } from "./bank-lesen";
import { BANK2_LESEN } from "./bank2-lesen";
import { BANK3_LESEN } from "./bank3-lesen";
import { BANK4_LESEN } from "./bank4-lesen";
import { BANK6_LESEN } from "./bank6-lesen";
import { BANK13_LESEN } from "./bank13-lesen";
import { BANK14_LESEN } from "./bank14-lesen";
import { BANK15_LESEN } from "./bank15-lesen";
import { BANK16_LESEN } from "./bank16-lesen";
import { BANK17_LESEN } from "./bank17-lesen";
import { BANK18_LESEN } from "./bank18-lesen";
import { BANK19_LESEN } from "./bank19-lesen";
import { BANK20_LESEN } from "./bank20-lesen";
import { BANK21_LESEN } from "./bank21-lesen";
import type { ReadingPart } from "./lesen-data";
import { ALLE_HOEREN, ALLE_SCHREIBEN } from "./lektion-uebung";
import type { HoerenText } from "./hoeren-data";
import type { SchreibenTask } from "./schreiben-data";

export type KleinStufe = "A1" | "A2";
export type Modell = "1" | "2";

// Official part counts: A1 has three parts in Lesen and in Hören, A2 has four in
// each (Goethe Modellsatz A1 and Modellsatz A2 Erwachsene, Kandidatenblätter).
export const TEILE: Record<KleinStufe, { lesen: number; hoeren: number; schreiben: number }> = {
  A1: { lesen: 3, hoeren: 3, schreiben: 2 },
  A2: { lesen: 4, hoeren: 4, schreiben: 2 },
};

// One reading text per part, two listening texts per part, and two writing tasks
// per paper — the same load a paper carries at B1 and B2.
const LESEN_PRO_TEIL = 1;
const HOEREN_PRO_TEIL = 2;

const ALLE_LESEN: ReadingPart[] = [
  ...READING_TESTS,
  ...READING_EXTRA,
  ...READING_EXTRA_3,
  ...BANK_LESEN,
  ...BANK2_LESEN,
  ...BANK3_LESEN,
  ...BANK4_LESEN,
  ...BANK6_LESEN,
  ...BANK13_LESEN,
  ...BANK14_LESEN,
  ...BANK15_LESEN,
  ...BANK16_LESEN,
  ...BANK17_LESEN,
  ...BANK18_LESEN,
  ...BANK19_LESEN,
  ...BANK20_LESEN,
  ...BANK21_LESEN,
];

function nachId<T extends { id: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.id.localeCompare(b.id));
}

function proTeil<T extends { part: number }>(pool: T[], teil: number, proModell: number, modell: Modell): T[] {
  const imTeil = pool.filter((item) => item.part === teil);
  const ab = modell === "1" ? 0 : proModell;
  const pick = imTeil.slice(ab, ab + proModell);
  // A part with only one text cannot fill both models; the second model then
  // runs the same text rather than leaving the part empty.
  return pick.length > 0 ? pick : imTeil.slice(0, proModell);
}

export function lesenPool(level: KleinStufe, modell: Modell): ReadingPart[] {
  const pool = nachId(ALLE_LESEN.filter((test) => test.level === level));
  const out: ReadingPart[] = [];
  for (let teil = 1; teil <= TEILE[level].lesen; teil += 1) {
    out.push(...proTeil(pool, teil, LESEN_PRO_TEIL, modell));
  }
  return out;
}

export function hoerenPool(level: KleinStufe, modell: Modell): HoerenText[] {
  const pool = nachId(ALLE_HOEREN.filter((text) => text.level === level));
  const out: HoerenText[] = [];
  for (let teil = 1; teil <= TEILE[level].hoeren; teil += 1) {
    out.push(...proTeil(pool, teil, HOEREN_PRO_TEIL, modell));
  }
  return out;
}

export function schreibenPool(level: KleinStufe, modell: Modell): SchreibenTask[] {
  const pool = nachId(ALLE_SCHREIBEN.filter((task) => task.level === level));
  const wanted = TEILE[level].schreiben;
  const ab = modell === "1" ? 0 : wanted;
  return pool.slice(ab, ab + wanted);
}
