import { NextResponse } from "next/server";

import { fetchGoetheDates } from "@/lib/goethe-fetch";
import { readGoetheStore, writeGoetheStore } from "@/lib/goethe-store";

// Daily refresh of the Goethe exam dates. Triggered by the Vercel cron in
// vercel.json; can also be run by hand with ?key=<GOETHE_REFRESH_KEY>.
// On failure the last good data stays in place and the row records that the
// refresh failed, so the page can say so instead of showing stale dates as fresh.
export const maxDuration = 60;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const secret = process.env.GOETHE_REFRESH_KEY;
  const fromCron = request.headers.get("x-vercel-cron") === "1";
  if (secret && !fromCron && url.searchParams.get("key") !== secret) {
    return NextResponse.json({ error: "Not allowed." }, { status: 401 });
  }

  const previous = await readGoetheStore();
  try {
    const { dates, readAt } = await fetchGoetheDates();
    const fetchedAt = new Date().toISOString();
    const stored = await writeGoetheStore({
      payload: dates,
      fetched_at: fetchedAt,
      source_ok: true,
      note: `read ${readAt}`,
    });
    return NextResponse.json({ ok: true, stored, count: dates.length, fetched_at: fetchedAt, readAt });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    // The institute blocks requests that do not come from a real browser, so a
    // 403 here says nothing about the dates themselves. That case leaves the
    // stored read untouched instead of marking it failed.
    const blocked = message.includes("403");
    if (previous && !blocked) {
      await writeGoetheStore({
        payload: previous.payload,
        fetched_at: previous.fetched_at,
        source_ok: false,
        note: message.slice(0, 200),
      });
    }
    return NextResponse.json(
      { ok: false, blocked, error: message, kept: previous ? previous.payload.length : 0 },
      { status: blocked ? 200 : 502 },
    );
  }
}
