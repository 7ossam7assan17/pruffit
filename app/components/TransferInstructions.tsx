import { MANUAL_PAYMENT, SUBSCRIPTION_PLAN } from "@/lib/plans";
import FoundingOffer from "./FoundingOffer";

export default function TransferInstructions() {
  const plan = SUBSCRIPTION_PLAN;
  return (
    <section className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-900" aria-label="طريقة الدفع">
      <h2 className="font-semibold">الاشتراك: {plan.priceEGP} جنيه / {plan.nameAr}</h2>
      <FoundingOffer plan={plan} />
      <ol className="mt-2 list-decimal space-y-2 pr-5">
        <li>ابعت إيميل حسابك على واتساب واستنى تأكيد المبلغ قبل التحويل.</li>
        <li>بعد التأكيد، حوّل المبلغ على إنستاباي <span dir="ltr" className="font-mono font-bold">{MANUAL_PAYMENT.instaPay}</span> أو فودافون كاش <span dir="ltr" className="font-mono font-bold">{MANUAL_PAYMENT.wallet}</span>.</li>
        <li>ابعت إيصال التحويل على واتساب. هنبعتلك كود تفعّله هنا.</li>
      </ol>
      <a href={MANUAL_PAYMENT.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700">
        واتساب <span dir="ltr">{MANUAL_PAYMENT.wallet}</span>
      </a>
    </section>
  );
}
