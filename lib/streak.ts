"use client";

// The streak is a count of days in a row with something done, and it belongs to
// the account, not to the browser. Every day with activity lands in study_log
// (one row per day, so a second visit never counts twice); a visitor without an
// account keeps the same count on the device, and the day they sign in the two
// lists are read together.

import { supabase } from "./supabase";
import { dateKey } from "./examplan";

const KEY = "pruffit.days.v1";
const KEEP_DAYS = 120;
const LOOK_BACK_DAYS = 90;

// Saturday to Friday, the way the week is read here.
export const WEEK_LABELS = ["س", "ح", "ن", "ث", "ر", "خ", "ج"];

function readLocal(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function writeLocal(days: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...new Set(days)].sort().slice(-KEEP_DAYS)));
  } catch {
    // storage blocked: the streak still comes from the account
  }
}

function shift(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

// A day with activity. Called from the places where something is actually
// finished — a plan item, a lesson, a correction, a review card — never from a
// page load, so opening the site does not keep a streak alive by itself.
export async function markDayActive(now = new Date()): Promise<void> {
  const today = dateKey(now);
  const local = readLocal();
  if (!local.includes(today)) writeLocal([...local, today]);

  const sb = supabase();
  if (!sb) return;
  const { data } = await sb.auth.getSession();
  const user = data.session?.user;
  if (!user) return;

  await sb
    .from("study_log")
    .upsert({ user_id: user.id, kind: "visit", ref: "day", day: today }, {
      onConflict: "user_id,kind,ref,day",
      ignoreDuplicates: true,
    });
}

export async function readActiveDays(now = new Date()): Promise<string[]> {
  const days = new Set(readLocal());
  const sb = supabase();
  if (!sb) return [...days].sort();

  const { data: session } = await sb.auth.getSession();
  const user = session.session?.user;
  if (!user) return [...days].sort();

  const since = dateKey(shift(now, -LOOK_BACK_DAYS));
  const { data, error } = await sb
    .from("study_log")
    .select("day")
    .eq("user_id", user.id)
    .gte("day", since)
    .order("day", { ascending: false })
    .limit(600);

  if (!error && data) {
    for (const row of data as { day: string }[]) {
      if (row.day) days.add(row.day.slice(0, 10));
    }
  }
  return [...days].sort();
}

// Days in a row up to today. Yesterday still counts until the day is over, so a
// streak does not look broken in the morning before anything is done.
export function streakCount(days: string[], now = new Date()): number {
  const set = new Set(days);
  let cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!set.has(dateKey(cursor))) {
    cursor = shift(cursor, -1);
    if (!set.has(dateKey(cursor))) return 0;
  }
  let count = 0;
  while (set.has(dateKey(cursor))) {
    count += 1;
    cursor = shift(cursor, -1);
  }
  return count;
}

export interface WeekCell {
  key: string;
  label: string;
  done: boolean;
  today: boolean;
}

// The week as the card draws it: Saturday to Friday, today outlined, the days
// already done filled in.
export function currentWeek(days: string[], now = new Date()): WeekCell[] {
  const set = new Set(days);
  const todayKey = dateKey(now);
  // getDay() is 0 on Sunday, so Saturday sits one day back from Sunday.
  const start = shift(now, -((now.getDay() + 1) % 7));
  return Array.from({ length: 7 }, (_, index) => {
    const date = shift(start, index);
    const key = dateKey(date);
    return { key, label: WEEK_LABELS[index], done: set.has(key), today: key === todayKey };
  });
}
