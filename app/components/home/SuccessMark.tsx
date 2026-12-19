// One set of success marks for the whole platform: same stroke, same size, one
// colour plus the accent. No emoji, no photos, nothing borrowed from Goethe.

type MarkProps = { className?: string };

const BASE = "h-16 w-16";

export function CertificateMark({ className = BASE }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="7" y="10" width="50" height="36" rx="2.5" />
      <path d="M13 18h26M13 24h18M13 30h22" />
      <path d="M40 32.5h10" />
      <circle cx="45" cy="41" r="6" className="text-[var(--accent)]" stroke="currentColor" />
      <path d="M42.5 46.5 41 55l4-2.2 4 2.2-1.5-8.5" />
    </svg>
  );
}

export function TrophyMark({ className = BASE }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 12h20v10a10 10 0 0 1-20 0z" />
      <path d="M22 15h-5a5 5 0 0 0 5 8M42 15h5a5 5 0 0 1-5 8" />
      <path d="M32 32v8M25 44h14M23 52h18" />
      <path d="M28 44h8l1 8h-10z" />
    </svg>
  );
}

export function MedalMark({ className = BASE }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 8l8 14M40 8l-8 14" />
      <circle cx="32" cy="38" r="14" />
      <path d="M32 30v16M27 34h8a3 3 0 0 1 0 6h-8" />
    </svg>
  );
}

export function SummitMark({ className = BASE }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 52 26 20l10 15 6-8 16 25z" />
      <path d="M26 20v-8M26 12l10 3-10 3" />
      <path d="M4 56h56" />
    </svg>
  );
}
