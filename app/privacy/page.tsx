import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "الخصوصية — PrüfFit",
  description: "إيه البيانات اللي PrüfFit بيحفظها، وليه، ومين بيشوفها.",
};

export default function PrivacyPage() {
  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-10 leading-8 text-slate-700">
      <h1 className="text-2xl font-bold text-slate-900">الخصوصية</h1>
      <p className="mt-2 text-sm text-slate-500">آخر تحديث: 14 ديسمبر 2026</p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">إيه اللي بنحفظه</h2>
      <ul className="mt-2 list-disc pr-6">
        <li>لو عملت حساب: الإيميل وكلمة السر (كلمة السر محفوظة مشفّرة عند مزوّد الحسابات، ومش بنشوفها).</li>
        <li>اللي بتكتبه في التصحيح، والتصحيح نفسه، والدرجة.</li>
        <li>بطاقات المراجعة، ونتايج التمارين، وتقدّمك في الخطة.</li>
        <li>عدد الزيارات لكل صفحة، من غير أي بيانات شخصية (مش بنسجّل الاسم ولا الجهاز ولا الموقع).</li>
      </ul>
      <p className="mt-3">
        جزء من البيانات ده بيتحفظ في المتصفح بتاعك (عشان يشتغل من غير نت)، وجزء بيتحفظ في حسابك
        لو سجّلت الدخول.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">الذكاء الاصطناعي</h2>
      <p className="mt-2">
        لما تطلب تصحيح موضوع أو محادثة، النص بتاعك بيتبعت لمزوّد خدمة الذكاء الاصطناعي
        (Google Gemini) عشان يرجع التصحيح. والصوت في تمارين الاستماع بيتولّد من نص بنكتبه إحنا،
        مش من صوتك. إحنا مش بنبيع بياناتك، ومفيش إعلانات ولا متتبعات من شركات تانية.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">مين بيشوف بياناتك</h2>
      <p className="mt-2">
        حسابك ونتايجك بتتشوفها إنت بس. صاحب المنصة بيشوف إجماليات مجهولة (مثلاً عدد الزيارات)
        عشان يعرف إيه اللي محتاج يتحسّن.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">المدة والحذف</h2>
      <p className="mt-2">
        بنحفظ بياناتك طول ما الحساب موجود. لو عايز تمسح كل حاجة، ابعت على{" "}
        <a dir="ltr" href="mailto:hossam.h.abdullah@gmail.com" className="text-sky-700 hover:underline">
          hossam.h.abdullah@gmail.com
        </a>{" "}
        وهنمسح الحساب والنتايج المرتبطة بيه. وتقدر في أي وقت تمسح بيانات المتصفح بنفسك.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">ملفات تعريف الارتباط</h2>
      <p className="mt-2">
        بنستخدم تخزين المتصفح (localStorage) عشان نحفظ نتايجك وبطاقاتك، وكوكيز ضرورية بس
        لجلسة تسجيل الدخول. مفيش كوكيز إعلانات.
      </p>
    </main>
  );
}
