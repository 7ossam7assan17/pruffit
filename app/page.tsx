import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import AuthStatus from "@/app/components/AuthStatus";
import SloganBand from "@/app/components/SloganBand";
import { SECTIONS, SectionIcon, type SectionKey } from "@/app/components/Section";
import { PLANS } from "@/lib/plans";
import { LEIL_DE, LEIL_FIRST_MENTION, LEIL_WHAT_AR } from "@/lib/persona";
import SiteHeader from "@/app/components/SiteHeader";

export const metadata: Metadata = {
  title: "PrüfFit — تدريب امتحان جوته B1 و B2 بالعربي",
  description:
    "منصة عربية للتدريب على جوته B1 و B2: تصحيح Schreiben فوري، قراءة واستماع بالوقت، محادثة بالصوت مع ممتحن، خطة أسبوع، وخريطة أخطاء — كلها من نتايجك الحقيقية.",
};

export default function HomePage() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader />

      <section className="hero-wash max-w-5xl mx-auto px-4 pt-10 pb-20">
        <div className="flex justify-center">
          <Image
            src="/hero-student.png"
            alt="طالبة على PrüfFit"
            width={592}
            height={592}
            priority
            className="h-36 w-36 md:h-52 md:w-52 object-contain"
          />
        </div>
        <h1 className="mt-4 text-center text-2xl md:text-3xl font-extrabold text-slate-900">
          محدش بيسمعك؟ إحنا هنسمعك وهنعلمك.
        </h1>
        <div className="mt-8">
          <SloganBand />
        </div>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/modellsatz"
            className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-semibold px-7 py-3.5 rounded-xl shadow-sm transition"
          >
            تدريب بالوقت على ترتيب الامتحان
          </Link>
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
            عرض الباقات
          </a>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-4">
        <div className="rounded-2xl border border-blue-200 bg-gradient-to-l from-blue-50 to-white p-5">
          <p className="text-sm font-bold text-slate-900">
            {LEIL_FIRST_MENTION} — {LEIL_WHAT_AR}
          </p>
          <p className="mt-2 text-sm leading-7 text-slate-700">
            أول مرة هنا؟ ابدأ من «أول أسبوع»: امتحان مستوى ٢٠ سؤال في ١٠ دقايق، وبعده خطة أسبوع على أضعف ٣ حاجات عندك، وكل واحدة مربوطة بعقدة في خريطة الجرامر.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href="/start"
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              ابدأ أول أسبوع
            </Link>
            <Link
              href="/grammatik"
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800"
            >
              خريطة الجرامر
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {(Object.keys(SECTIONS) as SectionKey[]).map((key) => {
            const meta = SECTIONS[key];
            return (
              <Link
                key={key}
                href={meta.href}
                className="group card-lift bg-white border border-slate-200 rounded-2xl p-4 hover:border-slate-300"
              >
                <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border ${meta.chip}`}>
                  <SectionIcon section={key} className="w-5 h-5" />
                </span>
                <p className="mt-3 font-bold text-sm text-slate-900">{meta.de}</p>
                <p className="text-xs text-slate-500">{meta.ar}</p>
                <span className={`mt-3 block h-1 w-8 rounded-full ${meta.dot} opacity-70 group-hover:w-12 transition-all`} />
              </Link>
            );
          })}
        </div>
      </section>

      <section id="features" className="bg-white py-16 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            ليه تتدرب هنا بدل ما تنزّل ملفات؟
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h3 className="font-bold text-lg mb-2">تصحيح على ٤ معايير زي جوته</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                مش إملاء وبس. بنقيس إتمام المهمة، ترابط الكلام، المفردات، والقواعد — ودرجة من ١٠٠.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h3 className="font-bold text-lg mb-2">نسخة ألمانية أحسن من نصك</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                بعد كل تصحيح بتاخد نصك معاد صياغته على مستوى B1 أو B2، عشان تشوف الأسلوب الصح.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h3 className="font-bold text-lg mb-2">أرخص وأسرع من كورس</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                صحح مواضيع كتير في أي وقت من موبايلك، من غير ما تستنى مدرس ولا تدفع تاني.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">بتشتغل إزاي؟</h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          {[
            { n: "1", t: "اختار مستواك والمهمة", d: "B1 أو B2، وبعدها موضوع جاهز أو سؤالك." },
            { n: "2", t: "اكتب بالألماني", d: "اكتب الإيميل أو الرأي زي ما هتكتبه في الامتحان بالظبط." },
            { n: "3", t: "شوف نتيجتك في ثواني", d: "درجتك، أخطاءك، والشرح بالعربي." },
          ].map((s) => (
            <div key={s.n} className="p-6 bg-white rounded-2xl border border-slate-200">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mx-auto mb-3">
                {s.n}
              </div>
              <h3 className="font-bold mb-2">{s.t}</h3>
              <p className="text-sm text-slate-600">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="bg-white py-16 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-3">الباقات</h2>
          <p className="text-center text-sm text-slate-600 mb-2">
            الاشتراك بكود تفعيل: بتشتري الكود وتفعّله من صفحة «فعّل الكود».
          </p>
          <div className="mx-auto mb-10 max-w-md rounded-xl bg-amber-50 p-4 text-center text-sm text-amber-900">
            <p className="font-semibold">إزاي تشترك في ٣ خطوات</p>
            <p className="mt-2">
              ١. حوّل على إنستاباي <span dir="ltr" className="font-mono font-bold">hos1718@instapay</span> — أو المحفظة{" "}
              <span dir="ltr" className="font-mono font-bold">01027806877</span>.
            </p>
            <p>٢. ابعت صورة التحويل على واتساب، ومعاها إيميل حسابك هنا.</p>
            <p>٣. هنبعتلك كود التفعيل — بنرد عادةً في نفس اليوم — وتفعّله من صفحة «فعّل الكود».</p>
            <a
              href="https://wa.me/201027806877?text=%D8%B9%D8%A7%D9%8A%D8%B2%20%D8%A3%D8%B4%D8%AA%D8%B1%D9%83%20%D9%81%D9%8A%20Pr%C3%BCfFit%20%E2%80%94%20%D9%85%D9%85%D9%83%D9%86%20%D8%A3%D8%B9%D8%B1%D9%81%20%D8%B7%D8%B1%D9%8A%D9%82%D8%A9%20%D8%A7%D9%84%D8%AF%D9%81%D8%B9%D8%9F"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700"
            >
              واتساب 01027806877
            </a>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            <div className="p-6 rounded-2xl border border-slate-200 flex flex-col">
              <h3 className="font-bold text-lg">المجاني</h3>
              <p className="text-3xl font-extrabold my-4">٠ جنيه</p>
              <ul className="text-sm text-slate-600 space-y-2 mb-6 flex-1">
                <li>• تصحيح كتابة واحد كل يوم</li>
                <li>• تدريب مفتوح على القراءة والاستماع</li>
              </ul>
              <Link href="/lesen" className="text-center py-2.5 rounded-xl border border-slate-300 font-semibold hover:bg-slate-50">
                ابدأ مجانًا
              </Link>
            </div>

            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`p-6 rounded-2xl flex flex-col ${
                  plan.best ? "border-2 border-blue-600 bg-blue-50/30" : "border border-slate-200"
                }`}
              >
                {plan.best && <span className="text-xs font-bold text-blue-600 mb-1">الأكثر طلبًا</span>}
                <h3 className="font-bold text-lg">{plan.nameAr}</h3>
                <p className="text-3xl font-extrabold my-4">
                  {plan.priceEGP} جنيه{" "}
                  <span className="text-sm font-normal text-slate-500">/ {plan.days} يوم</span>
                </p>
                <ul className="text-sm text-slate-600 space-y-2 mb-6 flex-1">
                  <li>• امتحان كامل بالوقت وتقرير نهائي</li>
                  <li>• تصحيح ومحادثة من غير حد يومي</li>
                  <li>{plan.noteAr}</li>
                </ul>
                <Link
                  href="/einloesen"
                  className={`text-center py-2.5 rounded-xl font-semibold ${
                    plan.best
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "border border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  عندي كود — فعّله
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-500 mt-8">
            عايز كود؟{" "}
            <a
              href="https://wa.me/201027806877?text=%D8%B9%D8%A7%D9%8A%D8%B2%20%D8%A3%D8%B4%D8%AA%D8%B1%D9%83%20%D9%81%D9%8A%20Pr%C3%BCfFit%20%E2%80%94%20%D9%85%D9%85%D9%83%D9%86%20%D8%A3%D8%B9%D8%B1%D9%81%20%D8%B7%D8%B1%D9%8A%D9%82%D8%A9%20%D8%A7%D9%84%D8%AF%D9%81%D8%B9%D8%9F"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-700 underline"
            >
              كلّمنا على واتساب
            </a>{" "}
            وبنبعتلك طريقة التحويل والكود، والكود بيتفعّل من صفحة «فعّل الكود».
          </p>
        </div>
      </section>
    </main>
  );
}