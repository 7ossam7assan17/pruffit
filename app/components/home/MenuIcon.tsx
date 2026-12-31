// The icon set the menu uses. Lucide geometry, drawn inline so a row costs no
// extra request and the stroke weight stays the same as the rest of the page.
import type { MenuIconName } from "@/lib/nav";

type Shape =
  | { kind: "path"; d: string }
  | { kind: "circle"; cx: number; cy: number; r: number }
  | { kind: "rect"; x: number; y: number; width: number; height: number; rx: number };

const SHAPES: Record<MenuIconName, Shape[]> = {
  "book-open": [
    { kind: "path", d: "M12 5v16" },
    {
      kind: "path",
      d: "M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",
    },
  ],
  "file-pen": [
    {
      kind: "path",
      d: "M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34",
    },
    { kind: "path", d: "M14 2v5a1 1 0 0 0 1 1h5" },
    {
      kind: "path",
      d: "M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z",
    },
  ],
  "messages-square": [
    {
      kind: "path",
      d: "M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
    },
    {
      kind: "path",
      d: "M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1",
    },
  ],
  flame: [
    {
      kind: "path",
      d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
    },
  ],
  timer: [
    { kind: "path", d: "M10 2h4" },
    { kind: "path", d: "M12 14l3-3" },
    { kind: "circle", cx: 12, cy: 14, r: 8 },
  ],
  gauge: [
    { kind: "path", d: "m12 14 4-4" },
    { kind: "path", d: "M3.34 19a10 10 0 1 1 17.32 0" },
  ],
  map: [
    {
      kind: "path",
      d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
    },
    { kind: "path", d: "M15 5.764v15" },
    { kind: "path", d: "M9 3.236v15" },
  ],
  "notebook-tabs": [
    { kind: "path", d: "M2 6h4" },
    { kind: "path", d: "M2 10h4" },
    { kind: "path", d: "M2 14h4" },
    { kind: "path", d: "M2 18h4" },
    { kind: "rect", x: 4, y: 2, width: 16, height: 20, rx: 2 },
    { kind: "path", d: "M15 2v20" },
    { kind: "path", d: "M15 7h5" },
    { kind: "path", d: "M15 12h5" },
    { kind: "path", d: "M15 17h5" },
  ],
  "triangle-alert": [
    {
      kind: "path",
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
    },
    { kind: "path", d: "M12 9v4" },
    { kind: "path", d: "M12 17h.01" },
  ],
  "chart-column": [
    { kind: "path", d: "M3 3v16a2 2 0 0 0 2 2h16" },
    { kind: "path", d: "M18 17V9" },
    { kind: "path", d: "M13 17V5" },
    { kind: "path", d: "M8 17v-3" },
  ],
  "life-buoy": [
    { kind: "circle", cx: 12, cy: 12, r: 10 },
    { kind: "circle", cx: 12, cy: 12, r: 4 },
    { kind: "path", d: "m4.93 4.93 4.24 4.24" },
    { kind: "path", d: "m14.83 9.17 4.24-4.24" },
    { kind: "path", d: "m14.83 14.83 4.24 4.24" },
    { kind: "path", d: "m9.17 14.83-4.24 4.24" },
  ],
  user: [
    { kind: "path", d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" },
    { kind: "circle", cx: 12, cy: 7, r: 4 },
  ],
  "id-card": [
    { kind: "path", d: "M13 19a4 4 0 0 0-8 0" },
    { kind: "path", d: "M16 10h2" },
    { kind: "path", d: "M16 14h2" },
    { kind: "circle", cx: 9, cy: 12, r: 3 },
    { kind: "rect", x: 2, y: 5, width: 20, height: 14, rx: 2 },
  ],
};

export default function MenuIcon({
  name,
  className = "h-[21px] w-[21px]",
}: {
  name: MenuIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {SHAPES[name].map((shape, index) => {
        if (shape.kind === "circle") {
          return <circle key={index} cx={shape.cx} cy={shape.cy} r={shape.r} />;
        }
        if (shape.kind === "rect") {
          return (
            <rect key={index} x={shape.x} y={shape.y} width={shape.width} height={shape.height} rx={shape.rx} />
          );
        }
        return <path key={index} d={shape.d} />;
      })}
    </svg>
  );
}

// The small chevron that tells a row it opens something.
export function ChevronLeft() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={14}
      height={14}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

export function SearchIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}
