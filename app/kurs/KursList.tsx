"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { fertigeLektionen } from "@/lib/kurs-progress";

export interface KursZeile {
  id: string;
  slug: string;
  nummer: number;
  titelAr: string;
  titelDe: string;
  level: "A1" | "A2";
}

export default function KursList({ lektionen }: { lektionen: KursZeile[] }) {
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    const read = () => setDone(fertigeLektionen());
    read();
    window.addEventListener("pruffit:kurs", read);
    return () => window.removeEventListener("pruffit:kurs", read);
  }, []);

  return (
    <section>
      <ol className="space-y-2">
        {lektionen.map((lektion) => {
          const istFertig = done.includes(lektion.id);
          const inhalt = (
            <>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  istFertig ? "bg-emerald-600 text-white" : "bg-slate-900 text-white"
                }`}
              >
                {istFertig ? "✓" : lektion.nummer}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold leading-6 text-slate-900">
                  <span dir="ltr" className="text-slate-500">
                    {lektion.nummer}.
                  </span>{" "}
                  {lektion.titelAr}
                </span>
                <span className="mt-0.5 block text-xs text-slate-500" dir="ltr">
                  {lektion.titelDe}
                </span>
              </span>
              <span
                className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-bold ${
                  istFertig
                    ? "border-[var(--line)] bg-[var(--icon-bg)] text-[var(--green)]"
                    : "border-slate-900 bg-slate-900 text-white"
                }`}
              >
                {istFertig ? "أنهيت" : "افتح"}
              </span>
            </>
          );

          return (
            <li key={lektion.id}>
              <Link
                href={`/kurs/${lektion.slug}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 transition hover:border-slate-300"
              >
                {inhalt}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
