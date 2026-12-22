"use client";

import { supabase } from "./supabase";
import { allCards, replaceAllCards, type CorrectionCard } from "./cards";

export interface SyncResult {
  ok: boolean;
  pulled: number;
  pushed: number;
  message?: string;
}

interface CardRow {
  id: string;
  user_id: string;
  wrong: string;
  correct: string;
  note: string | null;
  source: string | null;
  created_at: string | null;
  due_at: string | null;
  interval_index: number | null;
  reviews: number | null;
}

function toCard(row: CardRow): CorrectionCard {
  return {
    id: row.id,
    wrong: row.wrong,
    right: row.correct,
    note: row.note ?? "",
    source: row.source ?? "schreiben",
    createdAt: row.created_at ? new Date(row.created_at).getTime() : Date.now(),
    dueAt: row.due_at ? new Date(row.due_at).getTime() : Date.now(),
    intervalIndex: row.interval_index ?? 0,
    reviews: row.reviews ?? 0,
  };
}

function toRow(card: CorrectionCard, userId: string) {
  return {
    id: card.id,
    user_id: userId,
    wrong: card.wrong,
    correct: card.right,
    note: card.note,
    source: card.source,
    created_at: new Date(card.createdAt).toISOString(),
    due_at: new Date(card.dueAt).toISOString(),
    interval_index: card.intervalIndex,
    reviews: card.reviews,
  };
}

// Merges the deck on this device with the one in the account: local cards that
// the account has never seen are pushed, cards only the account has are pulled,
// and for cards on both sides the more reviewed / later scheduled copy wins.
export async function syncCards(): Promise<SyncResult> {
  const sb = supabase();
  if (!sb) return { ok: false, pulled: 0, pushed: 0, message: "الحساب غير مضبوط على الموقع." };

  const { data: sessionData } = await sb.auth.getSession();
  const userId = sessionData.session?.user.id;
  if (!userId) return { ok: false, pulled: 0, pushed: 0, message: "غير مسجل الدخول." };

  const { data, error } = await sb.from("cards").select("*");
  if (error) return { ok: false, pulled: 0, pushed: 0, message: error.message };

  const remote = ((data ?? []) as CardRow[]).map(toCard);
  const byId = new Map<string, CorrectionCard>();
  for (const card of remote) byId.set(card.id, card);

  const toPush: CorrectionCard[] = [];
  for (const card of allCards()) {
    const existing = byId.get(card.id);
    if (!existing) {
      byId.set(card.id, card);
      toPush.push(card);
      continue;
    }
    if (card.reviews > existing.reviews || card.dueAt > existing.dueAt) {
      byId.set(card.id, card);
      toPush.push(card);
    }
  }

  if (toPush.length > 0) {
    const { error: upsertError } = await sb
      .from("cards")
      .upsert(toPush.map((card) => toRow(card, userId)), { onConflict: "user_id,id" });
    if (upsertError) {
      return { ok: false, pulled: remote.length, pushed: 0, message: upsertError.message };
    }
  }

  replaceAllCards([...byId.values()].sort((a, b) => a.dueAt - b.dueAt));
  return { ok: true, pulled: remote.length, pushed: toPush.length };
}

// Fire-and-forget push used after a grading or a review, so the account copy
// keeps up without blocking the page.
export async function syncCardsQuietly(): Promise<void> {
  try {
    await syncCards();
  } catch {
    // offline or signed out: the local deck is still correct
  }
}
