import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "الخصوصية",
  description: "ما البيانات التي يحفظها PrüfFit، ولماذا، ومن يراها.",
};

export default function PrivacyPage() {
  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-10 leading-8 text-slate-700">
      <h1 className="text-2xl font-bold text-slate-900">الخصوصية</h1>
      <p className="mt-2 text-sm text-slate-500">آخر تحديث: 14 ديسمبر 2026</p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">ما الذي نحفظه</h2>
      <ul className="mt-2 list-disc pr-6">
        <li>لو عملت حساب: البريد إلكتروني وكلمة السر (كلمة السر محفوظة مشفّرة عند مزوّد الحسابات، ولا نراها).</li>
        <li>ما تكتبه في التصحيح، والتصحيح نفسه، والدرجة.</li>
        <li>بطاقات المراجعة، ونتايج التمارين، وتقدّمك في الخطة.</li>
        <li>عدد الزيارات لكل صفحة، من غير أي بيانات شخصية (لا نسجل الاسم ولا الجهاز ولا الموقع).</li>
      </ul>
      <p className="mt-4">
        جزء من هذه البيانات يُحفظ في متصفحك (ليعمل دون إنترنت)، وجزء يُحفظ في حسابك
        لو سجّلت الدخول.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">الذكاء الاصطناعي</h2>
      <p className="mt-2">
        حين تطلب تصحيح موضوع أو محادثة، يُرسل نصك إلى مزوّد خدمة الذكاء الاصطناعي
        (Google Gemini) ليرجع التصحيح. والصوت في تمارين الاستماع يُولّد من نص نكتبه نحن،
        لا من صوتك. نحن لا نبيع بياناتك، ولا توجد إعلانات ولا متتبعات من شركات أخرى.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">من يرى بياناتك</h2>
      <p className="mt-2">
        حسابك ونتائجك تراها أنت فقط. صاحب المنصة يرى إجماليات مجهولة (مثلًا عدد الزيارات)
        ليعرف ما يحتاج إلى تحسين.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">المدة والحذف</h2>
      <p className="mt-2">
        نحفظ بياناتك طول ما الحساب موجود. إن أردت حذف كل شيء، أرسل إلى{" "}
        <a dir="ltr" href="mailto:hossam.h.abdullah@gmail.com" className="text-sky-700 hover:underline">
          hossam.h.abdullah@gmail.com
        </a>{" "}
        وسنمسح الحساب والنتايج المرتبطة بيه. وتقدر في أي وقت تمسح بيانات المتصفح بنفسك.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">ملفات تعريف الارتباط</h2>
      <p className="mt-2">
        نستخدم تخزين المتصفح (localStorage) لحفظ نتائجك وبطاقاتك، وكوكيز ضرورية فقط
        لجلسة تسجيل الدخول. لا توجد كوكيز إعلانات.
      </p>
    </main>
  );
}
