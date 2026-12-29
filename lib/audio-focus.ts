"use client";

// One sound at a time.
//
// Every player on the site — a sentence clip, a letter, a dialogue line, the
// exam recording — meets here. Whichever sound starts last silences the rest,
// so two taps never talk over each other.

const eigene = new Set<HTMLAudioElement>();
const quellen = new Set<AudioBufferSourceNode>();
let bereit = false;

function pauseElement(element: HTMLAudioElement, reset: boolean): void {
  try {
    if (!element.paused) element.pause();
    // Our own players always restart from the top; a recording with a scrubber
    // keeps its place, so its play button carries on where it stopped.
    if (reset && element.currentTime > 0) element.currentTime = 0;
  } catch {
    // a player that is already gone needs nothing
  }
}

// An element this module starts itself, so it is always stopped.
export function registerPlayer(element: HTMLAudioElement): void {
  eigene.add(element);
}

export function registerSource(quelle: AudioBufferSourceNode): void {
  quellen.add(quelle);
}

export function releaseSource(quelle: AudioBufferSourceNode): void {
  quellen.delete(quelle);
}

// Stops every sound except `keep`. Whoever starts the next one calls this.
export function stopAllAudio(keep?: HTMLAudioElement | null): void {
  eigene.forEach((element) => {
    if (element !== keep) pauseElement(element, true);
  });
  quellen.forEach((quelle) => {
    // The end handler must not run: it is what plays the next line of a
    // dialogue, and a stopped line is not a finished one.
    quelle.onended = null;
    try {
      quelle.stop();
    } catch {
      // a source that already finished cannot be stopped again
    }
  });
  quellen.clear();
  if (typeof document !== "undefined") {
    document.querySelectorAll("audio").forEach((element) => {
      if (element !== keep) pauseElement(element, false);
    });
  }
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}

// "play" does not bubble, but it still travels the capture path, so one
// listener on the document sees every player on the page — the exam recording,
// the dialogue player, the reading player — including players mounted later.
export function installAudioFocus(): void {
  if (bereit || typeof document === "undefined") return;
  bereit = true;
  document.addEventListener(
    "play",
    (ereignis) => {
      const ziel = ereignis.target;
      // Our own players are skipped: the speech module stops the rest itself
      // right before it starts a sound, and the silent clip that unlocks the
      // iPhone is not a sound that may cut off a word the same tap started.
      if (ziel instanceof HTMLAudioElement && !eigene.has(ziel)) stopAllAudio(ziel);
    },
    true,
  );
}
