"use client";

import { frageAr } from "@/lib/frage-ar";

// The question title in German, with its Arabic meaning folded away underneath.
// A title without a stored meaning shows no toggle rather than a wrong meaning.
export default function FrageTitel({ text, className = "" }: { text: string; className?: string }) {
  const bedeutung = frageAr(text);
  return (
    <div className={className}>
      <p dir="ltr" className="text-right font-medium text-slate-800">
        {text}
      </p>
      {bedeutung ? (
        <details className="mt-1 w-fit">
          <summary className="cursor-pointer text-xs font-semibold text-[var(--green)]">المعنى بالعربي</summary>
          <p className="mt-1 text-xs leading-6 text-slate-500">{bedeutung}</p>
        </details>
      ) : null}
    </div>
  );
}
