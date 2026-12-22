import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "شروط الاستخدام",
  description: "شروط استخدام منصة PrüfFit للتدريب على امتحان جوته B1 وB2.",
};

export default function TermsPage() {
  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-10 leading-8 text-slate-700">
      <h1 className="text-2xl font-bold text-slate-900">شروط الاستخدام</h1>
      <p className="mt-2 text-sm text-slate-500">آخر تحديث: 14 ديسمبر 2026</p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">١. ما هذه المنصة</h2>
      <p className="mt-2">
        PrüfFit منصة تدريب مستقلة على امتحان اللغة الألمانية بمستويي B1 وB2. نحن لسنا معهد جوته،
        ولسنا مرتبطين به، ولا تصدر أي شهادة من هنا. النصوص والتمارين على الموقع مكتوبة
        بأنفسنا على نمط الامتحان، وليست نسخًا من امتحانات جوته الرسمية.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">٢. الدرجات والتقييم</h2>
      <p className="mt-2">
        التصحيح يتم بواسطة نموذج ذكاء اصطناعي وفق معايير التقييم المعروفة، والنتيجة تقدير
        للتدريب فقط. ليست درجة رسمية، وليست تنبؤًا مضمونًا بنتيجتك في الامتحان الحقيقي.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">٣. حسابك</h2>
      <p className="mt-2">
        تقدر تستخدم الموقع من غير حساب، ونتايجك تتحفظ في المتصفح الخاص بك. لو عملت حساب،
        المسؤولية عليك إن كلمة السر تفضل معاك، ومتشاركهاش.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">٤. الاستخدام المقبول</h2>
      <p className="mt-2">
        ممنوع تحاول تعطّل الموقع، أو تسحب المحتوى آليًا بكميات كبيرة، أو تستخدمه في شيء مخالف
        للقانون. هناك حدود على عدد الطلبات في الدقيقة، وإن تجاوزتها ستتوقف مؤقتًا.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">٥. المحتوى</h2>
      <p className="mt-2">
        التمارين والنصوص التي كتبناها ملك المنصة. النصوص التي تكتبها في التصحيح
        ملكك، ونستخدمها فقط لتصحيحها وحفظها لك.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">٦. التغييرات والمسؤولية</h2>
      <p className="mt-2">
        قد نغيّر المحتوى أو الميزات في أي وقت، وقد يتوقف الموقع قليلًا للصيانة. نحاول
        إصلاح أي مشكلة بسرعة، ولا ضمان أن يبقى الموقع يعمل دون انقطاع. إن حدثت مشكلة،
        كلّمنا الأول على{" "}
        <a dir="ltr" href="mailto:hossam.h.abdullah@gmail.com" className="text-sky-700 hover:underline">
          hossam.h.abdullah@gmail.com
        </a>
        .
      </p>
    </main>
  );
}
