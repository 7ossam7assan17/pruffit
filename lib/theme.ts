"use client";

// Three choices, not two: a student who never touches the setting follows the
// phone, and the moment they pick one it is theirs on every device they sign in
// from.

import { supabase } from "./supabase";

export type ThemeChoice = "system" | "light" | "dark";

const KEY = "pruffit.theme";

export function readChoice(): ThemeChoice {
  if (typeof window === "undefined") return "system";
  const saved = window.localStorage.getItem(KEY);
  return saved === "light" || saved === "dark" ? saved : "system";
}

export function prefersDark(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applyChoice(choice: ThemeChoice): void {
  if (typeof document === "undefined") return;
  const dark = choice === "dark" || (choice === "system" && prefersDark());
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

export async function saveChoice(choice: ThemeChoice): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    if (choice === "system") window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, choice);
  } catch {
    // storage blocked: the page still switches, it just forgets after a reload
  }
  applyChoice(choice);

  // The account keeps the same answer, so a phone and a laptop agree.
  const sb = supabase();
  if (!sb) return;
  const { data } = await sb.auth.getSession();
  if (!data.session) return;
  await sb.auth.updateUser({ data: { theme: choice } });
}

// A choice saved on the account wins on a device that has never been set.
export async function pullChoiceFromAccount(): Promise<ThemeChoice | null> {
  const sb = supabase();
  if (!sb) return null;
  const { data } = await sb.auth.getSession();
  const saved = data.session?.user.user_metadata?.theme;
  return saved === "light" || saved === "dark" || saved === "system" ? saved : null;
}
