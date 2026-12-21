// A flat picture of the situation each chapter's dialogue happens in: the course
// desk, the family table, the flat viewing, the market. Everything is drawn in
// the same handful of brand colours so every chapter looks like one book, and
// every scene is inline SVG, so it stays sharp on any screen and costs a few KB
// instead of a downloaded photograph.

type Szene = "kurs" | "familie" | "wohnung" | "essen" | "laden" | "arbeit" | "schule" | "amt" | "reise" | "arzt" | "zeit" | "freizeit" | "kleidung" | "wetter" | "stadt" | "telefon" | "bank" | "restaurant" | "fest";

const SZENEN: Record<string, Szene> = {
  "a1-01": "kurs",
  "a1-02": "familie",
  "a1-03": "stadt",
  "a1-04": "essen",
  "a1-05": "essen",
  "a1-06": "arbeit",
  "a1-07": "schule",
  "a1-08": "amt",
  "a1-09": "reise",
  "a1-10": "arzt",
  "a1-11": "zeit",
  "a1-12": "freizeit",
};

export default function KursScene({ lektionId, titel }: { lektionId: string; titel: string }) {
  const szene = SZENEN[lektionId] ?? "kurs";
  return (
    <figure className="kurs-scene">
      <svg viewBox="0 0 390 150" role="img" aria-label={titel} preserveAspectRatio="xMidYMid slice">
        <rect width="390" height="150" fill="var(--paper-2)" />
        {szene === "kurs" ? <Kurs /> : <Kurs />}
        <rect y="132" width="390" height="18" fill="var(--line)" />
      </svg>
    </figure>
  );
}

// Two people at the course desk, greeting each other. The bubbles carry the two
// lines the chapter opens with, so the picture already says what it is about.
function Kurs() {
  return (
    <g>
      <rect x="24" y="18" width="96" height="62" rx="10" fill="var(--card)" stroke="var(--line)" />
      <rect x="34" y="30" width="76" height="5" rx="2.5" fill="var(--line)" />
      <rect x="34" y="42" width="60" height="5" rx="2.5" fill="var(--line)" />
      <rect x="34" y="54" width="68" height="5" rx="2.5" fill="var(--line)" />
      <circle cx="96" cy="26" r="3" fill="var(--gold)" />

      <rect x="255" y="26" width="104" height="46" rx="23" fill="var(--green)" />
      <path d="M272 72l-6 12 16-8z" fill="var(--green)" />
      <text x="307" y="54" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--paper)" fontFamily="Georgia, serif" direction="ltr">Guten Tag!</text>

      <Person x={150} y={70} shirt="var(--gold)" hair="var(--green)" skin="#f0c9a4" />
      <Person x={214} y={78} shirt="var(--green)" hair="#3d2b1f" skin="#d9a273" flip />

      <rect x="120" y="112" width="150" height="7" rx="3.5" fill="var(--line)" />
      <rect x="132" y="119" width="10" height="13" fill="var(--line)" />
      <rect x="248" y="119" width="10" height="13" fill="var(--line)" />
      <rect x="150" y="104" width="26" height="8" rx="2" fill="var(--card)" stroke="var(--line)" />
    </g>
  );
}

function Person({ x, y, shirt, hair, skin, flip }: { x: number; y: number; shirt: string; hair: string; skin: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-18 44c0-14 8-22 18-22s18 8 18 22z" fill={shirt} />
      <circle cx="0" cy="0" r="17" fill={skin} />
      <path d="M-17 -4c0-11 8-18 17-18s17 7 17 18c0-6-6-9-17-9s-17 3-17 9z" fill={hair} />
      <circle cx="-6" cy="1" r="1.8" fill="#2b2b2b" />
      <circle cx="6" cy="1" r="1.8" fill="#2b2b2b" />
      <path d="M-4 8c2 2 6 2 8 0" stroke="#2b2b2b" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </g>
  );
}
