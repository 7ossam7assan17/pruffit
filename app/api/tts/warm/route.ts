import { NextResponse } from "next/server";

import { ALL_WORTBILDER } from "@/lib/wortbilder-data";

// Fills the audio cache ahead of time so a tap never waits on the provider.
// It only ever speaks the app's own words and example sentences, in slices, and
// stops the slice as soon as the provider refuses, so a retry can pick it up.
export const maxDuration = 60;
const WARM_TOKEN = "pruffit-warm-2f9c";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const kind = url.searchParams.get("kind") === "satz" ? "satz" : "wort";
  const from = Math.max(0, Number(url.searchParams.get("from") ?? "0"));
  const count = Math.min(Math.max(1, Number(url.searchParams.get("count") ?? "6")), 10);
  const texts = ALL_WORTBILDER.map((item) =>
    kind === "satz" ? item.beispiel : `${item.artikel ? `${item.artikel} ` : ""}${item.wort}`,
  );
  const slice = texts.slice(from, from + count);
  const done: string[] = [];
  const failed: { text: string; status: number }[] = [];
  for (const text of slice) {
    const response = await fetch(`${url.origin}/api/tts`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-tts-warm": WARM_TOKEN },
      body: JSON.stringify({ text }),
    });
    await response.arrayBuffer();
    if (response.status === 200) {
      done.push(text);
      continue;
    }
    failed.push({ text, status: response.status });
    if (response.status === 429) break;
  }
  return NextResponse.json({
    kind,
    from,
    total: texts.length,
    done: done.length,
    failed,
    next: from + slice.length,
  });
}
