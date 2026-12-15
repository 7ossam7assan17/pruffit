// One thin line weight for every icon on the page, so the set reads as a set.
export type IconName = "book" | "headphones" | "pen" | "mic" | "seal" | "target" | "check" | "lock" | "wallet";

const PATHS: Record<IconName, string> = {
  book: "M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15.5H6.5A2.5 2.5 0 0 0 4 21V5.5Z M19 18.5H6.5",
  headphones: "M4 14v-2a8 8 0 0 1 16 0v2 M4 14h3v6H5.5A1.5 1.5 0 0 1 4 18.5V14Z M20 14h-3v6h1.5A1.5 1.5 0 0 0 20 18.5V14Z",
  pen: "M4 20l4-1 10-10a2.5 2.5 0 0 0-3.5-3.5L4.5 15.5 4 20Z M13.5 6.5 17 10",
  mic: "M12 4a2.5 2.5 0 0 1 2.5 2.5v5a2.5 2.5 0 0 1-5 0v-5A2.5 2.5 0 0 1 12 4Z M6.5 11.5a5.5 5.5 0 0 0 11 0 M12 17v3",
  seal: "M12 3l2.2 2.1 3-.3.6 3 2.6 1.6-1.4 2.7 1.4 2.7-2.6 1.6-.6 3-3-.3L12 21l-2.2-2.1-3 .3-.6-3-2.6-1.6L5 11.9 3.6 9.2l2.6-1.6.6-3 3 .3L12 3Z M9.2 12l2 2 3.6-4",
  target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z M12 11.2a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Z",
  check: "M4.5 12.5l5 5L20 6.5",
  lock: "M6.5 10.5h11a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3",
  wallet: "M4 7.5A2.5 2.5 0 0 1 6.5 5H19v14H6.5A2.5 2.5 0 0 1 4 16.5v-9Z M4 8h15 M15.5 12.5h1.5",
};

export default function Icon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.4,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {PATHS[name].split(" M").map((segment, index) => (
        <path key={index} d={index === 0 ? segment : `M${segment}`} />
      ))}
    </svg>
  );
}
