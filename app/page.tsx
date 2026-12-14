import Link from "next/link";
import type { Metadata } from "next";
import AuthStatus from "@/app/components/AuthStatus";
import SloganBand from "@/app/components/SloganBand";
import Mascot from "@/app/components/Mascot";
import { SECTIONS, SectionIcon, type SectionKey } from "@/app/components/Section";
import { PLANS } from "@/lib/plans";
import { LEIL_DE, LEIL_FIRST_MENTION, LEIL_WHAT_AR } from "@/lib/persona";
import MobileMenu from "@/app/components/MobileMenu";

export const metadata: Metadata = {
  title: "PrüfFit — تدريب امتحان جوته B1 و B2 بالعربي",
  description:
    "منصة عربية للتدريب على جوته B1 و B2: تصحيح Schreiben فوري، قراءة واستماع بالوقت، محادثة بالصوت مع ممتحن، خطة أسبوع، وخريطة أخطاء — كلها من نتايجك الحقيقية.",
};

export default function HomePage() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <div className="min-[361px]:hidden"><MobileMenu /></div>
            <span className="text-xl font-bold text-blue-600 shrink-0">PrüfFit</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-blue-600">المزايا</a>
            <a href="#how" className="hover:text-blue-600">كيف تعمل</a>
            <Link href="/lesen" className="hover:text-blue-600">محاكي القراءة</Link>
            <Link href="/sprechen" className="hover:text-blue-600">محاكي المحادثة</Link>
            <Link href="/hoeren" className="hover:text-blue-600">محاكي الاستماع</Link>
            <Link href="/pruefung" className="hover:text-blue-600">امتحان كامل</Link>
            <Link href="/modellsatz" className="hover:text-blue-600">تدريب بالوقت</Link>
            <Link href="/woerterbuch" className="hover:text-blue-600">القاموس</Link>
            <Link href="/wortbilder" className="hover:text-blue-600">بطاقات الكلمات</Link>
            <Link href="/wortbilder" className="hover:text-blue-600">بطاقات الكلمات</Link>
            <Link href="/karten" className="hover:text-blue-600">بطاقاتي</Link>
            <Link href="/fortschritt" className="hover:text-blue-600">تقدمي</Link>
            <Link href="/plan" className="hover:text-blue-600">خطة الأسبوع</Link>
            <Link href="/fehler" className="hover:text-blue-600">خريطة الأخطاء</Link>
            <Link href="/einstufung" className="hover:text-blue-600">تحديد المستوى</Link>
            <Link href="/gespraech" className="hover:text-blue-600">دروس المحادثة</Link>
            <Link href="/pruefer" className="hover:text-blue-600">ممتحن Sprechen</Link>
            <Link href="/tagesaufgabe" className="hover:text-blue-600">تحدي اليوم</Link>
            <a href="#pricing" className="hover:text-blue-600">الباقات</a>
          </nav>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0 pb-0.5 text-[11px] [&_a]:text-[11px] sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <AuthStatus />
            <Link
              href="/grader"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
            >
              جرب التصحيح مجاناً
            </Link>
          </div>
        </div>
        {/* The desktop nav is hidden on phones, so the modules get their own strip. */}
        <div className="hidden min-[361px]:block md:hidden border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 py-2 flex gap-4 overflow-x-auto text-xs font-medium text-slate-600 whitespace-nowrap">
            <Link href="/grader" className="hover:text-blue-600">Schreiben</Link>
            <Link href="/pruefung" className="hover:text-blue-600">امتحان كامل</Link>
            <Link href="/lesen" className="hover:text-blue-600">Lesen</Link>
            <Link href="/hoeren" className="hover:text-blue-600">Hören</Link>
            <Link href="/sprechen" className="hover:text-blue-600">Sprechen</Link>
            <Link href="/modellsatz" className="hover:text-blue-600">Modellsatz</Link>
            <Link href="/woerterbuch" className="hover:text-blue-600">القاموس</Link>
            <Link href="/karten" className="hover:text-blue-600">بطاقاتي</Link>
            <Link href="/fortschritt" className="hover:text-blue-600">تقدمي</Link>
            <Link href="/plan" className="hover:text-blue-600">خطة الأسبوع</Link>
            <Link href="/fehler" className="hover:text-blue-600">خريطة الأخطاء</Link>
            <Link href="/einstufung" className="hover:text-blue-600">تحديد المستوى</Link>
            <Link href="/gespraech" className="hover:text-blue-600">دروس المحادثة</Link>
            <Link href="/pruefer" className="hover:text-blue-600">ممتحن Sprechen</Link>
            <Link href="/tagesaufgabe" className="hover:text-blue-600">تحدي اليوم</Link>
          </div>
        </div>
      </header>

      <section className="hero-wash max-w-5xl mx-auto px-4 pt-14 pb-20">
        <h1 className="text-center text-2xl md:text-3xl font-extrabold text-slate-900">
          اجتز امتحان جوته من أول مرة
        </h1>
        <div className="mt-8 flex flex-col md:flex-row items-center gap-6">
          <Mascot className="w-28 md:w-36 shrink-0 drop-shadow-sm" />
          <div className="flex-1 w-full">
            <SloganBand />
          </div>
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
            عرض باقات الاشتراك
          </a>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-4">
        <div className="rounded-2xl border border-blue-200 bg-gradient-to-l from-blue-50 to-white p-5">
          <p className="text-sm font-bold text-slate-900">
            {LEIL_FIRST_MENTION} — {LEIL_WHAT_AR}
          </p>
          <p className="mt-2 text-sm leading-7 text-slate-700">
            أهلاً بيك. لو دي أول مرة، ابدأ من «أول أسبوع»: امتحان مستوى ٢٠ سؤال في ١٠ دقايق، وبعده خطة أسبوع
            مبنية على أضعف ٣ نقاط عندك، وكل نقطة مربوطة بعقدة في خريطة الجرامر.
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
            ليه تتدرب معنا بدل ملفات الـ PDF؟
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h3 className="font-bold text-lg mb-2">تقييم وفق معايير جوته الـ 4</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                لا نكتفي بالإملاء؛ نقيم إتمام المهمة، ترابط الأفكار، المفردات، والقواعد مع درجة من 100.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h3 className="font-bold text-lg mb-2">نسخة ألمانية محسّنة لمستواك</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                بعد كل تصحيح تحصل على إعادة صياغة احترافية لنصك تناسب مستوى B1 أو B2 لتتعلم الأسلوب الصحيح.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h3 className="font-bold text-lg mb-2">توفير الوقت وتكلفة الكورسات</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                صحح عشرات الموضوعات في أي وقت من موبايلك بدون انتظار مدرس أو إعادة دفع رسوم الامتحان.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">كيف تعمل المنصة؟</h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          {[
            { n: "1", t: "اختر مستواك والمهمة", d: "حدد B1 أو B2 واختر موضوع امتحان جاهز أو اكتب سؤالك." },
            { n: "2", t: "اكتب موضوعك بالألماني", d: "اكتب الإيميل أو الرأي كما في قاعة الامتحان تماماً." },
            { n: "3", t: "استلم التقرير في ثوانٍ", d: "شاهد درجتك المتوقعة، أخطاءك، والشرح المبسط بالعربي." },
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
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-3">باقات الاشتراك</h2>
          <p className="text-center text-sm text-slate-600 mb-2">
            الاشتراك حاليًا بكود تفعيل: بتشتري الكود وتفعّله من صفحة «تفعيل كود».
          </p>
          <div className="mx-auto mb-10 max-w-md rounded-xl bg-amber-50 p-4 text-center text-sm text-amber-900">
            <p className="font-semibold">طريقة الدفع</p>
            <p className="mt-2">
              عنوان إنستاباي: <span dir="ltr" className="font-mono font-bold">hos1718@instapay</span>
            </p>
            <p>
              رقم المحفظة: <span dir="ltr" className="font-mono font-bold">01027806877</span>
            </p>
            <p className="mt-2">بعد التحويل ابعت صورة التحويل على واتساب وهنبعتلك كود التفعيل.</p>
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
              <h3 className="font-bold text-lg">التجربة المجانية</h3>
              <p className="text-3xl font-extrabold my-4">0 ج.م</p>
              <ul className="text-sm text-slate-600 space-y-2 mb-6 flex-1">
                <li>• جزء قراءة ونص استماع كل يوم</li>
                <li>• تصحيح كتابة واحد في اليوم</li>
              </ul>
              <Link href="/lesen" className="text-center py-2.5 rounded-xl border border-slate-300 font-semibold hover:bg-slate-50">
                ابدأ مجاناً
              </Link>
            </div>

            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`p-6 rounded-2xl flex flex-col ${
                  plan.best ? "border-2 border-blue-600 bg-blue-50/30" : "border border-slate-200"
                }`}
              >
                {plan.best && <span className="text-xs font-bold text-blue-600 mb-1">الأكثر طلباً</span>}
                <h3 className="font-bold text-lg">{plan.nameAr}</h3>
                <p className="text-3xl font-extrabold my-4">
                  {plan.priceEGP} ج.م{" "}
                  <span className="text-sm font-normal text-slate-500">/ {plan.days} يوم</span>
                </p>
                <ul className="text-sm text-slate-600 space-y-2 mb-6 flex-1">
                  <li>• كل الأقسام الأربعة بلا حدود يومية</li>
                  <li>• امتحان كامل بالوقت</li>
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
            وبنبعتلك طريقة التحويل والكود، والكود بيتفعّل من صفحة «تفعيل كود».
          </p>
        </div>
      </section>
    </main>
  );
}