"use client";

// German speech playback that works on a phone.
//
// iPhone Safari drops the browser voice (window.speechSynthesis) in several
// situations: the silent switch is on, the audio session was just used by the
// recorder, or speak() is called outside a tap. So the primary path is a real
// audio file from /api/tts played through an <audio> element that we unlock
// inside the first tap. The browser voice stays as a fallback.

const SILENT_WAV =
  "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAABErAAABAAgAZGF0YQAAAAA=";

let audioEl: HTMLAudioElement | null = null;
let unlocked = false;

export function getAudioElement(): HTMLAudioElement {
  if (!audioEl) {
    audioEl = new Audio();
    audioEl.preload = "auto";
    // Kept in the document so the player is inspectable and so Safari treats it
    // as a normal media element rather than a detached one.
    audioEl.setAttribute("data-pruffit-voice", "");
    audioEl.style.display = "none";
    if (typeof document !== "undefined") document.body.appendChild(audioEl);
  }
  return audioEl;
}

// Call synchronously inside a tap handler, before any await, so iOS marks the
// element as user-activated and later programmatic play() calls are allowed.
export function unlockAudio(): void {
  if (unlocked || typeof window === "undefined") return;
  unlocked = true;
  const el = getAudioElement();
  el.src = SILENT_WAV;
  el.play().catch(() => {
    unlocked = false;
  });
}

function browserVoice(text: string): boolean {
  if (typeof window === "undefined" || !window.speechSynthesis) return false;
  try {
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = 0.95;
    const voice = synth.getVoices().find((item) => item.lang?.toLowerCase().startsWith("de"));
    if (voice) utterance.voice = voice;
    // iOS drops an utterance when cancel() runs right before speak().
    if (synth.speaking || synth.pending) {
      synth.cancel();
      window.setTimeout(() => synth.speak(utterance), 60);
    } else {
      synth.speak(utterance);
    }
    return true;
  } catch {
    return false;
  }
}

export type SpeakOutcome = "audio" | "browser" | "unavailable" | "failed";

// When the speech service answers 429 or 502 it is out of quota or down, and it
// stays that way for a while. Asking again for every word costs the learner a
// round trip of silence each time, so the browser voice is used straight away
// for the next ten minutes.
let ttsDownUntil = 0;
const TTS_RETRY_MS = 10 * 60 * 1000;

export async function speakGerman(text: string): Promise<SpeakOutcome> {
  if (!text.trim()) return "failed";
  const el = getAudioElement();

  if (Date.now() < ttsDownUntil) {
    return browserVoice(text) ? "unavailable" : "failed";
  }

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4000);
    let response: Response;
    try {
      response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      });
    } finally {
      window.clearTimeout(timer);
    }
    // 429/502 means the provider is out of quota or down. That is not a broken
    // device: try the browser voice, then tell the screen to show the text.
    if (!response.ok) {
      if (response.status === 429 || response.status === 502) {
        ttsDownUntil = Date.now() + TTS_RETRY_MS;
        browserVoice(text);
        return "unavailable";
      }
      throw new Error("tts failed");
    }
    const blob = await response.blob();
    if (blob.size < 1000) throw new Error("empty audio");
    const url = URL.createObjectURL(blob);
    el.src = url;
    el.onended = () => URL.revokeObjectURL(url);
    await el.play();
    return "audio";
  } catch {
    return browserVoice(text) ? "browser" : "failed";
  }
}

export function stopSpeaking(): void {
  try {
    getAudioElement().pause();
  } catch {
    // nothing to stop
  }
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}
