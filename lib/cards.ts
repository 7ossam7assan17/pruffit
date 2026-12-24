import { markDayActive } from "./streak";
export interface CorrectionCard {
  id: string;
  wrong: string;
  right: string;
  note: string;
  source: string;
  createdAt: number;
  dueAt: number;
  intervalIndex: number;
  reviews: number;
  /** How often the card was missed again after being learned. */
  lapses?: number;
  /** How easily this card comes back: 2.5 is neutral, lower means sooner. */
  ease?: number;
}

// The ladder a card climbs while it is remembered, in days. It goes past three
// weeks because a word learned for an exam has to survive months, and it stops
// at seventy-five so nothing disappears for good.
export const CARD_INTERVALS_DAYS = [1, 3, 7, 16, 35, 75];
const NEUTRAL_EASE = 2.5;
const MIN_EASE = 1.3;
const MAX_EASE = 3.0;
const STORAGE_KEY = "pruffit.cards.v1";
const DAY_MS = 24 * 60 * 60 * 1000;

interface IncomingCorrection {
  original: string;
  corrected: string;
  explanation_ar: string;
}

function read(): CorrectionCard[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is CorrectionCard =>
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "string" &&
        typeof item.wrong === "string" &&
        typeof item.right === "string",
    );
  } catch {
    return [];
  }
}

function write(cards: CorrectionCard[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  } catch {
    // storage full or blocked: the review page simply keeps what it has
  }
}

function cardId(wrong: string, right: string): string {
  const base = `${wrong.trim().toLowerCase()}=>${right.trim().toLowerCase()}`;
  let hash = 0;
  for (let i = 0; i < base.length; i += 1) {
    hash = (hash * 31 + base.charCodeAt(i)) | 0;
  }
  return `c${Math.abs(hash).toString(36)}`;
}

// Every grader feeds the same deck: one card per correction, deduplicated by
// the wrong/corrected pair, scheduled 1 / 3 / 7 / 21 days out.
export function addCorrections(corrections: IncomingCorrection[] | undefined, source: string): number {
  if (!corrections || corrections.length === 0) return 0;

  const cards = read();
  const byId = new Map(cards.map((card) => [card.id, card]));
  let added = 0;

  for (const correction of corrections) {
    const wrong = (correction.original || "").trim();
    const right = (correction.corrected || "").trim();
    if (!wrong || !right || wrong.toLowerCase() === right.toLowerCase()) continue;

    const id = cardId(wrong, right);
    if (byId.has(id)) continue;

    byId.set(id, {
      id,
      wrong,
      right,
      note: (correction.explanation_ar || "").trim(),
      source,
      createdAt: Date.now(),
      // A brand new card is due immediately, so the deck is usable the moment
      // a correction comes in. intervalIndex counts successful reviews.
      dueAt: Date.now(),
      intervalIndex: 0,
      reviews: 0,
      lapses: 0,
      ease: NEUTRAL_EASE,
    });
    added += 1;
  }

  if (added > 0) write([...byId.values()]);
  return added;
}

export function allCards(): CorrectionCard[] {
  return read().sort((a, b) => a.dueAt - b.dueAt);
}

export function dueCards(now = Date.now()): CorrectionCard[] {
  return allCards().filter((card) => card.dueAt <= now);
}

export function reviewCard(id: string, rating: "easy" | "hard"): void {
  // A finished piece of work is a day with activity, wherever it happened.
  void markDayActive();
  const cards = read();
  const card = cards.find((item) => item.id === id);
  if (!card) return;

  const ease = card.ease ?? NEUTRAL_EASE;
  const lapses = card.lapses ?? 0;

  if (rating === "easy") {
    // Remembered: climb one step, and one more once the card is already old
    // enough to trust. A card that keeps coming back climbs slower.
    const step = card.intervalIndex >= 3 && lapses === 0 ? 2 : 1;
    card.intervalIndex = Math.min(card.intervalIndex + step, CARD_INTERVALS_DAYS.length - 1);
    card.ease = Math.min(MAX_EASE, ease + 0.1);
  } else {
    // Missed: back a step and due tomorrow. A card missed twice in a row starts
    // the ladder again, because the last interval clearly was too long.
    card.intervalIndex = lapses >= 1 ? 0 : Math.max(0, card.intervalIndex - 1);
    card.lapses = lapses + 1;
    card.ease = Math.max(MIN_EASE, ease - 0.2);
  }

  const base = CARD_INTERVALS_DAYS[Math.min(card.intervalIndex, CARD_INTERVALS_DAYS.length - 1)];
  const delayDays = rating === "easy"
    ? Math.max(1, Math.round(base * ((card.ease ?? NEUTRAL_EASE) / NEUTRAL_EASE)))
    : 1;

  card.reviews += 1;
  card.dueAt = Date.now() + delayDays * DAY_MS;
  write(cards);
}

export function clearCards(): void {
  write([]);
}

export function replaceAllCards(cards: CorrectionCard[]): void {
  write(cards);
}
