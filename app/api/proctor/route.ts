import { NextResponse } from "next/server";

// A server-side trace of proctoring events, so a sitting is not recorded only in
// the candidate's own browser. It writes one line per event to the server log;
// the full list also travels with the saved attempt (see saveResult).
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const type = typeof body?.type === "string" ? body.type.slice(0, 40) : "unknown";
  const at = typeof body?.at === "number" ? new Date(body.at).toISOString() : new Date().toISOString();
  const note = typeof body?.note === "string" ? body.note.slice(0, 80) : "";
  console.log(JSON.stringify({ source: "proctor", type, at, note }));
  return NextResponse.json({ ok: true });
}
