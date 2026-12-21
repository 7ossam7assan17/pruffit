// One face per person, the same face everywhere: the picture comes from the
// character's name, so Leila looks like Leila in chapter 1 and in chapter 9.
// Fluent 3D art, the same set the word cards use, kept to 160px and ~6 KB.

import { bildVon } from "@/lib/kurs-personen";

export default function KursAvatar({ name, label, size = 28 }: { name: string; label?: string; size?: number }) {
  return (
    <span className="kurs-avatar" style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bildVon(name)} alt={label ? `${label}: ${name}` : name} width={size} height={size} loading="lazy" decoding="async" />
    </span>
  );
}
