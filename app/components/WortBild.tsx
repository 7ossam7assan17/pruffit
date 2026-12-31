"use client";

import { fluent3dSrc } from "@/lib/fluent3d";

// What stands where a picture would be. The set has no drawing for every word,
// and a borrowed picture would teach the wrong thing, so a word without one
// shows its own first letter in the colour of its topic: the card still looks
// finished, and nobody mistakes the gap for a loading error.
export default function WortBild({
  icon,
  wort,
  thema,
  size = 80,
  className = "",
}: {
  icon: string;
  wort: string;
  thema: string;
  size?: number;
  className?: string;
}) {
  const src = fluent3dSrc(icon);
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        className={`mx-auto block ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  const farbe = `var(--t-${thema || "default"}, var(--t-default))`;
  const letter = wort.trim().charAt(0).toUpperCase();

  return (
    <span
      aria-hidden="true"
      className={`mx-auto flex items-center justify-center rounded-xl font-bold ${className}`}
      style={{
        width: size,
        height: size,
        color: farbe,
        background: `color-mix(in srgb, ${farbe} 12%, transparent)`,
        border: `1px solid color-mix(in srgb, ${farbe} 30%, transparent)`,
        fontSize: Math.round(size * 0.44),
        lineHeight: 1,
      }}
    >
      {letter}
    </span>
  );
}
