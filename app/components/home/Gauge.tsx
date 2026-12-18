// The PrüfFit score as a dial: the arc fills to the score, the pass line sits at
// 60 with its number on it, and the two part scores are marked on the same ring
// as small ticks. Everything is SVG so it stays sharp and costs no image.
// It sits on a white card now, so every stroke and label is drawn in ink.
//
// The fill is a CSS animation (`.hd-arc`, see globals.css), so this renders on
// the server and the dial still draws itself: no client component, no hydration,
// and nothing to shift after paint.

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
  const filled = (score / 100) * CIRC;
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
              <stop offset="100%" stopColor="#2558d6" />
            </linearGradient>
          </defs>

          <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} fill="none" stroke="#e6e8ec" strokeWidth={STROKE} />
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
            className="hd-arc"
            style={{ "--dash": `${CIRC}`, "--rest": `${CIRC - filled}` } as import("react").CSSProperties}
          />

          {/* the pass line, with its number outside the ring */}
          <line
            x1={targetInner.x}
            y1={targetInner.y}
            x2={targetOuter.x}
            y2={targetOuter.y}
            stroke="#0a1220"
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.85}
          />
          <g transform={`translate(${point(target, 38).x}, ${point(target, 38).y})`}>
            <rect x={-13} y={-9} width={26} height={18} rx={4} fill="#ffffff" stroke="#0a1220" strokeOpacity={0.3} />
            <text fill="#0a1220" fontSize="12" fontWeight="700" textAnchor="middle" dominantBaseline="middle">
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
                fill="#ffffff"
                stroke="#0a1220"
                strokeWidth={1.5}
                opacity={0.85}
              />
            ),
          )}
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs font-normal tracking-wide text-[var(--muted)]">درجة PrüfFit</span>
          <span className="mt-2 text-[2.5rem] font-bold leading-none text-[var(--ink)]">
            <span dir="ltr">{score}</span>
          </span>
          <span className="mt-2 text-xs font-normal text-[var(--muted)]">من 100</span>
        </div>
      </div>

      <div className="mt-4 flex w-full max-w-sm flex-col gap-2">
        {parts.map((part) => (
          <div key={part.key} className="flex items-baseline justify-between gap-4 text-sm">
            <span className="font-normal text-[var(--ink)]">
              <span dir="ltr">{part.de}</span> — {part.ar}
            </span>
            <span className="font-normal text-[var(--muted)]">
              {part.points === null ? part.detail : <span dir="ltr">{part.points} / 100</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
