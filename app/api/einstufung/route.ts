import { NextResponse } from "next/server";

import { QUESTIONS } from "@/lib/placement-bank";
import { presentedKey } from "@/lib/placement";
import { consumeServerUsage } from "@/lib/server-usage";

// Scoring for the placement test. The client holds the questions without their
// answers and asks here for each verdict; the key for a question only comes back
// after an answer for that question was sent.

const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 60;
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
    const usage = await consumeServerUsage(req, "einstufung", 300);
    if (!usage.allowed) {
      return NextResponse.json(
        { error: "انتهى حدك المجاني اليوم للاختبار. يتجدد بعد منتصف الليل بتوقيت القاهرة." },
        { status: 429 },
      );
    }

    const body = await req.json().catch(() => null);
    const op = typeof body?.op === "string" ? body.op : "";
    const rawAnswers = Array.isArray(body?.answers)
      ? body.answers
      : body?.id
        ? [{ id: body.id, choice: body.choice }]
        : [];
    if (rawAnswers.length === 0 || rawAnswers.length > 30) {
      return NextResponse.json({ error: "لا توجد إجابات في الطلب" }, { status: 400 });
    }

    const key: Record<string, { correctIndex: number; why: string; correct: boolean }> = {};
    for (const entry of rawAnswers) {
      const id = typeof entry?.id === "string" ? entry.id : "";
      const choice = typeof entry?.choice === "number" ? entry.choice : null;
      if (!id || choice === null) continue;
      const question = QUESTIONS.find((item) => item.id === id);
      if (!question) continue;
      const shuffled = presentedKey(question);
      key[id] = {
        correctIndex: shuffled.correctIndex,
        why: question.explanationAr,
        correct: choice === shuffled.correctIndex,
      };
    }

    if (op === "score") {
      const first = Object.values(key)[0];
      if (!first) return NextResponse.json({ error: "سؤال غير معروف" }, { status: 400 });
      return NextResponse.json(first);
    }
    return NextResponse.json({ key });
  } catch (error) {
    console.error("Einstufung error:", error);
    return NextResponse.json({ error: "حدث خطأ غير متوقع" }, { status: 500 });
  }
}
