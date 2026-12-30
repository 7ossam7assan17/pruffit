import type { Metadata } from "next";
import Link from "next/link";

import PageIntro from "@/app/components/PageIntro";
import { MANUAL_PAYMENT, SUBSCRIPTION_PLAN } from "@/lib/plans";

import CopyWallet from "./CopyWallet";

export const metadata: Metadata = {
  title: "اشترك في PrüFit",
  description: "رابط الدفع: تحويل فودافون كاش، وبعدها كود تفعيل يفتح كل الامتحانات والتصحيح.",
};

const STEPS = [
  "حوّل المبلغ إلى رقم فودافون كاش أعلاه.",
  "أرسل صورة التحويل على واتساب بنفس الرقم.",
  "سنرسل إليك كود التفعيل على واتساب.",
  "افتح صفحة تفعيل الكود واكتبه، فيُفتح الاشتراك فورًا.",
];

export default function PayPage() {
  const price = SUBSCRIPTION_PLAN.priceEGP;
  const founding = SUBSCRIPTION_PLAN.foundingOffer;

  return (
    <main dir="rtl" className="mx-auto max-w-2xl px-4 py-10">
      <PageIntro
        kicker="ABO"
        title="اشترك في PrüFit"
        lead="دفعة واحدة لثلاثة أشهر تفتح كل شيء دون حد يومي."
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-semibold text-slate-500">باقة ٣ شهور</p>
        <p className="mt-1 text-3xl font-extrabold text-slate-900">
          {founding ? founding.priceEGP : price} <span className="text-base font-bold">ج.م</span>
        </p>
        {founding ? (
          <p className="mt-2 text-sm leading-7 text-slate-600">
            هذا سعر أول {founding.accountLimit} حساب. بعد ذلك السعر {price} ج.م لنفس الباقة.
          </p>
        ) : null}
        <p className="mt-1 text-xs leading-6 text-slate-500">السعر النهائي يتأكد على واتساب قبل التحويل.</p>

        <div className="mt-5">
          <CopyWallet number={MANUAL_PAYMENT.wallet} />
        </div>

        <a
          href={`${MANUAL_PAYMENT.whatsapp}?text=${encodeURIComponent("حوّلت وهذه صورة التحويل")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex min-h-12 w-full items-center justify-center rounded-xl bg-[var(--green-deep)] px-4 text-sm font-bold text-white hover:bg-[var(--green-lift)]"
        >
          أرسل صورة التحويل على واتساب
        </a>

        {/* Card payment is not live yet. The slot is here so the button only has
            to be switched on when the gateway is ready. */}
        <div className="mt-3 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-center text-xs text-slate-500">
          الدفع بالبطاقة — قريبًا
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-base font-bold text-slate-900">كيف تتفعّل</h2>
        <ol className="mt-3 space-y-2">
          {STEPS.map((step, index) => (
            <li key={step} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--green-deep)] text-xs font-bold text-white">
                {index + 1}
              </span>
              <span className="text-sm leading-7 text-slate-700">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <p className="mt-4 text-sm leading-7 text-slate-600">
        سنرسل إليك كود التفعيل أول ما نتأكد من التحويل.
      </p>
      <p className="mt-1 text-xs leading-6 text-slate-500">
        تراجع التحويلات يدويًا — إذا تأخر عليك الكود فاكتب على رقم الواتساب نفسه.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
        <Link href="/einloesen" className="font-bold text-[var(--green)] underline">
          عندي كود — فعّله
        </Link>
        <Link href="/refund" className="font-semibold text-slate-600 underline">
          سياسة الاسترجاع
        </Link>
      </div>
    </main>
  );
}
