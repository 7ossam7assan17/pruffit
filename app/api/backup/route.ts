import { NextResponse } from "next/server";

// A nightly copy of the tables the app owns, written as one JSON file into a
// private Storage bucket. The free Supabase plan keeps no daily backup of its
// own, so this is the safety net: if a table is dropped or a bad write lands,
// the file from the night before still holds the rows.

const TABLES = [
  "access_codes",
  "code_redemptions",
  "cards",
  "device_usage",
  "goethe_dates",
  "pageviews",
  "results",
  "study_log",
  "subscriptions",
  "tts_events",
  "usage_daily",
];

const ROW_CAP = 10000;

export const maxDuration = 60;

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) {
    return NextResponse.json({ error: "backup not configured" }, { status: 503 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const key = process.env.SUPABASE_BACKUP_KEY?.trim();
  const url = (process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/$/, "");
  if (!key || !url) {
    return NextResponse.json({ error: "backup key missing" }, { status: 503 });
  }

  const headers = { apikey: key, Authorization: `Bearer ${key}` };
  const day = new Date().toISOString().slice(0, 10);
  const dump: Record<string, { rows: number; truncated: boolean; data: unknown[] }> = {};
  const failures: string[] = [];

  for (const table of TABLES) {
    try {
      const response = await fetch(
        `${url}/rest/v1/${table}?select=*&limit=${ROW_CAP}`,
        { headers, signal: AbortSignal.timeout(15000) },
      );
      if (!response.ok) {
        failures.push(`${table}: ${response.status}`);
        continue;
      }
      const rows = (await response.json()) as unknown[];
      dump[table] = { rows: rows.length, truncated: rows.length >= ROW_CAP, data: rows };
    } catch {
      failures.push(`${table}: fetch failed`);
    }
  }

  const body = JSON.stringify({ takenAt: new Date().toISOString(), tables: dump }, null, 1);
  const upload = await fetch(`${url}/storage/v1/object/backups/backup-${day}.json`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "x-upsert": "true",
    },
    body,
    signal: AbortSignal.timeout(30000),
  });

  if (!upload.ok) {
    const detail = await upload.text().catch(() => "");
    return NextResponse.json(
      { error: "upload failed", status: upload.status, detail: detail.slice(0, 200), failures },
      { status: 500 },
    );
  }

  return NextResponse.json({
    ok: true,
    file: `backup-${day}.json`,
    bytes: body.length,
    rows: Object.fromEntries(Object.entries(dump).map(([table, value]) => [table, value.rows])),
    truncated: Object.entries(dump).filter(([, value]) => value.truncated).map(([table]) => table),
    failures,
  });
}
