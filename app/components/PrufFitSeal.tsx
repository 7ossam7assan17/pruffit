// The seal that closes a PrüfFit certificate. Everything is vector: gradients,
// strokes and text placed along the rim, so the browser print dialog draws it
// sharp instead of dropping in a picture. The rim text is placed one word (Arabic)
// or one letter (Latin) at a time and rotated around the centre, because a text
// path breaks the joining of Arabic letters and turns Latin upside down at the
// bottom of the circle.

const CX = 100;
const CY = 100;
const RIM = 75;

function ring(angleDeg: number, radius = RIM) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: CX + radius * Math.cos(rad), y: CY + radius * Math.sin(rad) };
}

const ARABIC_WORDS: { word: string; angle: number }[] = [
  { word: "شهادة", angle: 50 },
  { word: "اجتياز", angle: 16 },
  { word: "تدريبي", angle: -18 },
];

const LATIN = "Trainingszertifikat".split("");
const LATIN_FIRST = 218; // bottom-left, walking clockwise to the bottom-right
const LATIN_STEP = 4.6;

export default function PrufFitSeal({ level }: { level: "B1" | "B2" }) {
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={`PrüfFit Trainingszertifikat ${level}`}
      className="h-[150px] w-[150px] shrink-0 print:h-[32mm] print:w-[32mm]"
      style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
    >
      <defs>
        <linearGradient id="sealGold" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#fdf3c4" />
          <stop offset="38%" stopColor="#e8c56a" />
          <stop offset="62%" stopColor="#c79a2e" />
          <stop offset="100%" stopColor="#9c7615" />
        </linearGradient>
        <linearGradient id="sealRing" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#fff6cf" />
          <stop offset="45%" stopColor="#d9b455" />
          <stop offset="100%" stopColor="#8f6a10" />
        </linearGradient>
        <radialGradient id="sealInner" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0%" stopColor="#fffbe6" />
          <stop offset="55%" stopColor="#f2dfa0" />
          <stop offset="100%" stopColor="#dcc176" />
        </radialGradient>
        <filter id="sealEmboss" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="1.6" stdDeviation="1.4" floodColor="#7a5c0d" floodOpacity="0.45" />
          <feDropShadow dx="0" dy="-1" stdDeviation="0.8" floodColor="#fffdf2" floodOpacity="0.8" />
        </filter>
      </defs>

      <circle cx={CX} cy={CY} r="94" fill="url(#sealGold)" filter="url(#sealEmboss)" />
      <circle cx={CX} cy={CY} r="94" fill="none" stroke="#8f6a10" strokeOpacity="0.55" strokeWidth="1.2" />
      <circle cx={CX} cy={CY} r="86" fill="none" stroke="url(#sealRing)" strokeWidth="3" />
      <circle cx={CX} cy={CY} r="61" fill="none" stroke="#8f6a10" strokeOpacity="0.45" strokeWidth="0.9" />
      <circle cx={CX} cy={CY} r="58" fill="url(#sealInner)" stroke="#a9821c" strokeOpacity="0.45" strokeWidth="0.9" />
      <path
        d="M 42 60 A 74 74 0 0 1 148 44"
        fill="none"
        stroke="#fffdf0"
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {ARABIC_WORDS.map(({ word, angle }) => {
        const p = ring(angle);
        return (
          <text
            key={word}
            x={p.x}
            y={p.y}
            transform={`rotate(${angle} ${p.x} ${p.y})`}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="14"
            fontWeight="700"
            fill="#6b4d0c"
            fontFamily="Tahoma, Arial, sans-serif"
          >
            {word}
          </text>
        );
      })}

      {LATIN.map((char, index) => {
        const angle = LATIN_FIRST - index * LATIN_STEP;
        const p = ring(angle, RIM + 1);
        return (
          <text
            key={`${char}-${index}`}
            x={p.x}
            y={p.y}
            transform={`rotate(${angle - 180} ${p.x} ${p.y})`}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#6b4d0c"
            fontFamily="Georgia, 'Times New Roman', serif"
          >
            {char}
          </text>
        );
      })}

      <text
        x={CX}
        y="94"
        textAnchor="middle"
        fontSize="27"
        fontWeight="800"
        fill="#6b4d0c"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        PrüfFit
      </text>
      <line x1="68" y1="104" x2="132" y2="104" stroke="#8f6a10" strokeOpacity="0.5" strokeWidth="0.9" />
      <text x={CX} y="126" textAnchor="middle" fontSize="19" fontWeight="800" fill="#6b4d0c" letterSpacing="1.5">
        {level}
      </text>
    </svg>
  );
}
