"use client";

// The PrüfFit score as a dial: the arc fills to the score, the pass line sits at
// 60 with its number on it, and the two part scores are marked on the same ring
// as small ticks. Everything is SVG so it stays sharp and costs no image.

import { useEffect, useState } from "react";

const SIZE = 260;
const STROKE = 14;
const RADIUS = (SIZE - STROKE) / 2 - 12;
const CIRC = 2 * Math.PI * RADIUS;
const START = -90; // degrees, 12 o'clock

function point(value: number, offset = 0) {
  const angle = ((START + (value / 100) * 360) * Math.PI) / 180;
  return {
    x: SIZE / 2 + Math.cos(angle) * (RADIUS + offset),
    y: SIZE / 2 + Math.sin(angle) * (RADIUS + offset),
  };
}

export default function Gauge({
  score,
  target,
  parts,
}: {
  score: number;
  target: number;
  parts: { key: string; de: string; ar: string; points: number | null; detail: string }[];
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  const filled = ready ? (score / 100) * CIRC : 0;
  const targetPoint = point(target);
  const targetInner = point(target, -22);
  const targetOuter = point(target, 16);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={`درجة PrüfFit ${score} من 100، وخط النجاح ${target}`}>
          <defs>
            <linearGradient id="gaugeFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5b8bff" />
              <stop offset="100%" stopColor="#2f6bff" />
            </linearGradient>
          </defs>

          <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} fill="none" stroke="#1e293b" strokeWidth={STROKE} />
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="url(#gaugeFill)"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC - filled}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
            style={{ transition: "stroke-dashoffset 900ms cubic-bezier(0.22,0.61,0.36,1)" }}
          />

          {/* the pass line, with its number outside the ring */}
          <line
            x1={targetInner.x}
            y1={targetInner.y}
            x2={targetOuter.x}
            y2={targetOuter.y}
            stroke="#ffffff"
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.9}
          />
          <g transform={`translate(${point(target, 38).x}, ${point(target, 38).y})`}>
            <rect x={-13} y={-9} width={26} height={18} rx={4} fill="#0a1220" stroke="#ffffff" strokeOpacity={0.35} />
            <text fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle" dominantBaseline="middle">
              {target}
            </text>
          </g>

          {/* part scores as small ticks on the same ring */}
          {parts.map((part) =>
            part.points === null ? null : (
              <circle
                key={part.key}
                cx={point(part.points).x}
                cy={point(part.points).y}
                r={4}
                fill="#0a1220"
                stroke="#ffffff"
                strokeWidth={1.5}
                opacity={0.85}
              />
            ),
          )}
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[11px] font-normal tracking-wide text-white/55">درجة PrüfFit</span>
          <span className="mt-1 text-5xl font-bold leading-none text-white">
            <span dir="ltr">{score}</span>
          </span>
          <span className="mt-1 text-xs font-normal text-white/45">من ١٠٠</span>
        </div>
      </div>

      <div className="mt-4 flex w-full max-w-sm flex-col gap-2">
        {parts.map((part) => (
          <div key={part.key} className="flex items-baseline justify-between gap-3 text-sm">
            <span className="font-normal text-white/75">
              <span dir="ltr">{part.de}</span> — {part.ar}
            </span>
            <span className="font-normal text-white/55">
              {part.points === null ? part.detail : <span dir="ltr">{part.points} / 100</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
