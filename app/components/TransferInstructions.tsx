"use client";

import { useState } from "react";
import { MANUAL_PAYMENT, SUBSCRIPTION_PLAN } from "@/lib/plans";
import FoundingOffer from "./FoundingOffer";

const number = new Intl.NumberFormat("ar-EG");

export default function TransferInstructions() {
  const plan = SUBSCRIPTION_PLAN;
  const [copied, setCopied] = useState("");

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 2000);
    } catch {
      setCopied("");
    }
  }

  return (
    <section className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-900" aria-label="طريقة الدفع">
      <h2 className="font-semibold">
        الاشتراك: {number.format(plan.priceEGP)} جنيه / {plan.nameAr}
      </h2>
      <FoundingOffer plan={plan} />
      <ol className="mt-3 list-decimal space-y-2 pr-5">
        <li>
          ابعت على واتساب إيميل حسابك والباقة اللي عايزها، واستنى تأكيد السعر والميعاد قبل أي تحويل.
        </li>
        <li>
          حوّل المبلغ على إنستاباي أو فودافون كاش:
          <span className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void copy(MANUAL_PAYMENT.instaPay, "insta")}
              className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-white px-3 py-1.5 font-mono text-xs font-bold text-amber-900"
            >
              إنستاباي <span dir="ltr">{MANUAL_PAYMENT.instaPay}</span>
              <span className="font-sans font-normal">{copied === "insta" ? "اتنسخ" : "انسخ"}</span>
            </button>
            <button
              type="button"
              onClick={() => void copy(MANUAL_PAYMENT.wallet, "wallet")}
              className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-white px-3 py-1.5 font-mono text-xs font-bold text-amber-900"
            >
              فودافون كاش <span dir="ltr">{MANUAL_PAYMENT.wallet}</span>
              <span className="font-sans font-normal">{copied === "wallet" ? "اتنسخ" : "انسخ"}</span>
            </button>
          </span>
        </li>
        <li>
          ابعت صورة إيصال التحويل على نفس رقم الواتساب، ومعاها إيميل حسابك. ده كل المطلوب منك.
        </li>
        <li>
          هيرجعلك كود تفعيل على واتساب. افتح «فعّل اشتراكك» وسجّل الدخول بنفس الإيميل وحط الكود، والامتحانات الكاملة هتفتح على حسابك فورًا.
        </li>
      </ol>
      <a href={MANUAL_PAYMENT.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700">
        واتساب <span dir="ltr">{MANUAL_PAYMENT.wallet}</span>
      </a>
      <p className="mt-2 text-xs">
        الدفع يدوي: مفيش خصم تلقائي من الموقع، ومفيش تجديد تلقائي. الاشتراك بيتفعّل على حسابك لمدة {plan.nameAr} من يوم التفعيل.
      </p>
    </section>
  );
}
