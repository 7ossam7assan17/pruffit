"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useMemo, useState } from "react";
import Link from "next/link";

import { THEMEN, type Thema, type Wortbild } from "@/lib/wortbilder-data";
import { WortIcon } from "@/lib/wortbilder-icons";

export default function WortbilderClient({ words }: { words: Wortbild[] }) {
  const [thema, setThema] = useState<Thema | "alle">("alle");

  const shown = useMemo(
    () => (thema === "alle" ? words : words.filter((wort) => wort.thema === thema)),
    [words, thema],
  );

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="min-[1025px]:hidden"><MobileMenu /></div>
            <Link href="/" className="shrink-0 text-lg font-bold text-blue-600">PrüfFit</Link>
          </div>
          <div className="hidden min-[1025px]:flex items-center gap-3 text-xs font-medium text-slate-600">
            <Link href="/karten" className="hover:text-blue-600">بطاقاتي</Link>
            <Link href="/start" className="hover:text-blue-600">أول أسبوع</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 pt-6">
        <h1 className="text-2xl font-bold">بطاقات الكلمات بالصور</h1>
        <p className="mt-1 text-sm text-slate-600">
          <span dir="ltr" className="font-semibold">{words.length}</span> كلمة من مفردات الامتحان، مقسمة على{" "}
          <span dir="ltr">{THEMEN.length}</span> مواضيع. كل كلمة ليها رسمة توضحها، والمعنى بالعربي، وجملة ألمانية صحيحة
          وترجمتها. الرسمات دي اتعملت للمنصة، مش صور من الإنترنت.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => setThema("alle")}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
              thema === "alle" ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-700"
            }`}
          >
            الكل
          </button>
          {THEMEN.map((item) => (
            <button
              key={item.id}
              onClick={() => setThema(item.id)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                thema === item.id ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              {item.ar} <span dir="ltr" className="font-normal opacity-70">{item.de}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 min-[361px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {shown.map((wort) => (
            <article key={wort.id} className="rounded-2xl border border-slate-200 bg-white p-3">
              <div className="rounded-xl bg-slate-50 p-2">
                <WortIcon icon={wort.icon} className="mx-auto h-20 w-20" />
              </div>
              <p
                dir="ltr"
                lang="de"
                style={{ hyphens: "auto", WebkitHyphens: "auto" } as React.CSSProperties}
                className={`mt-2 break-words text-right font-bold text-slate-900 ${
                  wort.wort.length > 13 ? "text-[13px] leading-5" : "text-base"
                }`}
              >
                {wort.artikel ? `${wort.artikel} ` : ""}
                {wort.wort}
              </p>
              <p className="text-sm text-slate-700">{wort.arabisch}</p>
              <p className="text-[11px] text-slate-500">
                <span className="whitespace-nowrap">
                  {wort.plural ? (
                    <>
                      الجمع: <span dir="ltr">{wort.plural}</span> ·{" "}
                    </>
                  ) : null}
                  <span dir="ltr">{wort.niveau}</span>
                </span>
              </p>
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
