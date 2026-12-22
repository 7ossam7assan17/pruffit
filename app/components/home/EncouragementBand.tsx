"use client";

import { useEffect, useState } from "react";

import { CertificateMark } from "./SuccessMark";

// A quiet band, not a billboard: one German line with its Arabic meaning, and
// the certificate the learner is working towards. The line rotates with the day
// so it never feels like a frozen slogan.

const LINES = [
  { de: "Weiter so", ar: "واصل هكذا" },
  { de: "Du schaffst das", ar: "أنت تستطيع" },
  { de: "Schritt für Schritt", ar: "خطوة خطوة" },
  { de: "Übung macht den Meister", ar: "التدريب هو الذي يصنع الفرق" },
];

export default function EncouragementBand() {
  // The line rotates with the day, but the day is read on the client: reading
  // the clock during prerender is what broke the build.
  const [index, setIndex] = useState(0);
  useEffect(() => {
    setIndex(new Date().getDate() % LINES.length);
  }, []);
  const line = LINES[index];
  return (
    <section className="border-y border-[var(--line)] bg-[var(--surface)]">
      <div className="hd-wrap flex items-center gap-4 py-4">
        <CertificateMark className="h-14 w-14 shrink-0 text-[var(--ink)]" />
        <div className="min-w-0 flex-1">
          <p dir="ltr" lang="de" className="text-sm font-bold leading-6 text-[var(--ink)]">
            {line.de}
          </p>
          <p className="mt-0.5 text-xs leading-6 text-[var(--muted)]">{line.ar}</p>
          <p className="mt-1 text-[11px] leading-5 text-[var(--muted)]">
            الشهادة التي تعمل عليها — نموذج توضيحي، ليست شهادة جوته.
          </p>
        </div>
      </div>
    </section>
  );
}
