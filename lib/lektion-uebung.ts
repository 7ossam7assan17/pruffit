// Every lesson ends with two exercises of its own: one text to listen to and one
// task to write. The pick is stable for a lesson, so a student who comes back
// meets the same exercise instead of a new one each visit.

import { PRACTICE_TEXTS } from "./hoeren-data";
import { BANK_HOEREN } from "./bank-hoeren";
import { BANK2_HOEREN } from "./bank2-hoeren";
import { BANK3_HOEREN } from "./bank3-hoeren";
import { BANK4_HOEREN } from "./bank4-hoeren";
import { BANK5_HOEREN } from "./bank5-hoeren";
import { BANK6_HOEREN } from "./bank6-hoeren";

import { SCHREIBEN_TASKS } from "./schreiben-data";
import { SCHREIBEN_EXTRA } from "./schreiben-extra";
import { SCHREIBEN_TASKS_2 } from "./schreiben-2";
import { BANK_SCHREIBEN } from "./bank-schreiben";
import { BANK2_SCHREIBEN } from "./bank2-schreiben";
import { BANK3_SCHREIBEN } from "./bank3-schreiben";
import { BANK4_SCHREIBEN } from "./bank4-schreiben";

type Stufe = "A1" | "A2" | "B1" | "B2";

const HOEREN = [
  ...PRACTICE_TEXTS,
  ...BANK_HOEREN,
  ...BANK2_HOEREN,
  ...BANK3_HOEREN,
  ...BANK4_HOEREN,
  ...BANK5_HOEREN,
  ...BANK6_HOEREN,
];

const SCHREIBEN = [
  ...SCHREIBEN_TASKS,
  ...SCHREIBEN_EXTRA,
  ...SCHREIBEN_TASKS_2,
  ...BANK_SCHREIBEN,
  ...BANK2_SCHREIBEN,
  ...BANK3_SCHREIBEN,
  ...BANK4_SCHREIBEN,
];

export const ALLE_HOEREN = HOEREN;
export const ALLE_SCHREIBEN = SCHREIBEN;

function stabil(slug: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) h = (h * 31 + slug.charCodeAt(i)) % 100003;
  return h;
}

// Hand-picked, lesson by lesson: the exercise has to be about what the lesson
// teaches. A lesson with no honest match gets no card at all, which reads better
// than a listening text about a car park inside a lesson about the alphabet.
const ZUORDNUNG: Record<string, { hoeren?: string; schreiben?: string }> = {
  "b1-01": { hoeren: "gb2-h-b1-06", schreiben: "gb-s-b1-24" },
  "b1-02": { schreiben: "gb-s-b1-15" },
  "b1-03": { schreiben: "gb-s-b1-12" },
  "b1-04": { hoeren: "gb-h-b1-02", schreiben: "gb-s-b1-19" },
  "b1-05": { hoeren: "gb-h-b1-13", schreiben: "gb-s-b1-17" },
  "b1-06": { hoeren: "gb-h-b1-08", schreiben: "gb-s-b1-09" },
  "b1-07": { hoeren: "gb2-h-b1-12", schreiben: "gb-s-b1-07" },
  "b1-08": { hoeren: "gb-h-b1-10", schreiben: "gb-s-b1-22" },
  "b1-09": { hoeren: "gb-h-b1-05", schreiben: "gb-s-b1-16" },
  "b1-10": { hoeren: "gb2-h-b1-04", schreiben: "gb-s-b1-14" },
  "b1-11": { hoeren: "gb3-h-b1-15", schreiben: "gb2-s-b1-01" },
  "b1-12": { hoeren: "gb3-h-b1-11", schreiben: "gb-s-b1-08" },
  "b1-14": { hoeren: "gb-h-b1-11", schreiben: "gb-s-b1-26" },
  "b1-15": { hoeren: "b1t2-2", schreiben: "gb-s-b1-27" },
  "b1-16": { hoeren: "gb3-h-b1-04" },
  "b1-17": { hoeren: "x3-b1-5", schreiben: "gb-s-b1-25" },
  "b1-18": { hoeren: "gb4-h-b1-02", schreiben: "gb-s-b1-20" },
  "b1-19": { hoeren: "gb-h-b1-07", schreiben: "gb-s-b1-18" },
  "b1-20": { hoeren: "gb3-h-b1-08", schreiben: "gb-s-b1-13" },
  "b2-01": { hoeren: "x4-b2-2", schreiben: "m2-b2s2" },
  "b2-02": { hoeren: "x4-b2-3", schreiben: "gb-s-b2-16" },
  "b2-03": { hoeren: "gb-h-b2-13", schreiben: "gb-s-b2-26" },
  "b2-04": { hoeren: "gb-h-b2-11", schreiben: "gb-s-b2-27" },
  "b2-05": { schreiben: "gb-s-b2-18" },
  "b2-06": { schreiben: "gb-s-b2-24" },
  "b2-07": { hoeren: "x3-b2-3", schreiben: "gb-s-b2-11" },
  "b2-08": {},
  "b2-09": { schreiben: "gb-s-b2-06" },
  "b2-10": { schreiben: "gb-s-b2-14" },
  "b2-11": { hoeren: "b2-9", schreiben: "gb-s-b2-26" },
  "b2-12": { schreiben: "gb-s-b2-03" },
  "b2-13": { hoeren: "x4-b2-1", schreiben: "gb-s-b2-19" },
  "b2-14": {},
  "b2-15": { hoeren: "x4-b2-4", schreiben: "gb-s-b2-13" },
  "b2-16": { schreiben: "gb-s-b2-23" },
  "b2-17": { hoeren: "x4-b2-2", schreiben: "gb-s-b2-21" },
  "b2-18": { hoeren: "b2-2", schreiben: "gb-s-b2-07" },
  "b2-19": { hoeren: "gb-h-b2-05", schreiben: "gb-s-b2-17" },
  "b2-20": { hoeren: "b2-5", schreiben: "gb-s-b2-10" },
  "a2-01": { hoeren: "gb-h-a2-07", schreiben: "gb-s-a2-02" },
  "a2-02": { hoeren: "gb4-h-a2-04", schreiben: "gb-s-a2-06" },
  "a2-03": { hoeren: "gb-h-a2-01", schreiben: "gb-s-a2-01" },
  "a2-04": { hoeren: "gb2-h-a2-05", schreiben: "gb-s-a2-03" },
  "a2-05": { hoeren: "gb5-h-a2-02", schreiben: "gb2-s-a2-02" },
  "a2-06": { hoeren: "gb4-h-a2-01" },
  "a2-07": { hoeren: "gb3-h-a2-04" },
  "a2-08": { hoeren: "gb2-h-a2-03", schreiben: "gb2-s-a2-06" },
  "a2-09": { hoeren: "gb4-h-a2-02" },
  "a2-10": { hoeren: "gb5-h-a2-12", schreiben: "gb-s-a2-18" },
  "a2-11": { hoeren: "gb-h-a2-10", schreiben: "gb-s-a2-17" },
  "a2-12": { schreiben: "gb-s-a2-09" },
  "a2-13": { hoeren: "gb3-h-a2-07" },
  "a2-14": { hoeren: "gb4-h-a2-10", schreiben: "gb-s-a2-14" },
  "a2-15": { hoeren: "gb5-h-a2-07", schreiben: "gb-s-a2-16" },
  "a2-16": { hoeren: "gb5-h-a2-08", schreiben: "gb-s-a2-20" },
  "a2-17": { hoeren: "gb3-h-a2-05", schreiben: "gb-s-a2-07" },
  "a2-19": { hoeren: "gb5-h-a2-05" },
  "a1-01": { schreiben: "gb-s-a1-05" },
  "a1-02": { hoeren: "gb-h-a1-10", schreiben: "gb2-s-a1-06" },
  "a1-03": { schreiben: "gb-s-a1-07" },
  "a1-04": { schreiben: "gb-s-a1-20" },
  "a1-05": { hoeren: "gb-h-a1-05", schreiben: "gb-s-a1-15" },
  "a1-06": { schreiben: "gb-s-a1-13" },
  "a1-07": { hoeren: "gb-h-a1-07", schreiben: "gb-s-a1-08" },
  "a1-09": { hoeren: "gb-h-a1-03" },
  "a1-10": { hoeren: "gb-h-a1-02", schreiben: "gb2-s-a1-04" },
  "a1-11": { schreiben: "gb-s-a1-01" },
  "a1-12": { schreiben: "gb-s-a1-12" },
  "a1-13": { hoeren: "gb-h-a1-08" },
  "a1-14": { schreiben: "gb-s-a1-14" },
  "a1-15": { hoeren: "gb-h-a1-09", schreiben: "gb-s-a1-19" },
  "a1-16": { hoeren: "gb-h-a1-04", schreiben: "gb-s-a1-10" },
  "a1-18": { schreiben: "gb2-s-a1-01" },
  "a1-19": { schreiben: "gb-s-a1-03" },
  "a1-20": { schreiben: "gb-s-a1-02" },
};

export function uebungFuer(lektion: { id?: string; slug: string; level?: string }) {
  const schluessel = lektion.id ?? "";
  const zu = ZUORDNUNG[schluessel];
  if (!zu) return { hoeren: undefined, schreiben: undefined };
  return {
    hoeren: zu.hoeren ? HOEREN.find((text) => text.id === zu.hoeren) : undefined,
    schreiben: zu.schreiben ? SCHREIBEN.find((task) => task.id === zu.schreiben) : undefined,
  };
}
