// The stamp that closes a PrüfFit certificate. Everything is vector and drawn
// with plain strokes and text: no displacement filters and no grain, because a
// rough edge at 150px just reads as a blurry image instead of a stamp.
//
// The Latin rim text follows a text path along the top arc, so it stays crisp at
// any size. The Arabic sits horizontally in the middle, where it keeps its joined
// letterforms.

const CX = 100;
const CY = 100;
const INK = "#8a6a1f";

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
  const arcId = `${uid}-arc`;
  void grain; // kept in the signature: callers still pass it

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label={`PrüfFit Trainingszertifikat ${level}`}
      className={`shrink-0 ${className}`.trim()}
      style={{ transform: `rotate(${tilt}deg)`, printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
      shapeRendering="geometricPrecision"
    >
      <defs>
        <path id={arcId} d="M 27 100 A 73 73 0 0 1 173 100" fill="none" />
      </defs>

      <g fill="none" stroke={INK}>
        <circle cx={CX} cy={CY} r="96" strokeWidth="2.4" />
        <circle cx={CX} cy={CY} r="87" strokeWidth="0.8" strokeOpacity="0.75" />
        <circle cx={CX} cy={CY} r="64" strokeWidth="0.8" strokeOpacity="0.55" />
      </g>

      <text
        fill={INK}
        fontSize="16"
        fontWeight="700"
        letterSpacing="5.2"
        fontFamily="Georgia, 'Times New Roman', serif"
        dominantBaseline="middle"
      >
        <textPath href={`#${arcId}`} startOffset="50%" textAnchor="middle">
          PRÜFFIT
        </textPath>
      </text>

      <g fill={INK}>
        <path
          d="M100 52 l2.9 6 6.6 .9 -4.8 4.6 1.2 6.6 -5.9 -3.2 -5.9 3.2 1.2 -6.6 -4.8 -4.6 6.6 -0.9 z"
        />
        <text x={CX} y="92" textAnchor="middle" fontSize="15.5" fontWeight="700" fontFamily="Tahoma, Arial, sans-serif">
          شهادة جاهزية
        </text>
        <line x1="74" y1="102" x2="126" y2="102" stroke={INK} strokeOpacity="0.45" strokeWidth="0.9" />
        <text
          x={CX}
          y="128"
          textAnchor="middle"
          fontSize="24"
          fontWeight="700"
          letterSpacing="1.6"
          fontFamily="Georgia, 'Times New Roman', serif"
        >
          {level}
        </text>
        <text x={CX} y="149" textAnchor="middle" fontSize="8.6" fontWeight="600" fontFamily="Tahoma, Arial, sans-serif" fillOpacity="0.85">
          منصة تدريب مستقلة
        </text>
      </g>
    </svg>
  );
}
