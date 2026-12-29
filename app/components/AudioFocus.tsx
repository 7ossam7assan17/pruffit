"use client";

import { useEffect } from "react";

import { installAudioFocus } from "@/lib/audio-focus";

// Mounted once in the root layout: from then on every player on the page —
// the shared speech element, an exam recording, a dialogue line — stops the
// others when it starts, so only one sound plays at a time.
export default function AudioFocus() {
  useEffect(() => {
    installAudioFocus();
  }, []);
  return null;
}
