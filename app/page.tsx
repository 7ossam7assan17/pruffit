import Link from "next/link";
import FoundingOffer from "@/app/components/FoundingOffer";
import type { Metadata } from "next";
import AuthStatus from "@/app/components/AuthStatus";
import { SECTIONS, SectionIcon, type SectionKey } from "@/app/components/Section";
import { MANUAL_PAYMENT, SUBSCRIPTION_FEATURES, SUBSCRIPTION_PLAN } from "@/lib/plans";
import { LEIL_FIRST_MENTION, LEIL_WHAT_AR } from "@/lib/persona";
import HomeQuestion from "@/app/components/HomeQuestion";
import { READING_TESTS } from "@/lib/lesen-data";
import SiteHeader from "@/app/components/SiteHeader";

export const metadata: Metadata = {
  title: "PrüfFit — تدريب امتحان جوته B1 و B2 بالعربي",
  description:
    "منصة عربية للتدريب على جوته B1 و B2: تصحيح Schreiben فوري، قراءة واستماع بالوقت، محادثة بالصوت مع ممتحن، خطة أسبوع، وخريطة أخطاء — كلها من نتايجك الحقيقية.",
};

// Three real B1 reading items for the front page, answers stripped: the key is
// fetched after each answer, through the same route every page uses.
const SAMPLE_ITEMS = [1, 2, 3]
  .map((part) => READING_TESTS.find((test) => test.level === "B1" && test.part === part))
  .filter((test): test is NonNullable<typeof test> => Boolean(test))
  .map((test) => ({
    id: test.questions[0].id,
    level: test.level,
    part: test.part,
    text: test.questions[0].text,
    options: test.questions[0].options,
  }));

export default function HomePage() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader />

      <section className="mx-auto max-w-3xl px-4 pt-8 sm:pt-12">
        <p className="text-sm font-normal text-slate-500">امتحان Goethe-Zertifikat</p>
        <h1 className="mt-2 text-2xl font-bold leading-9 text-slate-900 sm:text-3xl sm:leading-10">
          امتحان جوته B1 — ابدأ بسؤال حقيقي
        </h1>

        <div className="mt-6">
          <HomeQuestion items={SAMPLE_ITEMS} />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link
            href="/lesen"
            className="w-full rounded-lg bg-blue-700 px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-800 sm:w-auto"
          >
            ابدأ تدريب مجاني
          </Link>
          <Link href="/pruefung" className="text-sm font-normal text-slate-600 underline hover:text-blue-700">
            الامتحان الكامل بالوقت
          </Link>
          <Link href="/grader" className="text-sm font-normal text-slate-600 underline hover:text-blue-700">
            تصحيح Schreiben
          </Link>
          <a href="#pricing" className="text-sm font-normal text-slate-600 underline hover:text-blue-700">
            الباقات
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-2">
        <h2 className="text-base font-bold text-slate-900">أرقام الامتحان</h2>
        <dl className="mt-2 divide-y divide-slate-200 border-y border-slate-200 text-sm">
          {[
            { de: "Lesen", ar: "القراءة", minutes: "٦٥ دقيقة" },
            { de: "Hören", ar: "الاستماع", minutes: "٤٠ دقيقة" },
            { de: "Schreiben", ar: "الكتابة", minutes: "٦٠ دقيقة" },
            { de: "Sprechen", ar: "المحادثة", minutes: "١٥ دقيقة" },
          ].map((part) => (
            <div key={part.de} className="flex items-center justify-between gap-3 py-2">
              <dt className="font-normal text-slate-700">
                <span dir="ltr">{part.de}</span> — {part.ar}
              </dt>
              <dd className="font-normal text-slate-500">{part.minutes}</dd>
            </div>
          ))}
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="font-normal text-slate-700">النجاح</dt>
            <dd className="font-normal text-slate-500">٦٠ من ١٠٠ في كل جزء</dd>
          </div>
        </dl>
        <p className="mt-2 text-xs font-normal leading-6 text-slate-500">
          الأرقام من ترتيب جوته الرسمي للامتحان. PrüfFit منصة تدريب مستقلة، مش تابعة لمعهد جوته.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6">
        <h2 className="text-base font-bold text-slate-900">وبعد ما تتدرب</h2>
        <div className="mt-2 divide-y divide-slate-200 border-y border-slate-200">
          <Link href="/mein-plan" className="flex items-center justify-between gap-3 py-3 hover:text-blue-700">
            <span className="text-sm font-normal text-slate-700">خطة يومية على موعد امتحانك + دفتر الأخطاء</span>
            <span className="text-sm font-normal text-slate-400">←</span>
          </Link>
          <Link href="/fehlerheft" className="flex items-center justify-between gap-3 py-3 hover:text-blue-700">
            <span className="text-sm font-normal text-slate-700">دفتر الأخطاء: كل سؤال غلطت فيه بيتسجل لوحده</span>
            <span className="text-sm font-normal text-slate-400">←</span>
          </Link>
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
          <p className="mb-6 text-center text-sm text-slate-600">
            {MANUAL_PAYMENT.explanation}
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="p-6 rounded-2xl border border-slate-200 flex flex-col">
              <h3 className="font-bold text-lg">المجاني</h3>
              <p className="text-3xl font-extrabold my-4">٠ جنيه</p>
              <ul className="text-sm text-slate-600 space-y-2 mb-6 flex-1">
                <li>• ٣ تصحيحات كتابة كل يوم</li>
                <li>• القاموس ٢٠ بحث و٢ موضوع بطاقات ونصين استماع كل يوم</li>
                <li>• القراءة والجرامر وبناء الجملة من غير حد</li>
              </ul>
              <Link href="/lesen" className="text-center py-2.5 rounded-xl border border-slate-300 font-semibold hover:bg-slate-50">
                ابدأ مجانًا
              </Link>
            </div>

            {[SUBSCRIPTION_PLAN].map((plan) => (
              <div
                key={plan.id}
                className={`p-6 rounded-2xl flex flex-col ${
                  plan.best ? "border-2 border-blue-600 bg-blue-50/30" : "border border-slate-200"
                }`}
              >

                <h3 className="font-bold text-lg">{plan.nameAr}</h3>
                <p className="text-3xl font-extrabold my-4">
                  {plan.priceEGP} جنيه{" "}
                  <span className="text-sm font-normal text-slate-500">/ {plan.nameAr}</span>
                </p>
                <FoundingOffer plan={plan} />
                <ul className="text-sm text-slate-600 space-y-2 mb-6 flex-1">
                  {SUBSCRIPTION_FEATURES.map((feature) => <li key={feature}>• {feature}</li>)}
                </ul>
                <Link
                  href="/einloesen"
                  className={`text-center py-2.5 rounded-xl font-semibold ${
                    plan.best
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "border border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  فعّل اشتراكك
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}