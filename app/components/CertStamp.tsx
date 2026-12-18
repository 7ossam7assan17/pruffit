// The stamp that closes a PrüfFit certificate, drawn the way a real rubber stamp
// looks: one ink colour, two thin rings, a star, and a rim of type. Everything is
// vector, so the browser print dialog draws it sharp instead of dropping in a
// picture.
//
// The rim text is placed one letter at a time and rotated around the centre,
// because a text path turns Latin upside down at the bottom of the circle. The
// Arabic sits in the middle, where it keeps its joined letterforms.
//
// uid: prefix for the SVG ids, so more than one stamp can live on the same page
// (the stamp at the foot and the faint embossed mark at the top).
// grain: the ink speckle. It is switched off for the embossed mark so it stays
// quiet behind the text.

const CX = 100;
const CY = 100;
const RIM = 76;
const INK = "#8a6a1f";

function ring(angleDeg: number, radius = RIM) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: CX + radius * Math.cos(rad), y: CY + radius * Math.sin(rad) };
}

const TOP = "PRÜFFIT".split("");
const BOTTOM = "TRAININGSZERTIFIKAT".split("");

export default function CertStamp({
  size = 132,
  tilt = 0,
  uid = "st",
  grain = true,
  level = "B1",
  className = "",
}: {
  size?: number;
  tilt?: number;
  uid?: string;
  grain?: boolean;
  level?: "B1" | "B2";
  className?: string;
}) {
  const roughId = `${uid}-rough`;
  const grainId = `${uid}-grain`;

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label={`PrüfFit Trainingszertifikat ${level}`}
      className={`shrink-0 ${className}`.trim()}
      style={{ transform: `rotate(${tilt}deg)`, printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
    >
      <defs>
        <filter id={roughId} x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="11" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={grainId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" type="saturate" values="0" result="g" />
          <feComposite in="g" in2="SourceAlpha" operator="in" />
        </filter>
      </defs>

      {/* rings */}
      <g filter={`url(#${roughId})`} fill="none" stroke={INK}>
        <circle cx={CX} cy={CY} r="95" strokeWidth="3.2" strokeOpacity="0.9" />
        <circle cx={CX} cy={CY} r="85" strokeWidth="0.9" strokeOpacity="0.65" />
        <circle cx={CX} cy={CY} r="60" strokeWidth="0.8" strokeOpacity="0.45" />
      </g>

      {/* rim type */}
      <g filter={`url(#${roughId})`} fill={INK} fillOpacity="0.92">
        {TOP.map((char, index) => {
          const angle = -26 + index * (52 / (TOP.length - 1));
          const p = ring(angle);
          return (
            <text
              key={`t-${index}`}
              x={p.x}
              y={p.y}
              transform={`rotate(${angle} ${p.x} ${p.y})`}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="13"
              fontWeight="700"
              letterSpacing="0.5"
              fontFamily="Georgia, 'Times New Roman', serif"
            >
              {char}
            </text>
          );
        })}
        {BOTTOM.map((char, index) => {
          const angle = 218 - index * 4.5;
          const p = ring(angle);
          return (
            <text
              key={`b-${index}`}
              x={p.x}
              y={p.y}
              transform={`rotate(${angle - 180} ${p.x} ${p.y})`}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="8.6"
              fontWeight="700"
              letterSpacing="0.2"
              fontFamily="Georgia, 'Times New Roman', serif"
            >
              {char}
            </text>
          );
        })}
      </g>

      {/* centre */}
      <g filter={`url(#${roughId})`} fill={INK}>
        <path
          d="M100 62 l2.6 5.4 6 .8 -4.4 4.2 1.1 6 -5.3 -2.9 -5.3 2.9 1.1 -6 -4.4 -4.2 6 -0.8 z"
          fillOpacity="0.85"
        />
        <text x={CX} y="97" textAnchor="middle" fontSize="15.5" fontWeight="700" fillOpacity="0.95">
          شهادة تدريب
        </text>
        <line x1="74" y1="107" x2="126" y2="107" stroke={INK} strokeOpacity="0.4" strokeWidth="0.8" />
        <text
          x={CX}
          y="130"
          textAnchor="middle"
          fontSize="20"
          fontWeight="700"
          letterSpacing="1.4"
          fillOpacity="0.95"
          fontFamily="Georgia, 'Times New Roman', serif"
        >
          {level}
        </text>
      </g>

      {grain ? (
        <g filter={`url(#${grainId})`} opacity="0.14">
          <circle cx={CX} cy={CY} r="95" fill={INK} />
        </g>
      ) : null}
    </svg>
  );
}
