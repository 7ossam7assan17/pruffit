"use client";

// German speech playback that works on a phone.
//
// iPhone Safari drops the browser voice (window.speechSynthesis) in several
// situations: the silent switch is on, the audio session was just used by the
// recorder, or speak() is called outside a tap. So the primary path is a real
// audio file from /api/tts played through an <audio> element that we unlock
// inside the first tap. The browser voice stays as a fallback.

import { installAudioFocus, registerPlayer, registerSource, releaseSource, stopAllAudio } from "./audio-focus";

// 0.15 s of real silence. A zero-length WAV does not count as playback on
// iOS, so the element never gets unlocked and the later play() is rejected.
const SILENT_WAV =
  "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIA=";

let audioEl: HTMLAudioElement | null = null;
// iOS stops speech whose utterance was garbage collected, so the live one is
// held here until it ends.
let currentUtterance: SpeechSynthesisUtterance | null = null;
let unlocked = false;

// iPhone plays speech and Web Audio in the ambient session, which the Ring/Silent
// switch mutes; Safari 16.4+ lets a page ask for the media session instead.
function usePlaybackSession(): void {
  try {
    const session = (navigator as Navigator & { audioSession?: { type?: string } }).audioSession;
    if (session) session.type = "playback";
  } catch {
    // Older Safari has no session control; nothing to set.
  }
}
// Short code for the last attempt, so a screen can say what actually happened.
let speechDetail = "";

export function lastSpeechDetail(): string {
  return speechDetail;
}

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
    registerPlayer(audioEl);
  }
  return audioEl;
}

export function unlockAudio(): void {
  usePlaybackSession();
  // the audio graph itself is resumed on the first touch anywhere, so a speaker
  // tap later never pays for starting the context
  const ctx = kontext();
  if (ctx && ctx.state === "suspended") void ctx.resume();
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
  usePlaybackSession();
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
    // The device voice is a player too: it takes over from whatever is
    // still sounding.
    stopAllAudio();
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

function browserVoice(text: string, onDone?: () => void): boolean {
  return speakWithDeviceVoice(text, 0.95, onDone);
}

export type SpeakOutcome = "audio" | "browser" | "unavailable" | "failed";

// Fixed German lines are recorded ahead of time (scripts/build_tts_clips.py) and
// listed in a manifest. Playing one of those is a plain file request, so the tap
// starts the sound instead of starting a two-second generation.
let clipManifest: Record<string, string> | null = null;
let clipManifestLoading: Promise<void> | null = null;

async function clipKey(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-1", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 16);
}

// Clips a button is about to play are fetched ahead of the tap, so the tap
// itself only has to start an element that already holds the sound.
const vorgeladen = new Map<string, HTMLAudioElement>();

export function warmClips(): void {
  void clipFor("").catch(() => null);
}

// iOS needs the player to exist and hold a source before the first tap, so it is
// built at page load rather than inside the tap handler.
let entsperrt = false;

export function primeAudio(): void {
  if (typeof window === "undefined") return;
  installAudioFocus();
  const el = getAudioElement();
  el.load();
  // The first touch on the page unlocks the player, so the first speaker tap is
  // not also the first time iOS has to start audio.
  if (!entsperrt) {
    entsperrt = true;
    const entsperren = () => unlockAudio();
    document.addEventListener("touchstart", entsperren, { once: true, passive: true });
    document.addEventListener("pointerdown", entsperren, { once: true });
  }
}

// Safari ignores preload on <audio> and only starts the download on the tap.
// So a clip near the screen is fetched and decoded into memory here; the tap
// then plays a buffer that is already in RAM, with no network in the way.
let audiokontext: AudioContext | null = null;
const puffer = new Map<string, AudioBuffer>();
const laeuft = new Set<string>();

function kontext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (audiokontext) return audiokontext;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    audiokontext = new Ctor();
  } catch {
    audiokontext = null;
  }
  return audiokontext;
}

export async function preloadClip(text: string): Promise<void> {
  if (typeof window === "undefined" || !text) return;
  const url = await clipFor(text);
  if (!url) return;
  if (puffer.has(url) || laeuft.has(url)) return;
  laeuft.add(url);
  try {
    const ctx = kontext();
    if (!ctx) return;
    const antwort = await fetch(url, { cache: "force-cache" });
    if (!antwort.ok) return;
    const bytes = await antwort.arrayBuffer();
    const dekodiert = await ctx.decodeAudioData(bytes.slice(0));
    const { buffer, gain } = normalisiere(ctx, dekodiert);
    puffer.set(url, buffer);
    gewinn.set(url, gain);
  } catch {
    // decoding can fail on an old browser; the <audio> path stays as fallback
  } finally {
    laeuft.delete(url);
  }
}

// A stored clip can still carry a tail of silence and a level of its own. Both
// are fixed once, when it is decoded: the buffer is cut at the last audible
// sample and its gain is set so every clip sits at the same loudness.
const ZIEL_RMS = 0.12;

function normalisiere(ctx: AudioContext, buf: AudioBuffer): { buffer: AudioBuffer; gain: number } {
  const daten = buf.getChannelData(0);
  let letzter = daten.length - 1;
  const schwelle = 0.006;
  while (letzter > 0 && Math.abs(daten[letzter]) < schwelle) letzter -= 1;
  const ende = Math.min(daten.length, letzter + Math.round(buf.sampleRate * 0.05));
  if (ende <= 0) return { buffer: buf, gain: 1 };

  let summe = 0;
  for (let i = 0; i < ende; i += 1) summe += daten[i] * daten[i];
  const rms = Math.sqrt(summe / ende) || ZIEL_RMS;
  const gain = Math.max(0.4, Math.min(4, ZIEL_RMS / rms));

  if (ende >= daten.length - 4) return { buffer: buf, gain };
  const kurz = ctx.createBuffer(buf.numberOfChannels, ende, buf.sampleRate);
  for (let kanal = 0; kanal < buf.numberOfChannels; kanal += 1) {
    kurz.copyToChannel(buf.getChannelData(kanal).slice(0, ende), kanal);
  }
  return { buffer: kurz, gain };
}

const gewinn = new Map<string, number>();

function pufferFuer(url: string): AudioBuffer | null {
  return puffer.get(url) ?? null;
}

function spielePuffer(buf: AudioBuffer, rate: number, onDone?: () => void, url?: string): boolean {
  const ctx = kontext();
  if (!ctx) return false;
  try {
    if (ctx.state === "suspended") void ctx.resume();
    const quelle = ctx.createBufferSource();
    quelle.buffer = buf;
    quelle.playbackRate.value = rate;
    const lautstaerke = ctx.createGain();
    lautstaerke.gain.value = (url ? gewinn.get(url) ?? 1 : 1) * 1.25;
    quelle.connect(lautstaerke);
    lautstaerke.connect(ctx.destination);
    registerSource(quelle);
    quelle.onended = () => {
      releaseSource(quelle);
      onDone?.();
    };
    quelle.start(0);
    return true;
  } catch {
    return false;
  }
}

// A stored clip is started on the shared element. play() rejects with AbortError
// whenever our own load interrupts a request that was still starting, which is
// what happens right after the silent unlock clip on the same element: the sound
// is on its way, so the rejection says nothing about the file. Only an error on
// the element, or a file that never starts, is a reason to record the line again.
async function starteClip(
  el: HTMLAudioElement,
  clip: string | null,
  rate: number,
  onDone?: () => void,
): Promise<"playing" | "failed"> {
  let dateiFehler = false;
  const merkeFehler = () => {
    dateiFehler = true;
  };
  el.addEventListener("error", merkeFehler);
  try {
    if (clip) {
      el.pause();
      el.src = clip;
      el.load();
    }
    el.currentTime = 0;
    el.playbackRate = rate;
    el.onended = () => onDone?.();
    usePlaybackSession();
    try {
      await el.play();
      return "playing";
    } catch (error) {
      const name = error instanceof Error ? error.name : "";
      // Interrupted by our own load, or refused because the tap no longer counts
      // as activation: the element may still be playing, so look before judging.
      if (name === "AbortError" && !el.paused) return "playing";
    }
    if (dateiFehler) return "failed";
    // Give the file three seconds to make a sound. Nothing audible by then is a
    // file that does not play on this device.
    const gestartet = await new Promise<boolean>((fertig) => {
      const uhr = window.setTimeout(() => fertig(!el.paused && !el.ended), 3000);
      el.addEventListener(
        "playing",
        () => {
          window.clearTimeout(uhr);
          fertig(true);
        },
        { once: true },
      );
    });
    return gestartet ? "playing" : "failed";
  } finally {
    el.removeEventListener("error", merkeFehler);
  }
}

async function clipFor(text: string): Promise<string | null> {
  if (typeof window === "undefined") return null;
  if (!clipManifest && !clipManifestLoading) {
    clipManifestLoading = fetch("/audio/tts/manifest.json")
      .then((response) => (response.ok ? response.json() : {}))
      .then((data: Record<string, string>) => {
        clipManifest = data ?? {};
      })
      .catch(() => {
        clipManifest = {};
      });
  }
  if (clipManifestLoading) await clipManifestLoading;
  return clipManifest?.[await clipKey(text)] ?? null;
}

// When the speech service answers 429 or 502 it is out of quota or down, and it
// stays that way for a while. Asking again for every word costs the learner a
// round trip of silence each time, so the browser voice is used straight away
// for the next ten minutes.
import { SPEECH_RATE } from "./speed";

let ttsDownUntil = 0;
const TTS_RETRY_MS = 10 * 60 * 1000;

export async function speakGerman(
  text: string,
  onDone?: () => void,
  options: { rate?: number } = {},
): Promise<SpeakOutcome> {
  if (!text.trim()) {
    speechDetail = "empty-text";
    return "failed";
  }
  // One voice at a time: a new request stops whatever is still playing,
  // including an exam recording or a dialogue line on the same page.
  stopAllAudio();
  const el = getAudioElement();

  // A line the platform already recorded: play the file, no server in the way.
  // The tap must make a sound now. If the clip list is slow, the device voice
  // starts instead of leaving the button waiting on a file that may not exist.
  const clip = await Promise.race([
    clipFor(text),
    new Promise<null>((fertig) => window.setTimeout(() => fertig(null), 1200)),
  ]);
  if (clip) {
    // decoded into memory already: start it with no network and no element
    const buf = pufferFuer(clip);
    if (buf && spielePuffer(buf, options.rate ?? 1, onDone, clip)) {
      speechDetail = "played-buffer";
      return "audio";
    }
    // a clip the button already fetched: play that element, not a fresh load
    const bereit = vorgeladen.get(clip);
    const quelle = bereit ?? el;
    const gestartet = await starteClip(quelle, bereit ? null : clip, options.rate ?? 1, onDone);
    if (gestartet === "playing") {
      speechDetail = "played-clip";
      return "audio";
    }
    speechDetail = "refused";
    // The file itself did not start. That is the only case that may record the
    // line again.
  }

  if (Date.now() < ttsDownUntil) {
    speechDetail = "quota";
    return browserVoice(text, onDone) ? "browser" : "failed";
  }

  let blob: Blob;
  try {
    const controller = new AbortController();
    // A cold serverless function plus a long line can pass two seconds; cutting
    // the request there left the tap with the device voice, which the iPhone's
    // ring switch mutes. Six seconds is still short enough to feel like a wait.
    const timer = window.setTimeout(() => controller.abort(), 6000);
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
        speechDetail = "quota";
        return browserVoice(text, onDone) ? "browser" : "failed";
      }
      throw new Error("tts failed");
    }
    blob = await response.blob();
    if (blob.size < 1000) throw new Error("empty audio");
  } catch {
    speechDetail = "network";
    return browserVoice(text, onDone) ? "browser" : "failed";
  }

  // The audio element is the path that is known to make sound on iPhone: the
  // tap primed it in unlockAudio() before this await.
  const url = URL.createObjectURL(blob);
  el.src = url;
  // The learner's chosen speed, times whatever this screen asked for. Slower
  // speech is clearer German, not a different lesson.
  const wanted = (options.rate ?? 1) * SPEECH_RATE;
  el.playbackRate = Math.min(2, Math.max(0.5, wanted));
  el.onended = () => {
    URL.revokeObjectURL(url);
    onDone?.();
  };
  try {
    usePlaybackSession();
    await el.play();
    speechDetail = "played-file";
    return "audio";
  } catch {
    speechDetail = "refused";
    return browserVoice(text, onDone) ? "browser" : "failed";
  }
}

// The slow replay some screens offer next to the normal one.
export function speakGermanSlow(text: string, onDone?: () => void): Promise<SpeakOutcome> {
  return speakGerman(text, onDone, { rate: 0.75 });
}

// iOS runs one audio session per page: while a clip is playing, the session is
// "playback" and the microphone request is refused with InvalidStateError. This
// stops every sound and releases the elements before the mic is asked for.
export function silenceAllAudio(): void {
  stopSpeaking();
  if (typeof document === "undefined") return;
  document.querySelectorAll("audio").forEach((element) => {
    try {
      element.pause();
      element.currentTime = 0;
      element.removeAttribute("src");
      element.load();
    } catch {
      // a player that is already gone needs nothing
    }
  });
}

export function stopSpeaking(): void {
  stopAllAudio();
}
