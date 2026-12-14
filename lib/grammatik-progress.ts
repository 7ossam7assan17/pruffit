"use client";

// How each grammar node scored, kept on the device. The map paints its nodes from
// this, and the first-week path picks the weakest node of the section a student
// is losing points in. An untouched node stays neutral instead of looking passed.

export interface GrammarScore {
  correct: number;
  total: number;
}

export type GrammarScores = Record<string, GrammarScore>;

const KEY = "pruffit.grammatik.v1";

export function readGrammarScores(): GrammarScores {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as GrammarScores;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function writeGrammarScores(scores: GrammarScores): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(scores));
  } catch {
    // storage blocked: the map still works for this visit
  }
}
