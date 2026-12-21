"use client";

import { useRouter } from "next/navigation";

// The one way back on every inner page. The arrow points right, the way the
// Arabic page reads, and a page opened from a link still has somewhere to go.
export default function BackChip({ label = "رجوع" }: { label?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className="page-head-back"
      onClick={() => {
        if (window.history.length > 1) router.back();
        else router.push("/");
      }}
      aria-label={label}
    >
      <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m9 18 6-6-6-6" />
      </svg>
      <span>{label}</span>
    </button>
  );
}
