"use client";

import { useState } from "react";
import { MANUAL_PAYMENT, SUBSCRIPTION_PLAN } from "@/lib/plans";
import FoundingOffer from "./FoundingOffer";

const number = new Intl.NumberFormat("ar-EG-u-nu-latn");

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
      <ol className="mt-4 list-decimal space-y-2 pr-6">
        <li>
          أرسل على واتساب بريد إلكتروني حسابك والباقة التي تريدها، وانتظر تأكيد السعر والموعد قبل أي تحويل.
        </li>
        <li>
          حوّل المبلغ على فودافون كاش على هذا الرقم:
          <span className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void copy(MANUAL_PAYMENT.wallet, "wallet")}
              className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-white px-4 py-2 font-mono text-xs font-bold text-amber-900"
            >
              فودافون كاش <span dir="ltr">{MANUAL_PAYMENT.wallet}</span>
              <span className="font-sans font-normal">{copied === "wallet" ? "نُسخ" : "انسخ"}</span>
            </button>
          </span>
        </li>
        <li>
          أرسل صورة إيصال التحويل على نفس رقم الواتساب، ومعها بريد إلكتروني حسابك. هذا كل المطلوب منك.
        </li>
        <li>
          سيرجعلك كود تفعيل على واتساب. افتح «فعّل اشتراكك» وسجّل الدخول بنفس البريد الإلكتروني وضع الكود، وستفتح الامتحانات الكاملة على حسابك فورًا.
        </li>
      </ol>
      <a href={MANUAL_PAYMENT.whatsapp} target="_blank" rel="noopener noreferrer" className="min-h-11 mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--green-deep)] px-4 py-2 font-semibold text-white hover:bg-[var(--green-lift)]">
        واتساب <span dir="ltr">{MANUAL_PAYMENT.wallet}</span>
      </a>
      <p className="mt-2 text-xs">
        الدفع يدوي: لا خصم تلقائي من الموقع، ولا تجديد تلقائي. الاشتراك يتفعّل على حسابك لمدة {plan.nameAr} من يوم التفعيل.
      </p>
    </section>
  );
}
