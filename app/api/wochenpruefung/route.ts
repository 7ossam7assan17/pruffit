import { NextResponse } from "next/server";

import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/supabase-config";

// One attempt per finished paper. The ranking is a count of better scores in the
// same week, so the browser never sees another visitor's data.
const TABELLE = "weekly_attempts";

const kopf = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
  "Content-Type": "application/json",
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { week?: string; score?: number; name?: string; email?: string }
    | null;
  if (!body?.week || typeof body.score !== "number") {
    return NextResponse.json({ error: "week and score are required" }, { status: 400 });
  }
  const antwort = await fetch(`${SUPABASE_URL}/rest/v1/${TABELLE}`, {
    method: "POST",
    headers: { ...kopf, Prefer: "return=minimal" },
    body: JSON.stringify([
      {
        week: body.week,
        score: Math.max(0, Math.min(25, Math.round(body.score))),
        name: body.name?.slice(0, 80) ?? null,
        email: body.email?.slice(0, 160) ?? null,
      },
    ]),
  });
  if (!antwort.ok) {
    return NextResponse.json({ error: "insert failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

export async function GET(request: Request) {
  const week = new URL(request.url).searchParams.get("week");
  if (!week) return NextResponse.json({ error: "week is required" }, { status: 400 });
  const antwort = await fetch(
    `${SUPABASE_URL}/rest/v1/${TABELLE}?week=eq.${encodeURIComponent(week)}&select=score`,
    { headers: kopf, cache: "no-store" },
  );
  if (!antwort.ok) return NextResponse.json({ error: "read failed" }, { status: 502 });
  const zeilen = (await antwort.json()) as { score: number }[];
  const scores = zeilen.map((z) => z.score);
  return NextResponse.json({
    week,
    attempts: scores.length,
    scores,
  });
}
