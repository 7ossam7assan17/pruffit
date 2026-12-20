"use client";

// Which plan items are ticked off today. The plan runs on calendar days, so the
// ticks are kept per day: yesterday's ticks never mark today's item done.

import { dateKey } from "./examplan";
import { markDayActive } from "./streak";

const KEY = "pruffit.plan.done.v1";

type Store = Record<string, string[]>;

function read(): Store {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Store;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function write(store: Store): void {
  if (typeof window === "undefined") return;
  try {
    // Two weeks is all the card ever looks at.
    const keep = Object.keys(store).sort().slice(-14);
    const trimmed: Store = {};
    for (const key of keep) trimmed[key] = store[key];
    window.localStorage.setItem(KEY, JSON.stringify(trimmed));
  } catch {
    // storage blocked: the plan still works, the ticks just do not persist
  }
}

export function doneTodayKeys(now = new Date()): string[] {
  return read()[dateKey(now)] ?? [];
}

export function isDoneToday(key: string, now = new Date()): boolean {
  return doneTodayKeys(now).includes(key);
}

export function setDoneToday(key: string, done: boolean, now = new Date()): string[] {
  // A finished piece of work is a day with activity, wherever it happened.
  void markDayActive();
  const store = read();
  const today = dateKey(now);
  const list = new Set(store[today] ?? []);
  if (done) list.add(key);
  else list.delete(key);
  store[today] = [...list];
  write(store);
  return store[today];
}
