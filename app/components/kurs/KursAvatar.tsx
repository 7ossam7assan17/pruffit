// One face per person, the same face everywhere: the avatar is drawn from the
// character's name, so Leila looks like Leila in chapter 1 and in chapter 9.
// Flat shapes in the brand colours, inline SVG, no image request.

const PALETTEN = [
  { shirt: "var(--green)", hair: "#3d2b1f", skin: "#f0c9a4", stil: 0 },
  { shirt: "var(--gold)", hair: "#151312", skin: "#c98f66", stil: 1 },
  { shirt: "var(--green-deep)", hair: "#7a4a26", skin: "#e8bb93", stil: 2 },
  { shirt: "var(--gold-line)", hair: "#2f2a24", skin: "#a9724c", stil: 0 },
  { shirt: "var(--green)", hair: "#b0703c", skin: "#f3d3b3", stil: 1 },
  { shirt: "var(--gold)", hair: "#241a12", skin: "#d9a273", stil: 2 },
];

function index(name: string) {
  let sum = 0;
  for (const ch of name) sum = (sum + ch.codePointAt(0)!) % 997;
  return sum % PALETTEN.length;
}

export default function KursAvatar({ name, label, size = 26 }: { name: string; label?: string; size?: number }) {
  const p = PALETTEN[index(name)];
  return (
    <span className="kurs-avatar" style={{ width: size, height: size }} title={name}>
      <svg viewBox="0 0 32 32" role="img" aria-label={label ?? name}>
        <circle cx="16" cy="16" r="16" fill={p.shirt} />
        <circle cx="16" cy="13" r="7.4" fill={p.skin} />
        {p.stil === 1 ? (
          <path d="M8.4 14c0-6 3.4-9.4 7.6-9.4S23.6 8 23.6 14c0 3.4-1.2 5-1.2 5V12c-2.6 1.4-10.2 1.4-12.8 0v7s-1.2-1.6-1.2-5z" fill={p.hair} />
        ) : p.stil === 2 ? (
          <g fill={p.hair}>
            <path d="M8.6 12.4c0-4.8 3.3-7.6 7.4-7.6s7.4 2.8 7.4 7.6c0-2.6-2.6-4-7.4-4s-7.4 1.4-7.4 4z" />
            <circle cx="16" cy="4.4" r="2.6" />
          </g>
        ) : (
          <path d="M8.6 12.4c0-4.8 3.3-7.6 7.4-7.6s7.4 2.8 7.4 7.6c0-2.6-2.6-4-7.4-4s-7.4 1.4-7.4 4z" fill={p.hair} />
        )}
        <circle cx="13.4" cy="13.6" r="0.9" fill="#2b2b2b" />
        <circle cx="18.6" cy="13.6" r="0.9" fill="#2b2b2b" />
        <path d="M14.2 16.6c1 1 2.6 1 3.6 0" stroke="#2b2b2b" strokeWidth="0.9" fill="none" strokeLinecap="round" />
        <path d="M4 32c0-6.6 5.4-10 12-10s12 3.4 12 10z" fill={p.shirt} opacity="0.9" />
      </svg>
    </span>
  );
}
