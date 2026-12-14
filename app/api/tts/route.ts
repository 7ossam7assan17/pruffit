import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/supabase-config";

// Turns a German line into speech so the phone plays a real audio file instead
// of relying on the browser voice, which iPhone Safari often blocks silently.
const MODELS = ["gemini-3.8-flash-tts", "gemini-2.5-flash-preview-tts", "gemini-2.5-pro-preview-tts"];
const MAX_CHARS = 600;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 30;
const buckets = new Map<string, { count: number; resetAt: number }>();

function overLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = buckets.get(ip);
  if (!bucket || bucket.resetAt < now) {
    buckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > MAX_PER_WINDOW;
}

// Usage counters and a small cache, both in Supabase so they survive a cold
// start. Every call here is best-effort: audio must still work when the
// database is unreachable.
const CACHE_MAX_CHARS = 200;

function restHeaders(): Record<string, string> | null {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  // The publishable key is accepted in the apikey header only; sending it as a
  // bearer token is rejected and would silently disable the cache.
  return {
    apikey: SUPABASE_KEY,
    "Content-Type": "application/json",
  };
}

async function recordEvent(kind: "ok" | "cached" | "fail" | "quota"): Promise<void> {
  const headers = restHeaders();
  if (!headers) return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/tts_events`, {
      method: "POST",
      headers: { ...headers, Prefer: "return=minimal" },
      body: JSON.stringify({ kind }),
    });
  } catch {
    // Counting is a nicety; never fail a request over it.
  }
}

async function readCache(hash: string): Promise<Buffer | null> {
  const headers = restHeaders();
  if (!headers) return null;
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/tts_cache?hash=eq.${hash}&select=audio_b64&limit=1`,
      { headers, signal: AbortSignal.timeout(4000) },
    );
    if (!response.ok) return null;
    const rows = (await response.json()) as { audio_b64?: string }[];
    const value = rows[0]?.audio_b64;
    return value ? Buffer.from(value, "base64") : null;
  } catch {
    return null;
  }
}

async function writeCache(hash: string, textLength: number, audioB64: string): Promise<void> {
  const headers = restHeaders();
  if (!headers) return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/tts_cache`, {
      method: "POST",
      headers: { ...headers, Prefer: "return=minimal,resolution=ignore-duplicates" },
      body: JSON.stringify({ hash, text_len: textLength, audio_b64: audioB64 }),
    });
  } catch {
    // Same as above: a cache miss costs quota, not correctness.
  }
}

// Gemini TTS returns raw 16-bit little-endian PCM at 24 kHz, mono.
function pcmToWav(pcm: Buffer, sampleRate = 24000): Buffer {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "TTS is not configured." }, { status: 503 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (overLimit(ip)) {
    return NextResponse.json({ error: "Too many audio requests. Try again later." }, { status: 429 });
  }

  let text = "";
  let speakers: { name: string; voice: string }[] = [];
  try {
    const body = (await request.json()) as { text?: unknown; speakers?: unknown };
    text = typeof body.text === "string" ? body.text.trim() : "";
    if (Array.isArray(body.speakers)) {
      speakers = body.speakers
        .filter((item): item is { name: string; voice: string } => {
          const value = item as { name?: unknown; voice?: unknown };
          return typeof value?.name === "string" && typeof value?.voice === "string";
        })
        .slice(0, 2);
    }
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  if (!text) return NextResponse.json({ error: "Empty text." }, { status: 400 });
  if (text.length > MAX_CHARS) text = text.slice(0, MAX_CHARS);

  const cacheKey = createHash("sha256")
    .update(text + "|" + speakers.map((speaker) => `${speaker.name}:${speaker.voice}`).join(","))
    .digest("hex");

  // A repeated sentence is the common case: serve it from the database and never
  // touch the provider. Only short lines are cached, so the table stays small.
  if (text.length <= CACHE_MAX_CHARS) {
    const cached = await readCache(cacheKey);
    if (cached) {
      await recordEvent("cached");
      return new NextResponse(new Uint8Array(cached), {
        status: 200,
        headers: { "Content-Type": "audio/wav", "Cache-Control": "public, max-age=86400" },
      });
    }
  }

  let lastDetail = "";

  for (const model of MODELS) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          // A stalled provider call used to hold the whole route open until the
          // platform killed it; fail fast and let the next model try instead.
          signal: AbortSignal.timeout(20000),
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text:
                      speakers.length === 2
                        ? `Lies den folgenden deutschen Dialog zwischen ${speakers[0].name} und ${speakers[1].name} deutlich und in normalem Tempo vor. Jede Zeile gehört der genannten Person. Nur den Dialog sprechen, nichts hinzufügen:\n${text}`
                        : `Sprich den folgenden deutschen Satz freundlich, deutlich und in normalem Tempo, wie ein Prüfer in der Goethe-Prüfung. Nur den Satz sprechen, nichts hinzufügen:\n${text}`,
                  },
                ],
              },
            ],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig:
                speakers.length === 2
                  ? {
                      multiSpeakerVoiceConfig: {
                        speakerVoiceConfigs: speakers.map((speaker) => ({
                          speaker: speaker.name,
                          voiceConfig: { prebuiltVoiceConfig: { voiceName: speaker.voice } },
                        })),
                      },
                    }
                  : { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } },
            },
          }),
        },
      );

      if (!response.ok) {
        const body = await response.text().catch(() => "");
        lastDetail = `${model} ${response.status} ${body.slice(0, 240)}`;
        console.error("[tts]", lastDetail);
        // Quota is the expensive failure: stop at once instead of paying for
        // another model that will answer exactly the same way.
        if (response.status === 429) {
          await recordEvent("quota");
          return NextResponse.json({ error: "Speech is unavailable right now." }, { status: 502 });
        }
        // Only a missing or rejected model is worth another try.
        if (response.status === 404 || response.status === 400) continue;
        break;
      }

      const data = (await response.json()) as {
        candidates?: { content?: { parts?: { inlineData?: { data?: string } }[] } }[];
      };
      const base64 = data.candidates?.[0]?.content?.parts?.find((part) => part.inlineData?.data)?.inlineData
        ?.data;
      if (!base64) {
        lastDetail = `${model} returned no audio: ${JSON.stringify(data).slice(0, 240)}`;
        console.error("[tts]", lastDetail);
        break;
      }

      const wav = pcmToWav(Buffer.from(base64, "base64"));
      if (text.length <= CACHE_MAX_CHARS) await writeCache(cacheKey, text.length, wav.toString("base64"));
      await recordEvent("ok");
      return new NextResponse(new Uint8Array(wav), {
        status: 200,
        headers: {
          "Content-Type": "audio/wav",
          "Cache-Control": "public, max-age=86400",
        },
      });
    } catch {
      break;
    }
  }

  await recordEvent("fail");
  // Provider details stay in the server log; the browser only gets a clean line.
  console.error("[tts] all models failed", lastDetail || "no provider response");
  return NextResponse.json({ error: "Speech is unavailable right now." }, { status: 502 });
}
