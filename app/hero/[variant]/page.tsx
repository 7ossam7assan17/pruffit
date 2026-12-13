import Link from "next/link";
import type { Metadata } from "next";
import AuthStatus from "@/app/components/AuthStatus";

// Unlisted preview of three homepage hero treatments for the slogan.
// Not linked from anywhere; remove once a variant is chosen.
export const metadata: Metadata = {
  title: "معاينة الهيرو",
  robots: { index: false, follow: false },
};

const VARIANTS = ["a", "b", "c"] as const;
type Variant = (typeof VARIANTS)[number];

export function generateStaticParams() {
  return VARIANTS.map((variant) => ({ variant }));
}

const S1 = "بص، لوحدك مفيش حد بيسمعك.";
const S2 = "احنا هنسمعك، ونصلح لك، ونعلمك، ونفهمك.";
const S3 = "يعني مش لجان.";
const S4 = "فكر كده، سجّل، وقول.";

function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <span className="text-xl font-bold text-blue-600">PrüfFit</span>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-blue-600">المزايا</a>
          <a href="#how" className="hover:text-blue-600">كيف تعمل</a>
          <Link href="/lesen" className="hover:text-blue-600">محاكي القراءة</Link>
          <Link href="/sprechen" className="hover:text-blue-600">محاكي المحادثة</Link>
          <Link href="/hoeren" className="hover:text-blue-600">محاكي الاستماع</Link>
          <Link href="/karten" className="hover:text-blue-600">بطاقاتي</Link>
          <a href="#pricing" className="hover:text-blue-600">الباقات</a>
        </nav>
        <div className="flex items-center gap-4">
          <AuthStatus />
          <Link
            href="/grader"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
          >
            جرب التصحيح مجاناً
          </Link>
        </div>
      </div>
    </header>
  );
}

function VariantA() {
  return (
    <section className="max-w-6xl mx-auto px-4 pt-14 pb-20 text-center">
      <h1 className="text-[15px] md:text-lg lg:text-xl font-extrabold leading-relaxed text-slate-900">
        {S1} {S2} {S3} {S4}
      </h1>
      <p className="text-sm md:text-base text-slate-500 mt-3">
        تصحيح فوري بالعربي على معايير جوته الأربعة.
      </p>
      <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mt-6 mb-7">
        متاح لمستويات A1 – A2 – B1 – B2
      </span>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/grader"
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3.5 rounded-xl shadow-sm transition"
        >
          ابدأ تصحيح Schreiben مجاناً
        </Link>
        <a
          href="#pricing"
          className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-semibold px-7 py-3.5 rounded-xl transition"
        >
          عرض باقات الاشتراك
        </a>
      </div>
    </section>
  );
}

function VariantB() {
  return (
    <section className="max-w-5xl mx-auto px-4 pt-16 pb-20 text-center">
      <h1>
        <span className="block text-2xl md:text-3xl font-extrabold leading-snug text-slate-900">
          {S1}
        </span>
        <span className="block text-3xl md:text-[44px] font-extrabold leading-tight text-blue-600 mt-3">
          {S2}
        </span>
      </h1>
      <p className="text-sm md:text-base font-semibold text-slate-500 mt-6">
        {S3} {S4}
      </p>
      <div className="mt-10">
        <Link
          href="/grader"
          className="inline-block w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-9 py-4 rounded-xl shadow-sm transition"
        >
          ابدأ تصحيح Schreiben مجاناً
        </Link>
      </div>
    </section>
  );
}

function VariantC() {
  return (
    <section className="max-w-5xl mx-auto px-4 pt-14 pb-20">
      <h1 className="text-center text-2xl md:text-3xl font-extrabold text-slate-900">
        اجتز امتحان جوته من أول مرة
      </h1>
      <div className="mt-8 rounded-3xl bg-blue-600 px-6 py-9 md:px-12 md:py-12 text-center shadow-sm">
        <p className="text-lg md:text-xl font-bold text-blue-50 leading-snug">{S1}</p>
        <p className="text-xl md:text-3xl font-extrabold text-white leading-tight mt-3">{S2}</p>
        <p className="text-sm md:text-base font-semibold text-blue-100 mt-4">
          {S3} {S4}
        </p>
      </div>
      <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/grader"
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3.5 rounded-xl shadow-sm transition"
        >
          ابدأ تصحيح Schreiben مجاناً
        </Link>
        <a
          href="#pricing"
          className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-semibold px-7 py-3.5 rounded-xl transition"
        >
          عرض باقات الاشتراك
        </a>
      </div>
    </section>
  );
}

export default async function HeroPreviewPage({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const { variant } = await params;
  const key = (VARIANTS as readonly string[]).includes(variant) ? (variant as Variant) : "a";

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      {key === "a" && <VariantA />}
      {key === "b" && <VariantB />}
      {key === "c" && <VariantC />}
    </main>
  );
}
