// The platform mark: one speech bubble with a tick inside. Deliberately
// faceless and geometric — a study platform for exam candidates, not a toy.
// Inline SVG so it stays sharp at every size and needs no network request.
export default function Mark({
  className = "",
  variant = "blue",
}: {
  className?: string;
  variant?: "blue" | "white";
}) {
  const bubble = variant === "white" ? "#ffffff" : "currentColor";
  const tick = variant === "white" ? "#0f3d2e" : "#ffffff";
  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label="PrüfFit"
      className={`text-[var(--green)] ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 5h24a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H25.5L15 43v-9h-3a7 7 0 0 1-7-7V12a7 7 0 0 1 7-7Z"
        fill={bubble}
      />
      <path
        d="M16.5 20.5 22 26l10-11"
        stroke={tick}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
