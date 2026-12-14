import type { Metadata } from "next";
import Link from "next/link";

import { WORTBILDER, WortBild } from "@/lib/wortbilder";

export const metadata: Metadata = {
  title: "بطاقات الكلمات بالصور | PrüfFit",
  description:
    "كلمات الامتحان اللي بتتكرر، كل واحدة برسمة توضحها ومعناها بالعربي وجملة ألمانية صحيحة — بطاقات بصرية للمراجعة السريعة.",
};

export default function WortbilderPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
          <Link href="/" className="shrink-0 text-lg font-bold text-blue-600">PrüfFit</Link>
          <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
            <Link href="/karten" className="hover:text-blue-600">بطاقاتي</Link>
            <Link href="/start" className="hover:text-blue-600">أول أسبوع</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 pt-6">
        <h1 className="text-2xl font-bold">بطاقات الكلمات بالصور</h1>
        <p className="mt-1 text-sm text-slate-600">
          كل كلمة ليها رسمة توضحها، مع المعنى بالعربي وجملة ألمانية صحيحة. الرسمات دي اتعملت للمنصة، مش صور من الإنترنت.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {WORTBILDER.map((wort) => (
            <article key={wort.id} className="rounded-2xl border border-slate-200 bg-white p-3">
              <div className="rounded-xl bg-slate-50 p-2">
                <WortBild id={wort.id} className="mx-auto h-24 w-24" />
              </div>
              <p
                dir="ltr"
                lang="de"
                style={{ hyphens: "auto", WebkitHyphens: "auto" } as React.CSSProperties}
                className={`mt-2 break-words text-right font-bold text-slate-900 ${
                  wort.wort.length > 13 ? "text-[13px] leading-5" : "text-base"
                }`}
              >
                {wort.artikel} {wort.wort}
              </p>
              <p className="text-sm text-slate-700">{wort.arabisch}</p>
              {wort.plural && (
                <p className="text-[11px] text-slate-500">
                  الجمع: <span dir="ltr">{wort.plural}</span> · <span dir="ltr">{wort.niveau}</span>
                </p>
              )}
              <p dir="ltr" className="mt-2 text-right text-xs leading-6 text-slate-700">{wort.beispiel}</p>
              <p className="text-[11px] leading-5 text-slate-500">{wort.beispielAr}</p>
            </article>
          ))}
        </div>

        <p className="mt-4 text-xs text-slate-500">
          البطاقات دي للمراجعة السريعة. المراجعة المتباعدة على أخطائك أنت موجودة في «بطاقاتي».
        </p>
      </div>
    </main>
  );
}
