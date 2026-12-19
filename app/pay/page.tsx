import type { Metadata } from "next";
import Link from "next/link";

import PageIntro from "@/app/components/PageIntro";
import { MANUAL_PAYMENT, SUBSCRIPTION_PLAN } from "@/lib/plans";

import CopyWallet from "./CopyWallet";

export const metadata: Metadata = {
  title: "اشترك في PrüfFit",
  description: "رابط الدفع: تحويل فودافون كاش، وبعدها كود تفعيل يفتح كل الامتحانات والتصحيح.",
};

const STEPS = [
  "حوّل المبلغ على رقم فودافون كاش اللي فوق.",
  "ابعت صورة التحويل على واتساب بنفس الرقم.",
  "هيوصلك كود التفعيل على واتساب.",
  "افتح صفحة تفعيل الكود واكتبه، والاشتراك بيتفتح فورًا.",
];

export default function PayPage() {
  const price = SUBSCRIPTION_PLAN.priceEGP;
  const founding = SUBSCRIPTION_PLAN.foundingOffer;

  return (
    <main dir="rtl" className="mx-auto max-w-2xl px-4 py-10">
      <PageIntro
        kicker="ABO"
        title="اشترك في PrüfFit"
        lead="دفعة واحدة لمدة 3 شهور تفتح الامتحان الكامل بالوقت، التصحيح من غير حد يومي، وتقرير الدرجات والتحليل."
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-500">باقة 3 شهور</p>
            {founding ? (
              <p className="mt-1 text-xs text-slate-500">
                <span className="line-through">{price} ج.م</span> · عرض أول {founding.accountLimit} حساب
              </p>
            ) : null}
            <p className="mt-1 text-3xl font-extrabold text-slate-900">
              {founding ? founding.priceEGP : price} <span className="text-base font-bold">ج.م</span>
            </p>
          </div>
          <p className="text-xs leading-6 text-slate-500">
            السعر النهائي بيتأكد على واتساب قبل التحويل.
          </p>
        </div>

        <div className="mt-5">
          <CopyWallet number={MANUAL_PAYMENT.wallet} />
        </div>

        <a
          href={`${MANUAL_PAYMENT.whatsapp}?text=${encodeURIComponent("حولت ودي صورة التحويل")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex min-h-12 w-full items-center justify-center rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white hover:bg-emerald-800"
        >
          ابعت صورة التحويل على واتساب
        </a>

        {/* Card payment is not live yet. The slot is here so the button only has
            to be switched on when the gateway is ready. */}
        <div className="mt-3 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-center text-xs text-slate-500">
          الدفع بالكارت — قريبًا
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-base font-bold text-slate-900">إزاي تتفعّل</h2>
        <ol className="mt-3 space-y-2">
          {STEPS.map((step, index) => (
            <li key={step} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                {index + 1}
              </span>
              <span className="text-sm leading-7 text-slate-700">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <p className="mt-4 text-sm leading-7 text-slate-600">
        الكود بيوصلك خلال دقايق في وقت العمل، وأقصى مدة 12 ساعة.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
        <Link href="/einloesen" className="font-bold text-blue-700 underline">
          عندي كود — فعّله
        </Link>
        <Link href="/refund" className="font-semibold text-slate-600 underline">
          سياسة الاسترجاع
        </Link>
      </div>
    </main>
  );
}
