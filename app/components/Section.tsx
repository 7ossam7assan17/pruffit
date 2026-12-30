// One icon per exam section. The colour is the single platform accent for all
// four: the icon and the label carry the identity, not a colour code.

export type SectionKey = "lesen" | "hoeren" | "schreiben" | "sprechen";

export const SECTIONS: Record<
  SectionKey,
  { ar: string; de: string; chip: string; dot: string; ring: string; href: string }
> = {
  lesen: {
    ar: "القراءة",
    de: "Lesen",
    chip: "bg-[var(--icon-bg)] text-[var(--green)] border-[var(--line)]",
    dot: "bg-[var(--green-deep)]",
    ring: "ring-[var(--green)]",
    href: "/lesen",
  },
  hoeren: {
    ar: "الاستماع",
    de: "Hören",
    chip: "bg-[var(--icon-bg)] text-[var(--green)] border-[var(--line)]",
    dot: "bg-[var(--green-deep)]",
    ring: "ring-[var(--green)]",
    href: "/hoeren",
  },
  schreiben: {
    ar: "الكتابة",
    de: "Schreiben",
    chip: "bg-[var(--icon-bg)] text-[var(--green)] border-[var(--line)]",
    dot: "bg-[var(--green-deep)]",
    ring: "ring-[var(--green)]",
    href: "/grader",
  },
  sprechen: {
    ar: "المحادثة",
    de: "Sprechen",
    chip: "bg-[var(--icon-bg)] text-[var(--green)] border-[var(--line)]",
    dot: "bg-[var(--green-deep)]",
    ring: "ring-[var(--green)]",
    href: "/sprechen",
  },
};

export function SectionIcon({ section, className = "w-4 h-4" }: { section: SectionKey; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (section === "lesen") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...common}>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
        <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5z" />
        <path d="M8 7h7M8 10.5h5" />
      </svg>
    );
  }
  if (section === "hoeren") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...common}>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="2.5" y="13" width="4.5" height="7" rx="2" />
        <rect x="17" y="13" width="4.5" height="7" rx="2" />
      </svg>
    );
  }
  if (section === "schreiben") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...common}>
        <path d="M15.5 4.5l4 4L8 20H4v-4z" />
        <path d="M13.5 6.5l4 4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...common}>
      <rect x="9" y="2.5" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0" />
      <path d="M12 18v3.5M8.5 21.5h7" />
    </svg>
  );
}

export function SectionChip({ section, className = "" }: { section: SectionKey; className?: string }) {
  const meta = SECTIONS[section];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-semibold min-h-11 min-h-11 px-4 py-2 rounded-full border ${meta.chip} ${className}`}
    >
      <SectionIcon section={section} className="w-3.5 h-3.5" />
      {meta.de} · {meta.ar}
    </span>
  );
}
