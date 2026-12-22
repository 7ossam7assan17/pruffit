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

function stabil(slug: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) h = (h * 31 + slug.charCodeAt(i)) % 100003;
  return h;
}

function treffer(text: string, woerter: string[]) {
  const klein = text.toLowerCase();
  let n = 0;
  for (const wort of woerter) {
    const stamm = wort.toLowerCase().replace(/(en|er|es|e|n|s)$/, "");
    if (stamm.length >= 4 && klein.includes(stamm)) n += 1;
  }
  return n;
}

export function uebungFuer(lektion: { slug: string; level?: string; kern?: string[] }) {
  const stufe = (lektion.level ?? "A1") as Stufe;
  const woerter = lektion.kern ?? [];
  const h = stabil(lektion.slug);

  // The exercise should sound like the lesson, so the words the lesson teaches
  // decide which text and which task are picked; the slug only breaks ties.
  const hoerenPool = HOEREN.filter((text) => text.level === stufe && Boolean(text.audioSrc));
  const schreibenPool = SCHREIBEN.filter((task) => task.level === stufe);

  const beste = <T,>(pool: T[], text: (item: T) => string): T | undefined => {
    if (pool.length === 0) return undefined;
    let best = pool[h % pool.length];
    let bestScore = treffer(text(best), woerter);
    for (const item of pool) {
      const score = treffer(text(item), woerter);
      if (score > bestScore) {
        best = item;
        bestScore = score;
      }
    }
    return best;
  };

  return {
    hoeren: beste(hoerenPool, (t) => `${t.title} ${t.transcript_de}`),
    schreiben: beste(schreibenPool, (t) => `${t.title} ${t.task_de}`),
    anzahlHoeren: hoerenPool.length,
    anzahlSchreiben: schreibenPool.length,
  };
}
