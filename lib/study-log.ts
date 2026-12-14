"use client";

import { supabase } from "./supabase";

// The study trail: which plan task was finished, which grammar node was drilled,
// and on which day. Results keep graded attempts; this keeps the doing, so the
// first-week path and the progress page can show what actually happened instead
// of guessing. localStorage is the offline copy, exactly like results and cards.

export type StudyKind = "plan-task" | "grammatik" | "session";

export interface StudyEntry {
  kind: StudyKind;
  ref: string;
  day: string;
  score: number | null;
  maxScore: number | null;
  detail: Record<string, unknown>;
  createdAt: number;
}

const KEY = "pruffit.study.v1";
const MAX_LOCAL = 400;

export function dayKey(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function allStudy(): StudyEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is StudyEntry => {
      const value = item as Partial<StudyEntry>;
      return typeof value?.kind === "string" && typeof value?.ref === "string" && typeof value?.day === "string";
    });
  } catch {
    return [];
  }
}

function write(entries: StudyEntry[]): void {
  if (typeof window === "undefined") return;
  const seen = new Set<string>();
  const unique: StudyEntry[] = [];
  for (const entry of [...entries].sort((a, b) => b.createdAt - a.createdAt)) {
    const key = `${entry.kind}|${entry.ref}|${entry.day}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(entry);
  }
  try {
    window.localStorage.setItem(KEY, JSON.stringify(unique.slice(0, MAX_LOCAL)));
  } catch {
    // storage blocked: the account copy is still pushed below
  }
}

interface StudyRow {
  kind: string;
  ref: string;
  day: string;
  score: number | null;
  max_score: number | null;
  detail: Record<string, unknown> | null;
  created_at: string;
}

function toEntry(row: StudyRow): StudyEntry {
  return {
    kind: (row.kind as StudyKind) ?? "session",
    ref: row.ref,
    day: row.day,
    score: row.score,
    maxScore: row.max_score,
    detail: row.detail ?? {},
    createdAt: row.created_at ? new Date(row.created_at).getTime() : Date.now(),
  };
}

// Records the item on this device right away and pushes it to the account in the
// background. Never blocks the UI and never throws.
export function logStudy(input: {
  kind: StudyKind;
  ref: string;
  score?: number | null;
  maxScore?: number | null;
  detail?: Record<string, unknown>;
  day?: string;
}): StudyEntry {
  const entry: StudyEntry = {
    kind: input.kind,
    ref: input.ref,
    day: input.day ?? dayKey(),
    score: typeof input.score === "number" ? Math.round(input.score) : null,
    maxScore: typeof input.maxScore === "number" ? Math.round(input.maxScore) : null,
    detail: input.detail ?? {},
    createdAt: Date.now(),
  };
  write([entry, ...allStudy()]);
  void pushStudy(entry);
  return entry;
}

async function pushStudy(entry: StudyEntry): Promise<void> {
  try {
    const sb = supabase();
    if (!sb) return;
    const { data } = await sb.auth.getSession();
    const userId = data.session?.user.id;
    if (!userId) return;
    await sb.from("study_log").upsert(
      [
        {
          user_id: userId,
          kind: entry.kind,
          ref: entry.ref,
          day: entry.day,
          score: entry.score,
          max_score: entry.maxScore,
          detail: entry.detail,
          created_at: new Date(entry.createdAt).toISOString(),
        },
      ],
      { onConflict: "user_id,kind,ref,day" },
    );
  } catch {
    // offline or signed out: the local copy is still correct
  }
}

// Pulls the account trail into this device and pushes anything local the account
// has never seen. Same merge rule as results and cards.
export async function syncStudy(): Promise<void> {
  try {
    const sb = supabase();
    if (!sb) return;
    const { data: sessionData } = await sb.auth.getSession();
    const userId = sessionData.session?.user.id;
    if (!userId) return;

    const { data, error } = await sb
      .from("study_log")
      .select("kind,ref,day,score,max_score,detail,created_at")
      .order("day", { ascending: false })
      .limit(400);
    if (error || !data) return;

    const byKey = new Map<string, StudyEntry>();
    for (const entry of allStudy()) byKey.set(`${entry.kind}|${entry.ref}|${entry.day}`, entry);

    const toPush: StudyEntry[] = [];
    for (const row of data as StudyRow[]) {
      const entry = toEntry(row);
      const key = `${entry.kind}|${entry.ref}|${entry.day}`;
      if (!byKey.has(key)) toPush.push(entry);
      byKey.set(key, entry);
    }
    if (toPush.length > 0) {
      await sb.from("study_log").upsert(
        toPush.map((entry) => ({
          user_id: userId,
          kind: entry.kind,
          ref: entry.ref,
          day: entry.day,
          score: entry.score,
          max_score: entry.maxScore,
          detail: entry.detail,
          created_at: new Date(entry.createdAt).toISOString(),
        })),
        { onConflict: "user_id,kind,ref,day" },
      );
    }

    write([...byKey.values()]);
  } catch {
    // keep the local trail
  }
}

export function studyFor(entries: StudyEntry[], kind: StudyKind): StudyEntry[] {
  return entries.filter((entry) => entry.kind === kind);
}

export function doneRefsOn(entries: StudyEntry[], kind: StudyKind, day: string): Set<string> {
  return new Set(entries.filter((entry) => entry.kind === kind && entry.day === day).map((entry) => entry.ref));
}

export function studiedDays(entries: StudyEntry[], kind: StudyKind): string[] {
  return [...new Set(entries.filter((entry) => entry.kind === kind).map((entry) => entry.day))].sort();
}
