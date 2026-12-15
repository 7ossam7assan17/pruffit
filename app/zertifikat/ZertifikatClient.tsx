"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import MobileMenu from "@/app/components/MobileMenu";
import { allResults, percentOf, type SavedResult } from "@/lib/results";
import { supabase } from "@/lib/supabase";

// The certificate is a readiness estimate, not an official document: it carries
// the learner's own scores from practice runs, says plainly what it is, and only
// opens once all four parts reached the pass line.

const PASS = 60;
const PARTS: { key: "lesen" | "hoeren" | "schreiben" | "sprechen"; de: string; ar: string }[] = [
  { key: "lesen", de: "Lesen", ar: "القراءة" },
  { key: "hoeren", de: "Hören", ar: "الاستماع" },
  { key: "schreiben", de: "Schreiben", ar: "الكتابة" },
  { key: "sprechen", de: "Sprechen", ar: "المحادثة" },
];

function bestPerPart(results: SavedResult[]): Record<string, number | null> {
  const out: Record<string, number | null> = { lesen: null, hoeren: null, schreiben: null, sprechen: null };
  for (const result of results) {
    const value = Math.round(percentOf(result));
    const current = out[result.section];
    if (current === null || value > current) out[result.section] = value;
  }
  return out;
}

export default function ZertifikatClient() {
  const [parts, setParts] = useState<Record<string, number | null> | null>(null);
  const [name, setName] = useState("طالب PrüfFit");

  useEffect(() => {
    setParts(bestPerPart(allResults()));
    const client = supabase();
    if (!client) return;
    void client.auth.getUser().then(({ data }) => {
      const email = data.user?.email;
      if (email) setName(email.split("@")[0]);
    });
  }, []);

  const values = parts ?? {};
  const complete = parts !== null && PARTS.every((part) => (values[part.key] ?? -1) >= PASS);
  const scored = PARTS.map((part) => values[part.key]).filter((value): value is number => typeof value === "number");
  const total = scored.length === 4 ? Math.round(scored.reduce((sum, value) => sum + value, 0) / 4) : null;
  const today = new Intl.DateTimeFormat("ar-EG-u-nu-latn", { day: "numeric", month: "long", year: "numeric" }).format(new Date());

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 pb-16 text-slate-900 print:bg-white">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white print:hidden">
        <div className="mx-auto flex min-h-14 max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <Link href="/" className="text-lg font-bold text-blue-600">PrüfFit</Link>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">شهادة PrüfFit</span>
        </div>
      </header>

      <div className="mx-auto mt-6 max-w-3xl px-4">
        {parts === null ? (
          <p className="text-sm text-slate-600">بنقرا نتايجك…</p>
        ) : (
          <>
            <div className="rounded-lg border border-slate-200 bg-white p-6 print:border-slate-400">
              <p className="text-xs font-normal text-slate-500">PrüfFit</p>
              <h1 className="mt-1 text-xl font-bold text-slate-900">شهادة جاهزية امتحان جوته B1</h1>
              <p className="mt-3 text-sm font-normal text-slate-600">الاسم: <span className="font-bold text-slate-900">{name}</span></p>
              <p className="mt-1 text-sm font-normal text-slate-600">التاريخ: {today}</p>

              <dl className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
                {PARTS.map((part) => (
                  <div key={part.key} className="flex items-center justify-between gap-3 py-2 text-sm">
                    <dt className="font-normal text-slate-700"><span dir="ltr">{part.de}</span> — {part.ar}</dt>
                    <dd className="font-normal text-slate-700">
                      {typeof values[part.key] === "number" ? <span dir="ltr">{values[part.key]} / 100</span> : "—"}
                    </dd>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-3 py-2 text-sm">
                  <dt className="font-bold text-slate-900">درجة PrüfFit</dt>
                  <dd className="font-bold text-slate-900">{total === null ? "—" : <span dir="ltr">{total} / 100</span>}</dd>
                </div>
              </dl>

              <p className="mt-4 text-xs font-normal leading-6 text-slate-500">
                دي شهادة تقدير جاهزية من PrüfFit، منصة تدريب مستقلة. مش شهادة رسمية من معهد جوته ومش بديل عن
                امتحان Goethe-Zertifikat، والدرجات جاية من تدريباتك على المنصة. حد النجاح هنا ٦٠ من ١٠٠ في كل جزء.
              </p>

              {complete ? (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="mt-4 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-800 print:hidden"
                >
                  نزّلها PDF
                </button>
              ) : (
                <div className="mt-4 rounded-lg bg-slate-50 p-3 print:hidden">
                  <p className="text-sm font-bold text-slate-900">الشهادة لسه مقفولة</p>
                  <p className="mt-1 text-xs leading-6 text-slate-600">
                    محتاجة ٦٠ من ١٠٠ في الأجزاء الأربعة. الناقص:{" "}
                    {PARTS.filter((part) => (values[part.key] ?? 0) < PASS)
                      .map((part) => part.ar)
                      .join("، ")}
                    .
                  </p>
                  <div className="mt-2 flex flex-wrap gap-3 text-sm">
                    <Link href="/lesen" className="font-bold text-blue-700 underline">القراءة</Link>
                    <Link href="/hoeren" className="font-bold text-blue-700 underline">الاستماع</Link>
                    <Link href="/grader" className="font-bold text-blue-700 underline">الكتابة</Link>
                    <Link href="/sprechen" className="font-bold text-blue-700 underline">المحادثة</Link>
                  </div>
                </div>
              )}
            </div>

            <p className="mt-3 text-center text-xs text-slate-500 print:hidden">
              عايز تعرف ناقصك كام؟ صفحة <Link href="/fortschritt" className="font-bold text-blue-700 underline">تقدمي</Link> فيها درجة PrüfFit وكل جزء.
            </p>
          </>
        )}
      </div>
    </main>
  );
}
