import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/supabase-config";

// Turns a German line into speech so the phone plays a real audio file instead
// of relying on the browser voice, which iPhone Safari often blocks silently.
export const maxDuration = 60;
const PROVIDER_BUDGET_MS = 52_000;
const MODELS = ["gemini-3.8-flash-tts", "gemini-2.5-flash-preview-tts"] as const;
const VOICES = new Set(["Kore", "Puck", "Charon", "Aoede"]);
const SEGMENT_MAX_CHARS = 240;
const MAX_CHARS = 600;


// Free speech with no quota: the same Edge read-aloud voices the listening bank
// was recorded with. Christoph for a man, Tanja for a woman, ten percent under
// the natural rate, which is where the exam sits. Google's models stay behind
// this as a fallback.
const EDGE_MALE = "de-DE-ChristophNeural";
const EDGE_FEMALE = "de-DE-TanjaNeural";
const EDGE_RATE = "-10%";

async function edgeSpeak(
  text: string,
  voice?: string,
  speakers: { name: string; voice: string }[] = [],
): Promise<Buffer | null> {
  // The old voice names are only a hint now: a male hint gets Christoph, anything
  // else gets Tanja. A two-speaker turn is read by Christoph so the dialogue
  // still has one consistent voice per request.
  const male = speakers.length > 0 || voice === "Puck" || voice === "Charon";
  const tts = new MsEdgeTTS();
  await tts.setMetadata(male ? EDGE_MALE : EDGE_FEMALE, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(text, { rate: EDGE_RATE });
  const chunks: Buffer[] = [];
  const done = new Promise<void>((resolve, reject) => {
    let settled = false;
    const finish = (error?: Error) => {
      if (settled) return;
      settled = true;
      if (error) reject(error);
      else resolve();
    };
    audioStream.on("data", (chunk: Buffer) => chunks.push(Buffer.from(chunk)));
    audioStream.on("end", () => finish());
    audioStream.on("close", () => finish());
    audioStream.on("error", (error: Error) => finish(error));
    setTimeout(() => finish(new Error("edge timeout")), 20_000);
  });
  try {
    await done;
  } finally {
    try {
      tts.close();
    } catch {
      // the socket may already be gone
    }
  }
  const audio = Buffer.concat(chunks);
  return audio.length > 1000 ? audio : null;
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 30;
// The cache warmer is server-side and bounded to the app's own word list, so it
// does not spend the per-visitor allowance.
const WARM_TOKEN = "pruffit-warm-2f9c";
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
      signal: AbortSignal.timeout(1200),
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
      signal: AbortSignal.timeout(1200),
      body: JSON.stringify({ hash, text_len: textLength, audio_b64: audioB64 }),
    });
  } catch {
    // Same as above: a cache miss costs quota, not correctness.
  }
}

// Every fixed line the platform ships is already a file under /audio/tts, named
// by the same short hash the browser uses. Serving it from here means a cold
// cache or a slow manifest still plays the stored recording instead of paying
// the provider for a line that was recorded weeks ago.
async function storedClip(origin: string, text: string): Promise<Buffer | null> {
  const key = createHash("sha1").update(text).digest("hex").slice(0, 16);
  try {
    const response = await fetch(`${origin}/audio/tts/${key}.mp3`, { signal: AbortSignal.timeout(2500) });
    if (!response.ok) return null;
    const type = response.headers.get("content-type") ?? "";
    if (!type.includes("audio") && !type.includes("mpeg")) return null;
    const bytes = Buffer.from(await response.arrayBuffer());
    return bytes.length > 1000 ? bytes : null;
  } catch {
    return null;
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
  const startedAt = Date.now();
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "TTS is not configured." }, { status: 503 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const warming = request.headers.get("x-tts-warm") === WARM_TOKEN;
  if (!warming && overLimit(ip)) {
    return NextResponse.json({ error: "Too many audio requests. Try again later." }, { status: 429 });
  }

  let text = "";
  let voice: string | undefined;
  let preferredModel: (typeof MODELS)[number] | undefined;
  let speakers: { name: string; voice: string }[] = [];
  try {
    const body = (await request.json()) as { text?: unknown; speakers?: unknown; voice?: unknown; model?: unknown };
    if (body.voice !== undefined) {
      if (typeof body.voice !== "string" || !VOICES.has(body.voice)) {
        return NextResponse.json({ error: "Voice not supported." }, { status: 400 });
      }
      voice = body.voice;
      preferredModel = MODELS.find((model) => model === body.model);
    }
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
  if (voice && (text.length > SEGMENT_MAX_CHARS || speakers.length)) {
    return NextResponse.json({ error: "Send one short speaker turn." }, { status: 400 });
  }
  if (text.length > MAX_CHARS) text = text.slice(0, MAX_CHARS);

  // The version is part of the key: audio cached before the text-only prompt
  // carried the instruction in the file, so it must never be served again.
  const CACHE_VERSION = "text-only-1";
  const cacheKey = createHash("sha256")
    .update(CACHE_VERSION + "|" + text + "|" + speakers.map((speaker) => `${speaker.name}:${speaker.voice}`).join(","))
    .digest("hex");

  // A line that ships as a file is the fastest answer of all: no provider, no
  // database. Only single-voice requests can be a stored clip.
  if (!voice && speakers.length === 0) {
    const stored = await storedClip(new URL(request.url).origin, text);
    if (stored) {
      await recordEvent("cached");
      return new NextResponse(new Uint8Array(stored), {
        status: 200,
        headers: { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=86400", "X-Speech-Provider": "stored" },
      });
    }
  }

  // A repeated sentence is the common case: serve it from the database and never
  // touch the provider. Only short lines are cached, so the table stays small.
  if (!voice && text.length <= CACHE_MAX_CHARS) {
    const cached = await readCache(cacheKey);
    if (cached) {
      await recordEvent("cached");
      return new NextResponse(new Uint8Array(cached), {
        status: 200,
        headers: { "Content-Type": "audio/wav", "Cache-Control": "public, max-age=86400" },
      });
    }
  }

  // Edge first: no quota, and the voice the listening bank already uses.
  try {
    const mp3 = await edgeSpeak(text, voice, speakers);
    if (mp3) {
      await recordEvent("ok");
      return new NextResponse(new Uint8Array(mp3), {
        status: 200,
        headers: { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=86400", "X-Speech-Provider": "edge" },
      });
    }
  } catch (error) {
    console.error("[tts] edge failed", error instanceof Error ? error.message : error);
  }

  let lastDetail = "";
  const attempts = preferredModel ? [preferredModel, ...MODELS.filter((model) => model !== preferredModel)] : MODELS;
  for (let index = 0; index < attempts.length; index++) {
    const model = attempts[index];
    const remaining = PROVIDER_BUDGET_MS - (Date.now() - startedAt);
    if (remaining < 2_000) break;
    const timeout = Math.floor(remaining / (attempts.length - index));
    const modern = model === "gemini-3.8-flash-tts";
    const singleVoice = voice ?? "Kore";
    // Never wrap the text in an instruction: the voice reads whatever it is
    // given, and a wrapper ends up inside the audio. Style is carried by
    // speechMetadata instead, and the model only ever sees the words to say.
    const style = "Deutsch (Deutschland), natürliche Sprechgeschwindigkeit wie in einer B2-Prüfung, ohne Musik.";
    const voiceConfig = (name: string) => modern ? { voice: name } : { prebuiltVoiceConfig: { voiceName: name } };
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
          signal: AbortSignal.timeout(timeout),
          body: JSON.stringify({
            contents: [{ role: "user", parts: [modern
              ? { text, speechMetadata: { style } }
              : { text }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: speakers.length === 2 ? {
                multiSpeakerVoiceConfig: {
                  speakerVoiceConfigs: speakers.map((speaker) => ({ speaker: speaker.name, voiceConfig: voiceConfig(speaker.voice) })),
                },
              } : { voiceConfig: voiceConfig(singleVoice) },
            },
          }),
        },
      );
      if (!response.ok) {
        lastDetail = `${model} HTTP ${response.status}`;
        if (response.status === 429) {
          await recordEvent("quota");
          return NextResponse.json({ error: "Speech quota reached. Try later." }, { status: 429 });
        }
        continue;
      }
      const data = (await response.json()) as {
        candidates?: { content?: { parts?: { inlineData?: { data?: string; mimeType?: string } }[] } }[];
      };
      const audio = data?.candidates?.[0]?.content?.parts?.find((part) => part.inlineData?.data)?.inlineData;
      if (!audio?.data) {
        lastDetail = `${model} returned no audio`;
        continue;
      }
      const bytes = Buffer.from(audio.data, "base64");
      if (bytes.length < 44 || bytes.length % 2 !== 0 || !bytes.some((value) => value !== 0)) {
        lastDetail = `${model} returned empty or invalid audio`;
        continue;
      }
      const hasWaveHeader = bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WAVE";
      const mime = audio.mimeType?.toLowerCase() ?? "";
      if (!hasWaveHeader && mime && !mime.startsWith("audio/l16") && !mime.startsWith("audio/pcm")) {
        lastDetail = `${model} returned an unsupported audio format`;
        continue;
      }
      const rate = Number(mime.match(/(?:^|;)\s*rate=(\d+)/)?.[1] ?? 24_000);
      const wav = hasWaveHeader ? bytes : pcmToWav(bytes, rate);
      if (!voice && text.length <= CACHE_MAX_CHARS) await writeCache(cacheKey, text.length, wav.toString("base64"));
      await recordEvent("ok");
      return new NextResponse(new Uint8Array(wav), {
        status: 200,
        headers: { "Content-Type": "audio/wav", "Cache-Control": "public, max-age=86400", "X-Speech-Model": model },
      });
    } catch (error) {
      lastDetail = `${model}: ${error instanceof Error ? error.name : "request error"}`;
    }
  }

  await recordEvent("fail");
  // Provider details stay in the server log; the browser only gets a clean line.
  console.error("[tts] all models failed", lastDetail || "no provider response");
  return NextResponse.json({ error: "Speech is unavailable right now." }, { status: 502 });
}
