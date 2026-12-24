"use client";

// One row that answers the only question a returning learner has: where was I?
// It points at the last place actually opened, not at a guess.

import Link from "next/link";
import { useEffect, useState } from "react";

import { lastPlace, type Place } from "@/lib/resume";

export default function ContinueCard({ className = "" }: { className?: string }) {
  const [place, setPlace] = useState<Place | null>(null);

  useEffect(() => {
    setPlace(lastPlace());
  }, []);

  if (!place) return null;

  return (
    <Link href={place.href} className={`app-card app-row ${className}`}>
      <span className="app-row-icon" aria-hidden="true">
        ↺
      </span>
      <span className="app-row-text">
        <span className="app-row-label">كمّل من هنا</span>
        <span className="app-row-sub">
          {place.label}
          {place.sub ? ` · ${place.sub}` : ""}
        </span>
      </span>
      <span className="app-row-chevron" aria-hidden="true">
        ‹
      </span>
    </Link>
  );
}
