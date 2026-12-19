import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "سياسة الاسترجاع والاستبدال — PrüfFit",
  description: "شروط استرجاع الاشتراك في PrüfFit: دفع لمرة واحدة لمدة 3 شهور، استرجاع كامل قبل تفعيل الكود.",
};

export default function RefundPage() {
  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-10 text-slate-800">
      <h1 className="text-2xl font-bold text-slate-900">سياسة الاسترجاع والاستبدال</h1>
      <p className="mt-3 text-sm leading-7 text-slate-600">
        PrüfFit منصة تدريب على امتحان جوته B1 و B2. الاشتراك بيتدفع مرة واحدة لمدة 3 شهور، وبيتفعّل بكود
        تفعيل بيتسلّم بعد تأكيد الدفع.
      </p>

      <section className="mt-6 space-y-4 text-sm leading-7">
        <div>
          <h2 className="text-base font-bold text-slate-900">استرجاع كامل</h2>
          <ul className="mt-2 list-disc space-y-2 pr-5">
            <li>لو الكود لسه ما اتفاعلش على أي حساب: استرجاع كامل للمبلغ المدفوع.</li>
            <li>لو فيه مشكلة تقنية عندنا منعتك من استخدام المنصة بعد الدفع: استرجاع كامل.</li>
            <li>لو الكود مش وصلك بعد تأكيد الدفع: بنبعت كود جديد، ولو ما وصلش، استرجاع كامل.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-bold text-slate-900">مفيش استرجاع بعد التفعيل</h2>
          <p className="mt-2">
            بعد ما الكود يتفعل على حساب، الاشتراك بيعتبر مستخدم، ومفيش استرجاع للمبلغ في الحالة دي — لأن المحتوى
            والتصحيح بيتفتحوا بالكامل من لحظة التفعيل.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-slate-900">الاستبدال</h2>
          <p className="mt-2">
            كود مش شغال أو متكرر؟ بنستبدله بكود جديد صالح بنفس المدة من غير أي رسوم إضافية.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-slate-900">إزاي تطلب استرجاع</h2>
          <p className="mt-2">
            ابعت على{" "}
            <a dir="ltr" href="mailto:hossam.h.abdullah@gmail.com" className="text-sky-700 hover:underline">
              hossam.h.abdullah@gmail.com
            </a>{" "}
            أو على واتساب{" "}
            <a dir="ltr" href="tel:+201027806877" className="text-sky-700 hover:underline">
              01027806877
            </a>{" "}
            واكتب فيه رقم الكود أو رقم التحويل. بنرد خلال 3 أيام عمل، والاسترجاع بيتم على نفس وسيلة الدفع.
          </p>
        </div>

        <p className="text-xs leading-6 text-slate-500">
          الصفحة دي جزء من شروط الاستخدام: <Link href="/terms" className="text-sky-700 hover:underline">شروط الاستخدام</Link>{" "}
          و<Link href="/privacy" className="text-sky-700 hover:underline">سياسة الخصوصية</Link>.
        </p>
      </section>
    </main>
  );
}
