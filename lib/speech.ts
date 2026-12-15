"use client";

// German speech playback that works on a phone.
//
// iPhone Safari drops the browser voice (window.speechSynthesis) in several
// situations: the silent switch is on, the audio session was just used by the
// recorder, or speak() is called outside a tap. So the primary path is a real
// audio file from /api/tts played through an <audio> element that we unlock
// inside the first tap. The browser voice stays as a fallback.

// 0.15 s of real silence. A zero-length WAV does not count as playback on
// iOS, so the element never gets unlocked and the later play() is rejected.
const SILENT_WAV =
  "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIA=";

let audioEl: HTMLAudioElement | null = null;
let audioCtx: AudioContext | null = null;
let currentSource: AudioBufferSourceNode | null = null;
// iOS stops speech whose utterance was garbage collected, so the live one is
// held here until it ends.
let currentUtterance: SpeechSynthesisUtterance | null = null;
let unlocked = false;

export function getAudioElement(): HTMLAudioElement {
  if (!audioEl) {
    audioEl = new Audio();
    audioEl.preload = "auto";
    // Kept in the document so the player is inspectable and so Safari treats it
    // as a normal media element rather than a detached one. It stays 1px and
    // transparent instead of display:none: Safari can skip a hidden player.
    audioEl.setAttribute("data-pruffit-voice", "");
    audioEl.setAttribute("playsinline", "");
    audioEl.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0";
    if (typeof document !== "undefined") document.body.appendChild(audioEl);
  }
  return audioEl;
}

function audioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  return audioCtx;
}

// A running AudioContext stays unlocked for the visit, so the sound that arrives
// after the network round trip still plays on iOS without another tap.
async function playThroughContext(bytes: ArrayBuffer): Promise<boolean> {
  const context = audioContext();
  if (!context) return false;
  try {
    if (context.state === "suspended") await context.resume();
    if (context.state !== "running") return false;
    const buffer = await context.decodeAudioData(bytes.slice(0));
    stopSource();
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    source.onended = () => {
      if (currentSource === source) currentSource = null;
    };
    currentSource = source;
    source.start();
    return true;
  } catch {
    return false;
  }
}

function stopSource(): void {
  if (currentSource) {
    try {
      currentSource.stop();
    } catch {
      // already finished
    }
    currentSource = null;
  }
}

// Call synchronously inside a tap handler, before any await, so iOS marks the
// element as user-activated and later programmatic play() calls are allowed.
export function unlockAudio(): void {
  const context = audioContext();
  if (context && context.state === "suspended") void context.resume();
  if (unlocked || typeof window === "undefined") return;
  unlocked = true;
  // iPhone stops speech that starts outside a tap, so the device voice gets one
  // silent utterance here, while the tap still counts as activation.
  if (hasGermanVoice()) speakWithDeviceVoice(".", 2);
  const el = getAudioElement();
  el.src = SILENT_WAV;
  el.play().catch(() => {
    unlocked = false;
  });
}

// German voices differ by device: Chrome ships "Google Deutsch", iOS and macOS
// ship Siri and the Premium/Enhanced named voices, Windows ships Katja/Hedda.
const VOICE_HINTS = [
  "Premium", "Enhanced", "Siri", "Google", "Katja", "Hedda", "Conrad",
  "Anna", "Petra", "Helena", "Markus", "Stefan", "Marlene", "Yannick", "Viktor",
];

export function bestGermanVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const german = voices.filter((voice) => (voice.lang || "").toLowerCase().startsWith("de"));
  if (german.length === 0) return null;
  const score = (voice: SpeechSynthesisVoice) => {
    const lang = (voice.lang || "").toLowerCase();
    let points = lang === "de-de" ? 6 : 2;
    if (VOICE_HINTS.some((hint) => voice.name.includes(hint))) points += 4;
    if (voice.localService) points += 1;
    if (voice.default) points += 1;
    return points;
  };
  return [...german].sort((a, b) => score(b) - score(a))[0];
}

export function hasGermanVoice(): boolean {
  if (typeof window === "undefined" || !window.speechSynthesis) return false;
  return bestGermanVoice(window.speechSynthesis.getVoices()) !== null;
}

// Speaks with the device voice. Call it straight from the tap: iOS cuts speech
// that starts after an await, because the tap no longer counts as activation.
export function speakWithDeviceVoice(text: string, rate = 0.95, onEnd?: () => void): boolean {
  if (typeof window === "undefined" || !window.speechSynthesis || !text.trim()) return false;
  try {
    const synth = window.speechSynthesis;
    const voices = synth.getVoices();
    const voice = bestGermanVoice(voices);
    // Only refuse when the device has voices but none of them is German. An
    // empty list means the list has not loaded yet, and lang still picks German.
    if (!voice && voices.length > 0) return false;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = rate;
    if (voice) utterance.voice = voice;
    // Safari leaves the synth paused after a call interruption.
    synth.resume();
    if (synth.speaking || synth.pending) synth.cancel();
    currentUtterance = utterance;
    const clear = () => {
      if (currentUtterance === utterance) currentUtterance = null;
      onEnd?.();
    };
    utterance.onend = clear;
    utterance.onerror = clear;
    synth.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

function browserVoice(text: string): boolean {
  return speakWithDeviceVoice(text, 0.95);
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
    try {
      await el.play();
      return "audio";
    } catch {
      // A refused play() is the iPhone case; try the audio graph once, then the
      // device voice, so a tap always ends in sound or a visible message.
      const bytes = await blob.arrayBuffer();
      if (await playThroughContext(bytes)) return "audio";
      throw new Error("playback refused");
    }
  } catch {
    return browserVoice(text) ? "browser" : "failed";
  }
}

export function stopSpeaking(): void {
  stopSource();
  try {
    getAudioElement().pause();
  } catch {
    // nothing to stop
  }
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}
