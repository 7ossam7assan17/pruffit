import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "شروط الاستخدام — PrüfFit",
  description: "شروط استخدام منصة PrüfFit للتدريب على امتحان جوته B1 وB2.",
};

export default function TermsPage() {
  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-10 leading-8 text-slate-700">
      <h1 className="text-2xl font-bold text-slate-900">شروط الاستخدام</h1>
      <p className="mt-2 text-sm text-slate-500">آخر تحديث: 14 ديسمبر 2026</p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">١. المنصة دي إيه</h2>
      <p className="mt-2">
        PrüfFit منصة تدريب مستقلة على امتحان اللغة الألمانية بمستويي B1 وB2. إحنا مش معهد جوته،
        ومش مرتبطين بيه، ومفيش أي شهادة بتطلع من هنا. النصوص والتمارين اللي على الموقع مكتوبة
        بنفسنا على نمط الامتحان، ومش نسخ من امتحانات جوته الرسمية.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">٢. الدرجات والتقييم</h2>
      <p className="mt-2">
        التصحيح بيتم بواسطة نموذج ذكاء اصطناعي وفق معايير التقييم المعروفة، والنتيجة تقدير
        للتدريب بس. مش درجة رسمية، ومش تنبؤ مضمون بنتيجتك في الامتحان الحقيقي.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">٣. حسابك</h2>
      <p className="mt-2">
        تقدر تستخدم الموقع من غير حساب، ونتايجك بتتحفظ في المتصفح بتاعك. لو عملت حساب،
        المسؤولية عليك إن كلمة السر تفضل معاك، ومتشاركهاش.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">٤. الاستخدام المقبول</h2>
      <p className="mt-2">
        ممنوع تحاول تعطّل الموقع، أو تسحب المحتوى آليًا بكميات كبيرة، أو تستخدمه في حاجة مخالفة
        للقانون. فيه حدود على عدد الطلبات في الدقيقة، ولو تعديتها هتوقف مؤقتًا.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">٥. المحتوى</h2>
      <p className="mt-2">
        التمارين والنصوص اللي إحنا كتبناها ملك المنصة. النصوص اللي إنت بتكتبها في التصحيح
        ملكك، وإحنا بنستخدمها بس عشان نصححها ونحفظها لك.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">٦. التغييرات والمسؤولية</h2>
      <p className="mt-2">
        ممكن نغيّر المحتوى أو الميزات في أي وقت، وممكن الموقع يوقف شوية للصيانة. بنحاول
        نصلّح أي مشكلة بسرعة، ومفيش ضمان إن الموقع هيفضل شغّال من غير انقطاع. لو حصلت مشكلة،
        كلّمنا الأول على{" "}
        <a dir="ltr" href="mailto:hossam.h.abdullah@gmail.com" className="text-sky-700 hover:underline">
          hossam.h.abdullah@gmail.com
        </a>
        .
      </p>
    </main>
  );
}
