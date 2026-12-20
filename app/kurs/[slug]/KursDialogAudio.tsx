"use client";

import { useSektionFertig } from "./KursLektion";

export default function KursDialogAudio({ src }: { src: string }) {
  const sektion = useSektionFertig();
  return (
    <audio
      controls
      preload="none"
      src={src}
      className="h-9 w-full max-w-[220px]"
      onEnded={() => sektion?.fertig()}
    >
      <track kind="captions" />
    </audio>
  );
}
