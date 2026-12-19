// Recording that behaves the same on every browser we support.
//
// MediaRecorder is not one thing everywhere. Chrome records webm/opus; iOS
// Safari records mp4/AAC, and Safari's own decodeAudioData refuses the file it
// just recorded. That is how an iPhone ends up with a permission that works and
// a recording that never arrives. So we take the raw samples from Web Audio and
// write the WAV ourselves: no codec choice, no decoding step, and the speech
// model always gets 16 kHz mono PCM.

import { encodeWav } from "@/lib/audio";
import { silenceAllAudio } from "@/lib/speech";

// iOS Safari keeps one audio session per page. Recording needs the
// "play-and-record" category; while a clip is playing the page is in
// "playback", and getUserMedia is then refused with InvalidStateError. So the
// session is switched, and every sound is stopped, before the mic is asked for.
type SessionNavigator = Navigator & { audioSession?: { type?: string } };

function setSession(type: "play-and-record" | "playback"): void {
  try {
    const session = (navigator as SessionNavigator).audioSession;
    if (session) session.type = type;
  } catch {
    // older Safari has no session control
  }
}

const TARGET_RATE = 16000;
const MIN_SAMPLES = TARGET_RATE / 10; // a tenth of a second is not a recording

type AudioContextCtor = typeof AudioContext;

function audioContextCtor(): AudioContextCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    AudioContext?: AudioContextCtor;
    webkitAudioContext?: AudioContextCtor;
  };
  return w.AudioContext ?? w.webkitAudioContext ?? null;
}

function named(name: string, message: string): Error {
  const error = new Error(message);
  error.name = name;
  return error;
}

function toTargetRate(input: Float32Array, from: number): Float32Array {
  if (from <= TARGET_RATE) return input;
  const ratio = from / TARGET_RATE;
  const length = Math.floor(input.length / ratio);
  const out = new Float32Array(length);
  for (let i = 0; i < length; i += 1) {
    const start = Math.floor(i * ratio);
    const end = Math.min(input.length, Math.floor((i + 1) * ratio));
    let sum = 0;
    for (let j = start; j < end; j += 1) sum += input[j];
    out[i] = end > start ? sum / (end - start) : (input[start] ?? 0);
  }
  return out;
}

export class PcmRecorder {
  readonly mimeType = "audio/wav";
  state: "inactive" | "recording" = "inactive";
  onstop: (() => void) | null = null;
  result: Blob | null = null;
  stream: MediaStream | null = null;

  private ctx: AudioContext | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private processor: ScriptProcessorNode | null = null;
  private sink: GainNode | null = null;
  private chunks: Float32Array[] = [];
  private sampleRate = TARGET_RATE;

  static supported(): boolean {
    return (
      audioContextCtor() !== null &&
      typeof navigator !== "undefined" &&
      Boolean(navigator.mediaDevices?.getUserMedia)
    );
  }

  // Build the recorder, then call start() in the same tick as the tap.
  static create(): PcmRecorder {
    return new PcmRecorder();
  }

  // Everything before the first await runs inside the user's tap, which is what
  // iOS requires: the permission request has to be the first thing the gesture
  // does, and the audio context has to exist while the gesture is still active.
  start(): Promise<void> {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      return Promise.reject(named("RecorderError", "no getUserMedia"));
    }
    // Stop the audio and switch the session first: the permission request has to
    // find a page that is not currently playing anything.
    silenceAllAudio();
    setSession("play-and-record");
    const pending = navigator.mediaDevices.getUserMedia({ audio: true });
    const Ctor = audioContextCtor();
    if (Ctor) {
      try {
        this.ctx = new Ctor();
      } catch {
        this.ctx = null;
      }
    }
    return this.attach(pending);
  }

  private async attach(pending: Promise<MediaStream>): Promise<void> {
    try {
      this.stream = await pending;
    } catch (error) {
      // Keep the browser's own name: NotAllowedError, NotFoundError, NotReadableError.
      setSession("playback");
      await this.close();
      throw error;
    }

    const ctx = this.ctx;
    if (!ctx) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
      throw named("RecorderError", "no AudioContext");
    }

    try {
      if (ctx.state === "suspended") await ctx.resume();
      this.sampleRate = ctx.sampleRate || 48000;
      const source = ctx.createMediaStreamSource(this.stream);
      const processor = ctx.createScriptProcessor(4096, 1, 1);
      this.chunks = [];
      processor.onaudioprocess = (event) => {
        if (this.state !== "recording") return;
        this.chunks.push(new Float32Array(event.inputBuffer.getChannelData(0)));
      };
      // A silent sink keeps the graph running without playing anything back.
      const sink = ctx.createGain();
      sink.gain.value = 0;
      source.connect(processor);
      processor.connect(sink);
      sink.connect(ctx.destination);
      this.source = source;
      this.processor = processor;
      this.sink = sink;
      this.state = "recording";
    } catch (error) {
      this.stream?.getTracks().forEach((track) => track.stop());
      this.stream = null;
      await this.close();
      throw named("RecorderError", error instanceof Error ? error.message : "recorder setup failed");
    }
  }

  stop(): void {
    if (this.state !== "recording") return;
    this.state = "inactive";
    const collected = this.chunks;
    const rate = this.sampleRate;
    this.chunks = [];

    // The last audio buffer lands a moment after the tap; let it in.
    window.setTimeout(() => {
      let total = 0;
      for (const chunk of collected) total += chunk.length;
      const merged = new Float32Array(total);
      let offset = 0;
      for (const chunk of collected) {
        merged.set(chunk, offset);
        offset += chunk.length;
      }
      const samples = toTargetRate(merged, rate);
      this.result = samples.length >= MIN_SAMPLES ? encodeWav(samples, TARGET_RATE) : null;
      this.stream?.getTracks().forEach((track) => track.stop());
      this.stream = null;
      void this.close();
      setSession("playback");
      this.onstop?.();
    }, 120);
  }

  // The recording, or an error the caller's catch already knows how to show.
  wav(): Blob {
    if (!this.result) {
      throw named("RecorderError", "التسجيل مجاش من الميك");
    }
    return this.result;
  }

  private async close(): Promise<void> {
    try {
      this.source?.disconnect();
      this.processor?.disconnect();
      this.sink?.disconnect();
    } catch {
      // already torn down
    }
    this.source = null;
    this.processor = null;
    this.sink = null;
    const ctx = this.ctx;
    this.ctx = null;
    if (ctx && ctx.state !== "closed") {
      try {
        await ctx.close();
      } catch {
        // Safari can throw when closing twice; nothing to do.
      }
    }
  }
}
