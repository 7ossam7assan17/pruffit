"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import MobileMenu from "@/app/components/MobileMenu";
import PrufFitSeal from "@/app/components/PrufFitSeal";
import { allResults, percentOf, type SavedResult } from "@/lib/results";
import { GRADES, PASS_PERCENT, gradeFor, passed } from "@/lib/goethe";
import { supabase } from "@/lib/supabase";

// Goethe issues one certificate per module passed, and the four together make
// the full certificate. This page does the same: every module that reached 60
// opens its own certificate, whatever the other three did.

const PARTS: { key: "lesen" | "hoeren" | "schreiben" | "sprechen"; de: string; ar: string }[] = [
  { key: "lesen", de: "Lesen", ar: "القراءة" },
  { key: "hoeren", de: "Hören", ar: "الاستماع" },
  { key: "schreiben", de: "Schreiben", ar: "الكتابة" },
  { key: "sprechen", de: "Sprechen", ar: "المحادثة" },
];

const PRACTICE: Record<string, string> = {
  lesen: "/lesen",
  hoeren: "/hoeren",
  schreiben: "/grader",
  sprechen: "/sprechen",
};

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
  const [level, setLevel] = useState<"B1" | "B2">("B1");

  useEffect(() => {
    const rows = allResults();
    setParts(bestPerPart(rows));
    const last = rows[rows.length - 1];
    if (last?.level === "B2") setLevel("B2");
    const client = supabase();
    if (!client) return;
    void client.auth.getUser().then(({ data }) => {
      const email = data.user?.email;
      if (email) setName(email.split("@")[0]);
    });
  }, []);

  const values = parts ?? {};
  const open = PARTS.filter((part) => passed(values[part.key]));
  const complete = parts !== null && open.length === PARTS.length;
  const today = new Intl.DateTimeFormat("ar-EG-u-nu-latn", { day: "numeric", month: "long", year: "numeric" }).format(new Date());

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 pb-16 text-slate-900 print:min-h-0 print:bg-white print:pb-0">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white print:hidden">
        <div className="mx-auto flex min-h-14 max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <Link href="/" className="text-lg font-bold text-blue-600">PrüfFit</Link>
          <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-medium text-blue-700">شهادة PrüfFit</span>
        </div>
      </header>

      <div className="mx-auto mt-6 max-w-3xl px-4">
        {parts === null ? (
          <p className="text-sm text-slate-600">بنقرا نتايجك…</p>
        ) : (
          <>
            <div className="certificate-sheet rounded-lg border border-slate-200 bg-white p-6 print:break-inside-avoid print:border-slate-400 print:p-4">
              <p className="text-xs font-normal text-slate-500">PrüfFit</p>
              <h1 className="mt-2 text-lg font-bold text-slate-900">شهادات جاهزية امتحان جوته B1</h1>
              <p className="mt-4 text-sm font-normal text-slate-600">الاسم: <span className="font-bold text-slate-900">{name}</span></p>
              <p className="mt-2 text-sm font-normal text-slate-600">التاريخ: {today}</p>

              <p className="mt-4 rounded-lg bg-blue-50 p-3 text-xs font-normal leading-6 text-blue-900">
                زي جوته بالظبط: كل موديول ناجح لوحده ليه شهادته. عدّيت <bdi dir="ltr">{open.length}</bdi> من{" "}
                <bdi dir="ltr">4</bdi> موديولات — كل واحد فيهم شهادته تحت، ومحتاجش التلاتة التانيين.
                {complete ? " والأربعة مع بعض = الشهادة الكاملة." : ""}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {PARTS.map((part) => {
                  const value = values[part.key];
                  const ok = passed(value);
                  const grade = typeof value === "number" ? gradeFor(value) : null;
                  return (
                    <div
                      key={part.key}
                      className={`rounded-lg border p-4 ${ok ? "border-emerald-300 bg-emerald-50/60" : "border-slate-200 bg-slate-50"}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-slate-900">
                          <span dir="ltr">{part.de}</span> — {part.ar}
                        </p>
                        <span className={`rounded-full px-2 py-1 text-[11px] font-bold ${ok ? "bg-emerald-700 text-white" : "bg-slate-200 text-slate-700"}`}>
                          {ok ? "شهادة مفتوحة" : "لسه مقفولة"}
                        </span>
                      </div>

                      <p className="mt-2 text-xs font-normal text-slate-600">
                        أعلى نتيجة عندك:{" "}
                        {typeof value === "number" ? (
                          <span className="font-bold text-slate-900" dir="ltr">{value} / 100</span>
                        ) : (
                          "مفيش محاولة متسجلة"
                        )}
                      </p>

                      {ok && grade ? (
                        <p className="mt-1 text-xs font-normal text-emerald-900">
                          التقدير الرسمي: <span dir="ltr">{grade.de}</span> ({grade.ar})
                        </p>
                      ) : (
                        <p className="mt-1 text-xs font-normal text-slate-600">
                          محتاج <bdi dir="ltr">{PASS_PERCENT}</bdi> من <bdi dir="ltr">100</bdi> في الموديول ده لوحده.
                        </p>
                      )}

                      <Link href={PRACTICE[part.key]} className="mt-2 inline-block text-xs font-bold text-blue-700 underline print:hidden">
                        {ok ? "اتدرّب تاني" : "ابدأ تدريب الموديول ده"}
                      </Link>
                    </div>
                  );
                })}
              </div>

              {open.length > 0 && (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="mt-4 rounded-lg bg-blue-700 px-6 py-2 text-sm font-bold text-white hover:bg-blue-800 print:hidden"
                >
                  نزّلها PDF
                </button>
              )}

              <div className="mt-6 border-t border-slate-200 pt-4">
                <p className="text-xs font-bold text-slate-900">التقديرات الرسمية</p>
                <ul className="mt-2 space-y-1 text-xs font-normal text-slate-600">
                  {GRADES.map((grade) => (
                    <li key={grade.key}>
                      <span dir="ltr">{grade.de}</span> — {grade.ar}:{" "}
                      <bdi dir="ltr">
                        {grade.key === "nicht-bestanden" ? `0 – ${PASS_PERCENT - 1}` : `${grade.min} – ${grade.key === "sehr-gut" ? 100 : GRADES[GRADES.indexOf(grade) - 1].min - 1}`}
                      </bdi>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs font-normal leading-6 text-slate-600">
                  في القراءة والاستماع <bdi dir="ltr">30</bdi> سؤال، كل سؤال <bdi dir="ltr">3.33</bdi> نقطة: يعني{" "}
                  <bdi dir="ltr">18</bdi> صح = <bdi dir="ltr">60</bdi> بالظبط، و<bdi dir="ltr">27</bdi> صح ={" "}
                  <bdi dir="ltr">90</bdi>. الدرجة اللي فوق محسوبة بنفس النسبة من عدد أسئلة التدريب اللي عملته.
                </p>
                <p className="mt-2 text-xs font-normal leading-6 text-slate-600">
                  صلاحية الشهادة: شهادات معهد جوته بلا حد زمني — مش بتنتهي. وشهادة PrüfFit هنا تقدير جاهزية من
                  منصة تدريب مستقلة، مش شهادة رسمية من معهد جوته ومش بديل عن امتحان Goethe-Zertifikat.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-slate-200 pt-6 print:mt-5 print:break-inside-avoid print:gap-4 print:pt-4">
                <div className="min-w-[170px] flex-1">
                  <div className="h-9 border-b border-slate-400" />
                  <p className="mt-1 text-xs font-normal text-slate-600">توقيع الطالب — {name}</p>
                  <div className="mt-5 h-9 border-b border-slate-400" />
                  <p className="mt-1 text-xs font-normal text-slate-600">عن منصة PrüfFit — تدريب مستقل</p>
                </div>
                <PrufFitSeal level={level} />
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-slate-500 print:hidden">
              عايز تشوف كل محاولاتك؟ صفحة{" "}
              <Link href="/fortschritt" className="font-bold text-blue-700 underline">تقدمي</Link> فيها درجة PrüfFit وكل جزء.
            </p>
          </>
        )}
      </div>
    </main>
  );
}
