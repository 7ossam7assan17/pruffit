// The platform mascot: a friendly study buddy, drawn as SVG so it stays sharp
// and light. Same blue and slate palette as the rest of the site.

export default function Mascot({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      role="img"
      aria-label="PrüfFit"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="mascotBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      {/* soft ground shadow */}
      <ellipse cx="80" cy="142" rx="40" ry="7" fill="#cbd5e1" opacity="0.55" />
      {/* body */}
      <rect x="34" y="46" width="92" height="84" rx="30" fill="url(#mascotBody)" />
      {/* headphones */}
      <path d="M30 78a50 50 0 0 1 100 0" stroke="#0f172a" strokeWidth="7" fill="none" strokeLinecap="round" />
      <rect x="18" y="70" width="16" height="30" rx="8" fill="#0f172a" />
      <rect x="126" y="70" width="16" height="30" rx="8" fill="#0f172a" />
      {/* face plate */}
      <rect x="48" y="70" width="64" height="46" rx="20" fill="#eff6ff" />
      {/* eyes */}
      <circle cx="68" cy="90" r="5.5" fill="#1e293b" />
      <circle cx="92" cy="90" r="5.5" fill="#1e293b" />
      <circle cx="70" cy="88" r="1.8" fill="#ffffff" />
      <circle cx="94" cy="88" r="1.8" fill="#ffffff" />
      {/* smile */}
      <path d="M70 103q10 8 20 0" stroke="#1e293b" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {/* pencil in hand */}
      <g transform="rotate(18 122 112)">
        <rect x="116" y="98" width="10" height="34" rx="3" fill="#f59e0b" />
        <path d="M116 132l5 10 5-10z" fill="#fbbf24" />
        <path d="M119.5 138l1.5 4 1.5-4z" fill="#1e293b" />
      </g>
      {/* little sparkle */}
      <path d="M124 34l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#93c5fd" />
    </svg>
  );
}
