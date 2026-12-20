"use client";

export default function KursDialogAudio({ src }: { src: string }) {
  return (
    <audio controls preload="none" src={src} className="h-9 w-full max-w-[220px]">
      <track kind="captions" />
    </audio>
  );
}
