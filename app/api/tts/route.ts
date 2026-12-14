import { NextResponse } from "next/server";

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
  try {
    const body = (await request.json()) as { text?: unknown };
    text = typeof body.text === "string" ? body.text.trim() : "";
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  if (!text) return NextResponse.json({ error: "Empty text." }, { status: 400 });
  if (text.length > MAX_CHARS) text = text.slice(0, MAX_CHARS);

  let lastDetail = "";

  for (const model of MODELS) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Sprich den folgenden deutschen Satz freundlich, deutlich und in normalem Tempo, wie ein Prüfer in der Goethe-Prüfung. Nur den Satz sprechen, nichts hinzufügen:\n${text}`,
                  },
                ],
              },
            ],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } },
            },
          }),
        },
      );

      if (!response.ok) {
        const body = await response.text().catch(() => "");
        lastDetail = `${model} ${response.status} ${body.slice(0, 240)}`;
        console.error("[tts]", lastDetail);
        continue;
      }

      const data = (await response.json()) as {
        candidates?: { content?: { parts?: { inlineData?: { data?: string } }[] } }[];
      };
      const base64 = data.candidates?.[0]?.content?.parts?.find((part) => part.inlineData?.data)?.inlineData
        ?.data;
      if (!base64) {
        lastDetail = `${model} returned no audio: ${JSON.stringify(data).slice(0, 240)}`;
        console.error("[tts]", lastDetail);
        continue;
      }

      const wav = pcmToWav(Buffer.from(base64, "base64"));
      return new NextResponse(new Uint8Array(wav), {
        status: 200,
        headers: {
          "Content-Type": "audio/wav",
          "Cache-Control": "public, max-age=86400",
        },
      });
    } catch {
      continue;
    }
  }

  // The detail field is temporary: it lets us tell "model not found" apart from
  // "quota exceeded" without dashboard access. Remove once the provider side is
  // settled.
  return NextResponse.json(
    { error: "Speech is unavailable right now.", detail: lastDetail || "no provider response" },
    { status: 502 },
  );
}
