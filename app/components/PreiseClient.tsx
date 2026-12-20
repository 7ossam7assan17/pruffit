"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PageIntro from "@/app/components/PageIntro";
import FoundingOffer from "@/app/components/FoundingOffer";
import TransferInstructions from "@/app/components/TransferInstructions";
import { PLANS, SUBSCRIPTION_FEATURES, SUBSCRIPTION_PLAN } from "@/lib/plans";
import { myAccess, type Access } from "@/lib/access";

// The prices come from lib/plans.ts. Card payment is not connected yet, so the
// page says that plainly and points at the activation code instead.

// الباقة اللي بتظهر في السطر الأخضر بتتقرأ من نفس المصدر اللي بيحدد تاريخ
// الانتهاء: عدد الأيام الباقية بيتقارن بمدد الباقات المعرّفة في lib/plans.ts،
// فلو الحساب 3 شهور بيكتب «3 شهور» مهما كانت القيمة الخام اللي راجعة من الداتابيز.
function planFromExpiry(expiresAt?: string): string | null {
  if (!expiresAt) return null;
  const ms = new Date(expiresAt).getTime() - Date.now();
  if (!Number.isFinite(ms) || ms <= 0) return null;
  const daysLeft = Math.ceil(ms / 86_400_000);
  return PLANS.reduce((best, plan) =>
    Math.abs(plan.days - daysLeft) < Math.abs(best.days - daysLeft) ? plan : best,
  ).nameAr;
}

export default function PreiseClient() {
  const [access, setAccess] = useState<Access | null>(null);

  useEffect(() => {
    void myAccess().then(setAccess);
  }, []);

  const subscribed = access?.plan && access.plan !== "free";

  return (
    <main dir="rtl" className="mx-auto max-w-5xl px-4 py-10">
      <PageIntro
        kicker="PREISE"
        title="الباقات"
        lead="في تدريب مجاني من غير حساب، واشتراك واحد لمدة 3 شهور. الدفع بتحويل فودافون كاش وبعدها بتاخد كود تفعيل."
      />
      <p className="text-sm leading-7 text-slate-600">
        المجاني: القاموس (20 بحث في اليوم)، بطاقات الكلمات بالصور (موضوعين)، الاستماع (نصين)، القراءة
        والجرامر وبناء الجملة من غير حد، و3 تصحيحات كتابة في اليوم.
      </p>

      {subscribed && (
        <p className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900">
          اشتراكك شغّال: باقة {planFromExpiry(access?.expiresAt) ?? access?.plan}
          {access?.expiresAt ? ` لحد ${new Date(access.expiresAt).toLocaleDateString("ar-EG-u-nu-latn")}` : ""}.
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">مجاني</h2>
          <p className="mt-2 text-2xl font-bold text-slate-900">0 جنيه</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>القاموس 20 بحث في اليوم</li>
            <li>بطاقات الكلمات بالصور: 2 موضوع في اليوم</li>
            <li>الاستماع: 2 نص في اليوم</li>
            <li>القراءة والجرامر وبناء الجملة من غير حد</li>
            <li>3 تصحيحات كتابة كل يوم</li>
          </ul>
        </section>

        {[SUBSCRIPTION_PLAN].map((plan) => (
          <section
            key={plan.id}
            className={`rounded-2xl border bg-white p-6 ${
              plan.best ? "border-blue-500 ring-1 ring-blue-200" : "border-slate-200"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">{plan.nameAr}</h2>
            </div>
            <FoundingOffer plan={plan} />
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {SUBSCRIPTION_FEATURES.map((feature) => (
                <li key={feature}>
                  {/* "(B1 و B2)" is one isolated LTR run so the two levels keep
                      their written order inside the Arabic sentence. */}
                  {feature.split(/(\(B1 و B2\))/g).map((chunk, i) =>
                    chunk === "(B1 و B2)" ? (
                      <bdi key={i} dir="ltr">{chunk}</bdi>
                    ) : (
                      <span key={i}>{chunk}</span>
                    ),
                  )}
                </li>
              ))}
            </ul>
            <Link
              href="/einloesen"
              className="min-h-11 mt-4 inline-flex w-full justify-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              فعّل اشتراكك
            </Link>
          </section>
        ))}
      </div>

      <p className="mt-4 text-xs text-slate-500">
        الأسعار بالجنيه المصري. الاشتراك بيتفعّل على حسابك ومش بيتجدد تلقائيًا.
      </p>

      <TransferInstructions />
    </main>
  );
}
