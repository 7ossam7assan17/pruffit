import Link from "next/link";
import FoundingOffer from "@/app/components/FoundingOffer";
import type { Metadata } from "next";
import AuthStatus from "@/app/components/AuthStatus";
import { MANUAL_PAYMENT, SUBSCRIPTION_FEATURES, SUBSCRIPTION_PLAN } from "@/lib/plans";
import HomeQuestion from "@/app/components/HomeQuestion";
import HomeReport, { type ReportPart } from "@/app/components/HomeReport";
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
    topicAr: /\(([^)]+)\)/.exec(test.title)?.[1] ?? test.title,
    testId: test.id,
  }));

// The numbers below are the report of a real full exam taken inside the site
// (model 1, B1): reading 9/30, listening 5/30, writing and speaking not graded.
const REPORT_PARTS: ReportPart[] = [
  { key: "lesen", de: "Lesen", ar: "القراءة", points: 30, detail: "9 من 30 صح" },
  { key: "hoeren", de: "Hören", ar: "الاستماع", points: 17, detail: "5 من 30 صح" },
  { key: "schreiben", de: "Schreiben", ar: "الكتابة", points: null, detail: "مش متصحح" },
  { key: "sprechen", de: "Sprechen", ar: "المحادثة", points: null, detail: "مش متصحح" },
];

export default function HomePage() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader />

      <section className="mx-auto max-w-3xl px-4 pt-8 sm:pt-12">
        <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">PrüfFit</h1>
        <p className="mt-2 text-base font-normal leading-7 text-slate-600">اسم ألماني، لأن الامتحان ألماني.</p>

        <div className="mt-6">
          <HomeReport score={24} parts={REPORT_PARTS} />
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/pruefung"
            className="inline-block w-full rounded-lg bg-blue-700 px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-800 sm:w-auto"
          >
            ابدأ امتحان كامل
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/zertifikat" aria-label="شهادة PrüfFit" className="block w-14 shrink-0">
              <span className="flex h-18 w-14 flex-col items-center justify-between rounded border border-slate-300 bg-white px-1 py-1.5">
                <span className="text-[7px] font-bold leading-none text-slate-500">PrüfFit</span>
                <span className="block h-px w-6 bg-slate-200" />
                <span className="text-[7px] font-normal leading-none text-slate-400">شهادة</span>
                <span className="rounded-sm bg-slate-100 px-1 py-0.5 text-[7px] font-normal leading-none text-slate-500">مقفولة</span>
              </span>
            </Link>
            <p className="text-xs font-normal leading-5 text-slate-600">
              وصل ٦٠ في الأربعه وخد{" "}
              <Link href="/zertifikat" className="font-bold text-blue-700 underline">شهادة PrüfFit</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pt-10">
        <h2 className="text-base font-bold text-slate-900">جرّب سؤال من الامتحان دلوقتي</h2>
        <p className="mt-1 text-sm font-normal leading-7 text-slate-600">
          سؤال حقيقي من بنك القراءة، بيتصحح على الصفحه بالشرح — من غير تسجيل.
        </p>
        <div className="mt-3">
          <HomeQuestion items={SAMPLE_ITEMS} />
        </div>
      </section>

      <section id="pricing" className="bg-white py-16 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-3">الباقات</h2>
          <p className="text-center text-sm text-slate-600 mb-2">
            الاشتراك بكود تفعيل: بتشتري الكود وتفعّله من صفحة «فعّل الكود». الشهادة والامتحانات الكاملة
            بتتفتح مع الاشتراك.
          </p>
          <p className="mb-6 text-center text-sm text-slate-600">
            {MANUAL_PAYMENT.explanation}
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="p-6 rounded-2xl border border-slate-200 flex flex-col">
              <h3 className="font-bold text-lg">مجاني</h3>
              <p className="text-2xl font-bold my-4">من غير اشتراك</p>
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