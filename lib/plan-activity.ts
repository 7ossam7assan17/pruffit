"use client";

// The plan only counts work the learner actually did. An exercise page reports
// what happened here (a word listened to the end, a pronunciation recorded, an
// answer sent) and the plan reads it back, so nobody has to tick a box by hand.

import { dateKey } from "./examplan";

const KEY = "pruffit.examplan.activity.v1";
const KEEP_DAYS = 45;

type Activity = Record<string, Record<string, number>>;

function readAll(): Activity {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as Activity) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

// baseKey is the plan task without its index: "wort:der-kollege",
// "hoeren:hoeren-1-3", "grammatik:passiv-2".
export function reportPlanActivity(baseKey: string) {
  if (typeof window === "undefined" || !baseKey) return;
  try {
    const all = readAll();
    const day = dateKey(new Date());
    const today = { ...(all[day] ?? {}), [baseKey]: Date.now() };
    const next: Activity = { ...all, [day]: today };
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - KEEP_DAYS);
    const oldest = dateKey(cutoff);
    for (const key of Object.keys(next)) if (key < oldest) delete next[key];
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("pruffit:plan-activity"));
  } catch {
    // a blocked storage only costs the automatic tick, never the exercise
  }
}

export function readPlanActivity(day: string): Record<string, number> {
  return readAll()[day] ?? {};
}

// A plan item key carries a per-task index ("hoeren:abc:1") while the exercise
// reports the bare id, so a prefix match on the same id counts.
export function activityCovers(activity: Record<string, number>, itemKey: string): boolean {
  if (activity[itemKey]) return true;
  if (Object.keys(activity).some((reported) => itemKey.startsWith(`${reported}:`))) return true;
  // The grammar map records the rule that was drilled, not the plan's question
  // id, so any grammar drill answered that day covers a grammar task.
  if (itemKey.startsWith("grammatik:")) {
    return Object.keys(activity).some((reported) => reported.startsWith("grammatik:"));
  }
  return false;
}
