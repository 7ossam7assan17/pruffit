"use client";

import { useEffect, useState } from "react";

// The front page opens with the real thing: the score a full in-app exam gave,
// next to the 60 line it has to reach. Every number here comes from that report;
// nothing is promised.

export interface ReportPart {
  key: string;
  de: string;
  ar: string;
  points: number | null;
  detail: string;
}

const TARGET = 60;

export default function HomeReport({ score, parts }: { score: number; parts: ReportPart[] }) {
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setGrown(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  const gap = Math.max(0, TARGET - score);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-normal text-slate-500">درجة PrüfFit</p>
          <p className="mt-1 text-4xl font-bold leading-none text-slate-900">
            <span dir="ltr">{score}</span>
            <span className="text-base font-normal text-slate-400"> / 100</span>
          </p>
        </div>
        <p className="text-sm font-normal text-slate-600">
          فاضل <span dir="ltr" className="font-bold text-slate-900">{gap}</span> للخط
        </p>
      </div>

      <div className="mt-5 space-y-4">
        {parts.map((part) => {
          const value = part.points ?? 0;
          const scored = part.points !== null;
          return (
            <div key={part.key}>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-normal text-slate-700">
                  <span dir="ltr">{part.de}</span> — {part.ar}
                </span>
                <span className="font-normal text-slate-500">
                  {scored ? (
                    <>
                      <span dir="ltr">{part.points}</span> / 100
                    </>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </span>
              </div>
              <div className="relative mt-1.5 h-2.5 overflow-hidden rounded-sm bg-slate-100">
                <div
                  className={`h-full rounded-sm transition-[width] duration-[600ms] ease-out ${scored ? "bg-blue-700" : "bg-slate-200"}`}
                  style={{ width: grown ? `${scored ? value : 0}%` : "0%" }}
                />
                <span
                  aria-hidden
                  className="absolute inset-y-0 w-px bg-slate-900/60"
                  style={{ right: `${TARGET}%` }}
                />
              </div>
              <p className="mt-1 text-xs font-normal text-slate-500">{part.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs font-normal text-slate-500">
        <span>الخط الرأسي = حد النجاح ٦٠</span>
        <span>ده تقرير حقيقي من امتحان كامل جوه المنصه</span>
      </div>
    </div>
  );
}
