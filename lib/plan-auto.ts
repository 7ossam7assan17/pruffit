"use client";

// The plan ticks itself off. Each item is checked as soon as the work behind it
// really happened: a listening text played to the end, a reading answered, a
// writing task handed in, a grammar drill answered, a lesson opened far enough
// (60 % of its five sections) or finished. Nothing here asks the learner to tick
// a box by hand.
import { dateKey } from "./examplan";
import { activityCovers, readPlanActivity } from "./plan-activity";
import { fertigeLektionen, geleseneSektionen } from "./kurs-progress";

// A lesson has five sections: words, explanation, conjugation, exercise,
// dialogue. Reading three of them is 60 %.
const SEKTIONEN_PRO_LEKTION = 5;
export const LEKTION_ANTEIL = 0.6;

export function lessonReached(lektionId: string): boolean {
  if (fertigeLektionen().includes(lektionId)) return true;
  const gelesen = geleseneSektionen(lektionId).length;
  return gelesen >= Math.ceil(SEKTIONEN_PRO_LEKTION * LEKTION_ANTEIL);
}

interface ItemLike {
  key: string;
  kind: string;
}

export function autoDoneToday(items: ItemLike[], now = new Date()): string[] {
  const activity = readPlanActivity(dateKey(now));
  const berichtet = Object.keys(activity);
  const erledigt: string[] = [];
  for (const item of items) {
    if (activityCovers(activity, item.key)) {
      erledigt.push(item.key);
      continue;
    }
    const kind = item.key.split(":")[0];
    if (kind === "lektion") {
      if (lessonReached(item.key.slice("lektion:".length))) erledigt.push(item.key);
      continue;
    }
    // A reading task is any reading answered today, a writing task any task
    // handed in: the plan's own key carries the day index, the exercise reports
    // the text id, so the kind is what they share.
    if (berichtet.some((reported) => reported.startsWith(`${kind}:`))) erledigt.push(item.key);
  }
  return erledigt;
}
