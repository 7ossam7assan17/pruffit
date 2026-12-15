// The last successful read of the institute's exam dates, kept in Supabase so a
// daily job can refresh it and the page can always show the truth about when it
// was last updated.
import { SUPABASE_KEY, SUPABASE_URL } from "./supabase-config";
import type { GoetheDate } from "./goethe-dates";

export interface GoetheStoreRow {
  payload: GoetheDate[];
  fetched_at: string;
  source_ok: boolean;
  note: string | null;
}

const TABLE = "goethe_dates";

function headers(): Record<string, string> | null {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  return { apikey: SUPABASE_KEY, "Content-Type": "application/json" };
}

export async function readGoetheStore(): Promise<GoetheStoreRow | null> {
  const h = headers();
  if (!h) return null;
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/${TABLE}?id=eq.1&select=payload,fetched_at,source_ok,note&limit=1`,
      { headers: h, signal: AbortSignal.timeout(4000) },
    );
    if (!response.ok) return null;
    const rows = (await response.json()) as GoetheStoreRow[];
    const row = rows[0];
    if (!row || !Array.isArray(row.payload) || !row.payload.length) return null;
    return row;
  } catch {
    return null;
  }
}

export async function writeGoetheStore(row: GoetheStoreRow): Promise<boolean> {
  const h = headers();
  if (!h) return false;
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}`, {
      method: "POST",
      headers: { ...h, Prefer: "return=minimal,resolution=merge-duplicates" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({ id: 1, ...row }),
    });
    return response.ok;
  } catch {
    return false;
  }
}
