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
  zielAr: string;
  level: "A1" | "A2";
}

// The list is the path: one row per lesson, and the row says whether the lesson
// is finished, the one to open now, or still locked behind the one before it.
export default function KursList({ lektionen }: { lektionen: KursZeile[] }) {
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const read = () => {
      setDone(fertigeLektionen());
      setReady(true);
    };
    read();
    window.addEventListener("pruffit:kurs", read);
    return () => window.removeEventListener("pruffit:kurs", read);
  }, []);

  const level = lektionen[0]?.level ?? "A1";
  const current = lektionen.find((item) => !done.includes(item.id)) ?? null;

  return (
    <section aria-labelledby="kurs-a1">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="kurs-a1" className="text-base font-bold text-slate-900">
          {level}
        </h2>
        <p className="text-xs text-slate-500">
          {lektionen.length} درس منشور · {done.filter((id) => lektionen.some((item) => item.id === id)).length} خلصت
        </p>
      </div>

      <ol className="mt-3 space-y-2">
        {lektionen.map((lektion) => {
          const istFertig = done.includes(lektion.id);
          const istAktuell = ready && current?.id === lektion.id;
          const gesperrt = ready && !istFertig && !istAktuell;
          const inhalt = (
            <>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  istFertig
                    ? "bg-emerald-600 text-white"
                    : istAktuell
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-400"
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
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : istAktuell
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 text-slate-400"
                }`}
              >
                {istFertig ? "خلص" : istAktuell ? "ابدأ" : "مقفول"}
              </span>
            </>
          );

          return (
            <li key={lektion.id}>
              {gesperrt ? (
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/60 p-3">
                  {inhalt}
                </div>
              ) : (
                <Link
                  href={`/kurs/${lektion.slug}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 transition hover:border-slate-300"
                >
                  {inhalt}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
