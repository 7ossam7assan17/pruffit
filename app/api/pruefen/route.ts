import { NextResponse } from "next/server";

import { READING_TESTS } from "@/lib/lesen-data";
import { READING_EXTRA } from "@/lib/lesen-extra";
import { READING_EXTRA_3 } from "@/lib/lesen-extra-3";
import { PRACTICE_TEXTS } from "@/lib/hoeren-data";
import { consumeServerUsage } from "@/lib/server-usage";

// The answer key stays here. The pages ship the text and the options only, and
// this route hands back the key for the questions a visitor actually answered,
// never for the whole paper.

const LESEN_KEY = new Map<string, { correctIndex: number; why: string }>();
for (const test of [...READING_TESTS, ...READING_EXTRA, ...READING_EXTRA_3]) {
  for (const question of test.questions) {
    LESEN_KEY.set(question.id, { correctIndex: question.correctIndex, why: question.explanation_ar });
  }
}

const HOEREN_KEY = new Map<string, { correctIndex: number; why: string }>();
for (const text of PRACTICE_TEXTS) {
  for (const item of text.items) {
    HOEREN_KEY.set(item.id, { correctIndex: item.correctIndex, why: item.explanation_ar });
  }
}

const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 40;
const MAX_ANSWERS = 40;
const buckets = new Map<string, number[]>();

function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function overWindow(ip: string): boolean {
  const now = Date.now();
  const hits = (buckets.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  buckets.set(ip, hits);
  if (buckets.size > 3000) {
    buckets.forEach((value, key) => {
      if (value.every((t) => now - t > WINDOW_MS)) buckets.delete(key);
    });
  }
  return hits.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  try {
    if (overWindow(clientIp(req))) {
      return NextResponse.json({ error: "عدد كبير من المحاولات. انتظر دقيقة وحاول مرة أخرى." }, { status: 429 });
    }
    const usage = await consumeServerUsage(req, "pruefen", 200);
    if (!usage.allowed) {
      return NextResponse.json(
        { error: "انتهى حدك المجاني اليوم للتصحيح. يتجدد بعد منتصف الليل بتوقيت القاهرة." },
        { status: 429 },
      );
    }

    const body = await req.json().catch(() => null);
    const kind = typeof body?.kind === "string" ? body.kind : "";
    const rawAnswers = Array.isArray(body?.answers) ? body.answers : [];
    const keys: Record<string, Map<string, { correctIndex: number; why: string }>> = {
      lesen: LESEN_KEY,
      hoeren: HOEREN_KEY,
    };
    if (!keys[kind]) {
      return NextResponse.json({ error: "طلب غير معروف" }, { status: 400 });
    }
    if (rawAnswers.length === 0) {
      return NextResponse.json({ key: {} });
    }
    if (rawAnswers.length > MAX_ANSWERS) {
      return NextResponse.json({ error: "عدد إجابات أكبر من المسموح" }, { status: 400 });
    }

    const key: Record<string, { correctIndex: number; why: string }> = {};
    for (const entry of rawAnswers) {
      const id = typeof entry?.id === "string" ? entry.id : "";
      const choice = typeof entry?.choice === "number" ? entry.choice : null;
      // A question is only revealed once an answer for it was actually sent.
      if (!id || choice === null) continue;
      const found = keys[kind].get(id);
      if (found) key[id] = found;
    }

    return NextResponse.json({ key });
  } catch (error) {
    console.error("Pruefen error:", error);
    return NextResponse.json({ error: "حدث خطأ غير متوقع" }, { status: 500 });
  }
}
