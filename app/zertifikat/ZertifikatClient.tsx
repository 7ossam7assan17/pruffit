"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import CertQr from "@/app/components/CertQr";
import CertStamp from "@/app/components/CertStamp";
import MobileMenu from "@/app/components/MobileMenu";
import { allResults, percentOf, type SavedResult } from "@/lib/results";
import { GRADES, PASS_PERCENT, gradeFor, passed } from "@/lib/goethe";
import { supabase } from "@/lib/supabase";

// Goethe issues one certificate per module passed, and the four together make
// the full certificate. This page does the same: every module that reached 60
// opens its own certificate, whatever the other three did.
//
// The sheet is laid out the way a Goethe certificate is: thin rules, a lot of
// white, one faint embossed mark at the head of the page, and a foot with the
// stamp on the left, the signature in the middle and the serial with its code on
// the right.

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

const VERIFY_URL = "https://pruffit.vercel.app";

function bestPerPart(results: SavedResult[]): Record<string, number | null> {
  const out: Record<string, number | null> = { lesen: null, hoeren: null, schreiben: null, sprechen: null };
  for (const result of results) {
    const value = Math.round(percentOf(result));
    const current = out[result.section];
    if (current === null || value > current) out[result.section] = value;
  }
  return out;
}

// One serial per learner, level and day, so the number printed on the sheet does
// not change when the page is reloaded.
function serialFor(name: string, level: string, day: string, values: Record<string, number | null>): string {
  const raw = `${name}|${level}|${day}|${PARTS.map((part) => values[part.key] ?? 0).join(",")}`;
  let hash = 2166136261;
  for (let index = 0; index < raw.length; index += 1) {
    hash ^= raw.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  const code = (hash >>> 0).toString(36).toUpperCase().padStart(6, "0").slice(-6);
  return `PF-${level}-${code}`;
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
  const serial = serialFor(name, level, today, values);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 pb-16 text-slate-900 print:min-h-0 print:bg-white print:pb-0">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white print:hidden">
        <div className="mx-auto flex min-h-14 max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <Link href="/" className="text-lg font-bold text-blue-600">PrüfFit</Link>
          <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-medium text-blue-700">شهادة PrüfFit</span>
        </div>
      </header>

      <div className="mx-auto mt-6 max-w-3xl px-4 print:mt-0 print:max-w-none print:px-0">
        {parts === null ? (
          <p className="text-sm text-slate-600">بنقرا نتايجك…</p>
        ) : (
          <>
            <div className="certificate-sheet relative overflow-hidden rounded-sm border border-slate-300 bg-white px-8 py-10 print:border-slate-400 print:px-6 print:py-7">
              {/* the faint embossed mark, kept behind the head of the sheet and clear of the tables */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -top-14 flex justify-center text-[#1f3a5f] opacity-[0.05] print:opacity-[0.05]"
              >
                <CertStamp size={360} tilt={0} grain={false} level={level} uid="emboss" className="cert-emboss" />
              </div>

              <div className="relative">
                <div className="text-center">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.42em] text-slate-500">PrüfFit</p>
                  <h1 className="mt-5 text-[27px] font-normal leading-snug tracking-tight text-slate-900">{`شهادات جاهزية امتحان جوته B1`}</h1>
                  <div className="mx-auto mt-5 h-px w-20 bg-slate-300" />
                  <p className="mt-6 text-xs font-normal text-slate-500">
                    الاسم: <span className="text-lg font-semibold text-slate-900">{name}</span>
                  </p>
                  <p className="mt-2 text-xs font-normal text-slate-500">التاريخ: {today}</p>
                </div>

                <p className="mt-8 border-y border-slate-200 px-1 py-4 text-xs font-normal leading-6 text-slate-600">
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
                      <div key={part.key} className={`border p-4 ${ok ? "border-slate-300" : "border-slate-200"}`}>
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-slate-900">
                            <span dir="ltr">{part.de}</span> — {part.ar}
                          </p>
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
                              ok ? "border-[#1f3a5f] text-[#1f3a5f]" : "border-slate-300 text-slate-500"
                            }`}
                          >
                            {ok ? "شهادة مفتوحة" : "لسه مقفولة"}
                          </span>
                        </div>

                        <p className="mt-2 text-xs font-normal text-slate-600">
                          أعلى نتيجة عندك:{" "}
                          {typeof value === "number" ? (
                            <span className="font-semibold text-slate-900" dir="ltr">{value} / 100</span>
                          ) : (
                            "مفيش محاولة متسجلة"
                          )}
                        </p>

                        {ok && grade ? (
                          <p className="mt-1 text-xs font-normal text-slate-700">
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
                    className="mt-4 rounded-md bg-[#1f3a5f] px-6 py-2 text-sm font-bold text-white hover:bg-[#172c49] print:hidden"
                  >
                    نزّلها PDF
                  </button>
                )}

                <div className="mt-8 border-t border-slate-200 pt-5">
                  <p className="text-xs font-semibold text-slate-900">التقديرات الرسمية</p>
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

                <div className="mt-10 flex flex-wrap items-end justify-between gap-8 border-t border-slate-300 pt-8 print:mt-6 print:pt-5">
                  <div className="min-w-[120px]">
                    <p className="text-[11px] font-normal text-slate-500">رقم الشهادة</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-slate-900" dir="ltr">{serial}</p>
                    <div className="mt-3">
                      <CertQr value={VERIFY_URL} size={72} />
                    </div>
                  </div>

                  <div className="order-3 w-full text-center sm:order-none sm:w-auto sm:flex-1">
                    <svg viewBox="0 0 176 46" width="176" height="46" className="mx-auto text-slate-700" aria-hidden="true" focusable="false">
                      <path
                        d="M7 35c13-21 24-26 31-17 6 8-5 16-1 21 4 5 15-9 23-13 7-4 11 1 7 7-3 5 4 6 12 0 10-7 18-17 25-13 7 4 2 13-4 15 8 1 19-5 29-15"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeOpacity="0.75"
                      />
                      <path
                        d="M112 38c14 4 34 5 56 3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.1"
                        strokeLinecap="round"
                        strokeOpacity="0.35"
                      />
                    </svg>
                    <div className="mx-auto mt-1 h-px w-48 bg-slate-400" />
                    <p className="mt-2 text-xs font-normal text-slate-600">توقيع الطالب — {name}</p>
                    <p className="mt-1 text-xs font-normal text-slate-500">عن منصة PrüfFit — تدريب مستقل</p>
                  </div>

                  <div className="flex justify-start">
                    <CertStamp size={150} tilt={-7} level={level} uid="stamp" />
                  </div>
                </div>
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
