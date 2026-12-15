"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FREE_LIMITS, LIMIT_LABELS_AR, PLANS } from "@/lib/plans";
import { myAccess, type Access } from "@/lib/access";

// The prices come from lib/plans.ts. Card payment is not connected yet, so the
// page says that plainly and points at the activation code instead.

export default function PreiseClient() {
  const [access, setAccess] = useState<Access | null>(null);

  useEffect(() => {
    void myAccess().then(setAccess);
  }, []);

  const subscribed = access?.plan && access.plan !== "free";

  return (
    <main dir="rtl" className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900">الباقات</h1>
      <p className="mt-2 text-slate-600">
        النسخة المجانية بتديك جرعة صغيرة كل يوم. الاشتراك بيفتح كل حاجة: كل النصوص، وامتحانات كاملة بالوقت،
        وتصحيح من غير حدود يومية.
      </p>

      {subscribed && (
        <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900">
          اشتراكك شغّال: باقة {access?.plan}
          {access?.expiresAt ? ` لحد ${new Date(access.expiresAt).toLocaleDateString("ar-EG")}` : ""}.
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">مجاني</h2>
          <p className="mt-1 text-2xl font-bold text-slate-900">٠ جنيه</p>
          <ul className="mt-3 space-y-1 text-sm text-slate-600">
            <li>{FREE_LIMITS.lesen} {LIMIT_LABELS_AR.lesen} في اليوم</li>
            <li>{FREE_LIMITS.hoeren} {LIMIT_LABELS_AR.hoeren} في اليوم</li>
            <li>{FREE_LIMITS.schreiben} {LIMIT_LABELS_AR.schreiben} في اليوم</li>
            <li>الامتحان الكامل للمشتركين</li>
          </ul>
        </section>

        {PLANS.map((plan) => (
          <section
            key={plan.id}
            className={`rounded-2xl border bg-white p-5 ${
              plan.best ? "border-blue-500 ring-1 ring-blue-200" : "border-slate-200"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">{plan.nameAr}</h2>
              {plan.best && (
                <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[11px] font-semibold text-white">
                  الأكثر توفيرًا
                </span>
              )}
            </div>
            <p className="mt-1 text-2xl font-bold text-slate-900">{plan.priceEGP} جنيه</p>
            <p className="text-xs text-slate-500">{plan.days} يوم</p>
            <p className="mt-3 text-sm text-slate-600">{plan.noteAr}</p>
            <ul className="mt-3 space-y-1 text-sm text-slate-600">
              <li>كل نصوص القراءة والاستماع</li>
              <li>امتحانات كاملة بالوقت وتقرير</li>
              <li>تصحيح كتابة ومحادثة من غير حد يومي</li>
            </ul>
            <Link
              href="/einloesen"
              className="mt-4 inline-flex w-full justify-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              عندي كود تفعيل
            </Link>
          </section>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
        <p className="font-semibold">إزاي تشترك في ٣ خطوات</p>
        <ol className="mt-2 list-decimal space-y-1 pr-5">
          <li>
            حوّل المبلغ على إنستاباي <span dir="ltr" className="font-mono font-bold">hos1718@instapay</span> — أو
            على المحفظة <span dir="ltr" className="font-mono font-bold">01027806877</span>.
          </li>
          <li>ابعت صورة التحويل على واتساب، ومعاها الإيميل اللي سجّلت بيه على PrüfFit.</li>
          <li>هنبعتلك كود التفعيل على نفس الواتساب — بنرد عادةً في نفس اليوم — وتفعّله من صفحة «فعّل الكود».</li>
        </ol>
        <a
          href="https://wa.me/201027806877?text=%D8%B9%D8%A7%D9%8A%D8%B2%20%D8%A3%D8%B4%D8%AA%D8%B1%D9%83%20%D9%81%D9%8A%20Pr%C3%BCfFit%20%E2%80%94%20%D9%85%D9%85%D9%83%D9%86%20%D8%A3%D8%B9%D8%B1%D9%81%20%D8%B7%D8%B1%D9%8A%D9%82%D8%A9%20%D8%A7%D9%84%D8%AF%D9%81%D8%B9%D8%9F"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700"
        >
          واتساب 01027806877
        </a>
        <p className="mt-3">
          معاك كود؟ افتح{" "}
          <Link href="/einloesen" className="underline">
            صفحة التفعيل
          </Link>
          .
        </p>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        الأسعار بالجنيه المصري. الاشتراك بيفتح المحتوى على الحساب بتاعك، ومش بيتجدد أوتوماتيك من غير موافقتك.
      </p>
    </main>
  );
}
