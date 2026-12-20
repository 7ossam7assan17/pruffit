"use client";
import { markDayActive } from "./streak";

// The mistake notebook: every question answered wrong anywhere on the site lands
// here with the answer given, the right answer and the reason, and leaves again
// only after two correct reviews in a row. It lives on the device, the same way
// the correction cards do, so a visitor without an account keeps his notebook.
export type FehlerSkill = "lesen" | "hoeren" | "wortschatz" | "grammatik" | "schreiben";

export interface FehlerEntry {
  id: string;
  skill: FehlerSkill;
  level?: string;
  question: string;
  options: string[];
  chosen: number;
  correct: number;
  why: string;
  source: string;
  createdAt: number;
  streak: number;
}

const KEY = "pruffit.fehlerheft.v1";

export const SKILL_META: Record<FehlerSkill, { ar: string; de: string }> = {
  lesen: { ar: "القراءة", de: "Lesen" },
  hoeren: { ar: "الاستماع", de: "Hören" },
  wortschatz: { ar: "المفردات", de: "Wortschatz" },
  grammatik: { ar: "القواعد", de: "Grammatik" },
  schreiben: { ar: "الكتابة", de: "Schreiben" },
};

function read(): FehlerEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is FehlerEntry =>
        typeof item === "object" && item !== null && typeof item.id === "string" && typeof item.question === "string",
    );
  } catch {
    return [];
  }
}

function write(entries: FehlerEntry[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(entries.slice(0, 400)));
    window.dispatchEvent(new Event("pruffit-fehlerheft"));
  } catch {
    // storage full or blocked: the page still works for this visit
  }
}

export function readFehler(): FehlerEntry[] {
  return read().sort((a, b) => b.createdAt - a.createdAt);
}

export function fehlerStats(entries = read()): { total: number; pending: number; cleared: number; bySkill: Record<string, number> } {
  const bySkill: Record<string, number> = {};
  for (const entry of entries) bySkill[entry.skill] = (bySkill[entry.skill] ?? 0) + 1;
  return { total: entries.length, pending: entries.length, cleared: 0, bySkill };
}

export interface WrongAnswer {
  skill: FehlerSkill;
  level?: string;
  question: string;
  options: string[];
  chosen: number;
  correct: number;
  why: string;
  source: string;
}

// Called by every exercise the moment an answer turns out wrong.
export function recordWrong(answer: WrongAnswer): void {
  // A finished piece of work is a day with activity, wherever it happened.
  void markDayActive();
  if (typeof window === "undefined") return;
  const entries = read();
  const id = `${answer.skill}:${answer.question}`.slice(0, 200);
  const existing = entries.find((entry) => entry.id === id);
  if (existing) {
    existing.chosen = answer.chosen;
    existing.correct = answer.correct;
    existing.why = answer.why || existing.why;
    existing.streak = 0;
    existing.createdAt = Date.now();
  } else {
    entries.push({
      id,
      skill: answer.skill,
      level: answer.level,
      question: answer.question,
      options: answer.options,
      chosen: answer.chosen,
      correct: answer.correct,
      why: answer.why,
      source: answer.source,
      createdAt: Date.now(),
      streak: 0,
    });
  }
  write(entries);
}

// A right answer in the review counts towards clearing the entry; two in a row
// and it leaves the notebook.
export function reviewEntry(id: string, correct: boolean): { cleared: boolean; streak: number } {
  const entries = read();
  const entry = entries.find((item) => item.id === id);
  if (!entry) return { cleared: false, streak: 0 };
  if (!correct) {
    entry.streak = 0;
    write(entries);
    return { cleared: false, streak: 0 };
  }
  entry.streak += 1;
  const cleared = entry.streak >= 2;
  write(cleared ? entries.filter((item) => item.id !== id) : entries);
  return { cleared, streak: entry.streak };
}

export function clearFehler(): void {
  write([]);
}
