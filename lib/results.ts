"use client";

import { supabase } from "./supabase";
import { markDayActive } from "./streak";

// Every graded attempt, kept on the device and, when signed in, in the account.
// localStorage stays the offline copy, exactly like the review cards.

export type Section = "lesen" | "hoeren" | "schreiben" | "sprechen" | "grammatik";
export type { Level } from "./levels";
import type { Level } from "./levels";

export interface SavedResult {
  id: string;
  kind: string;
  section: Section;
  level: Level;
  score: number;
  maxScore: number;
  detail: Record<string, unknown>;
  createdAt: number;
}

const KEY = "pruffit.results.v1";
const MAX_LOCAL = 300;

export function allResults(): SavedResult[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is SavedResult => {
      const value = item as Partial<SavedResult>;
      return typeof value?.id === "string" && typeof value?.score === "number";
    });
  } catch {
    return [];
  }
}

function write(results: SavedResult[]): void {
  if (typeof window === "undefined") return;
  const trimmed = [...results].sort((a, b) => b.createdAt - a.createdAt).slice(0, MAX_LOCAL);
  window.localStorage.setItem(KEY, JSON.stringify(trimmed));
}

function newId(): string {
  return `r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

interface ResultRow {
  id: string;
  user_id: string;
  kind: string;
  level: string | null;
  section: string | null;
  score: number | null;
  max_score: number | null;
  detail: Record<string, unknown> | null;
  created_at: string;
}

function toRow(result: SavedResult, userId: string) {
  return {
    id: result.id,
    user_id: userId,
    kind: result.kind,
    level: result.level,
    section: result.section,
    score: result.score,
    max_score: result.maxScore,
    detail: result.detail,
    created_at: new Date(result.createdAt).toISOString(),
  };
}

function toResult(row: ResultRow): SavedResult {
  return {
    id: row.id,
    kind: row.kind,
    section: (row.section as Section) ?? "schreiben",
    level: (row.level as Level) ?? "B1",
    score: row.score ?? 0,
    maxScore: row.max_score ?? 100,
    detail: row.detail ?? {},
    createdAt: row.created_at ? new Date(row.created_at).getTime() : Date.now(),
  };
}

// Records an attempt on this device right away and pushes it to the account in
// the background. Never blocks the UI and never throws.
export function saveResult(input: Omit<SavedResult, "id" | "createdAt"> & { id?: string }): SavedResult {
  // A finished piece of work is a day with activity, wherever it happened.
  void markDayActive();
  const result: SavedResult = {
    id: input.id ?? newId(),
    createdAt: Date.now(),
    kind: input.kind,
    section: input.section,
    level: input.level,
    score: Math.round(input.score),
    maxScore: Math.round(input.maxScore),
    detail: input.detail,
  };

  write([result, ...allResults()]);
  void pushResult(result);
  return result;
}

async function pushResult(result: SavedResult): Promise<void> {
  try {
    const sb = supabase();
    if (!sb) return;
    const { data } = await sb.auth.getSession();
    const userId = data.session?.user.id;
    if (!userId) return;
    await sb.from("results").upsert([toRow(result, userId)], { onConflict: "user_id,id" });
  } catch {
    // offline or signed out: the local copy is still correct
  }
}

// Pulls the account history into this device and pushes anything local the
// account has never seen. Same merge rule as the cards deck.
export async function syncResults(): Promise<void> {
  try {
    const sb = supabase();
    if (!sb) return;
    const { data: sessionData } = await sb.auth.getSession();
    const userId = sessionData.session?.user.id;
    if (!userId) return;

    const { data, error } = await sb.from("results").select("*").order("created_at", { ascending: false }).limit(300);
    if (error || !data) return;

    const remote = (data as ResultRow[]).map(toResult);
    const byId = new Map<string, SavedResult>();
    for (const item of remote) byId.set(item.id, item);

    const toPush: SavedResult[] = [];
    for (const item of allResults()) {
      if (!byId.has(item.id)) {
        byId.set(item.id, item);
        toPush.push(item);
      }
    }
    if (toPush.length > 0) {
      await sb.from("results").upsert(toPush.map((item) => toRow(item, userId)), { onConflict: "user_id,id" });
    }

    write([...byId.values()]);
  } catch {
    // keep the local history
  }
}

export function resultsFor(section: Section): SavedResult[] {
  return allResults().filter((item) => item.section === section);
}

export function percentOf(result: SavedResult): number {
  if (result.maxScore <= 0) return 0;
  return Math.round((result.score / result.maxScore) * 100);
}
