import type { Metadata } from "next";
import Link from "next/link";

import FoundingOffer from "@/app/components/FoundingOffer";
import SiteHeader from "@/app/components/SiteHeader";
import HomeQuestion from "@/app/components/HomeQuestion";
import Gauge from "@/app/components/home/Gauge";
import CertificateCard from "@/app/components/home/CertificateCard";
import Icon, { type IconName } from "@/app/components/home/Icons";
import { MANUAL_PAYMENT, SUBSCRIPTION_FEATURES, SUBSCRIPTION_PLAN } from "@/lib/plans";
import { READING_TESTS } from "@/lib/lesen-data";
import { ALL_ITEMS } from "@/lib/hoeren-data";

export const metadata: Metadata = {
  title: "PrüfFit — جاهز للامتحان | تدريب جوته B1 بالعربي",
  description:
    "درجة PrüfFit من ١٠٠ تقولك انت جاهز لامتحان جوته B1 ولا لأ، وخط النجاح ٦٠. امتحان كامل بالوقت، تقرير بنقاط كل جزء، وشهادة PrüfFit لما تعدّي الأربعة.",
};

// The numbers below are the report of a real full exam taken inside the site
// (model 1, B1): reading 9/30, listening 5/30, writing and speaking not graded.
const SCORE = 24;
const READING_COUNT = READING_TESTS.flatMap((test) => test.questions).length;
const HOEREN_COUNT = ALL_ITEMS.length;
const TARGET = 60;

const PARTS = [
  { key: "lesen", de: "Lesen", ar: "القراءة", points: 30, detail: "9 من 30 صح" },
  { key: "hoeren", de: "Hören", ar: "الاستماع", points: 17, detail: "5 من 30 صح" },
];

// Three real B1 reading items for the practice block, answers stripped: the key
// is fetched after each answer, through the same route every page uses.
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

const PARTS_ALL: { icon: IconName; de: string; ar: string; note: string }[] = [
  { icon: "book", de: "Lesen", ar: "القراءة", note: "٦٥ دقيقة" },
  { icon: "headphones", de: "Hören", ar: "الاستماع", note: "٤٠ دقيقة" },
  { icon: "pen", de: "Schreiben", ar: "الكتابة", note: "٦٠ دقيقة" },
  { icon: "mic", de: "Sprechen", ar: "المحادثة", note: "١٥ دقيقة" },
];

export default function HomePage() {
  const gap = Math.max(0, TARGET - SCORE);

  return (
    <main dir="rtl" className="home-design bg-white text-[var(--ink)]">
      {/* 1 — the first screen introduces the product. No score, no report,
          no dashboard: the visitor has answered nothing yet. */}
      <section className="hd-hero pb-14 sm:pb-16">
        <SiteHeader dark />
        <div className="hd-wrap pt-14 sm:pt-20">
          <p className="hd-wordmark text-[11px] font-normal text-white/70">PRÜFFIT</p>
          <h1 className="hd-h1 mt-5 max-w-2xl">اتدرّب على امتحان جوته <span dir="ltr">B1</span> بنفس شكل الامتحان.</h1>
          <p className="hd-lead mt-4 max-w-xl">
            قراءة واستماع وكتابة ومحادثة، تصحيح بالعربي، ودرجة من <span dir="ltr">100</span> تقولك انت فين.
          </p>
          <Link href="/lesen" className="hd-btn mt-8">
            ابدأ التدريب
          </Link>
        </div>
      </section>

      {/* 1b — proof, quiet: real counts from the content, no invented logos */}
      <section className="border-b border-[var(--line)] bg-[var(--surface-2)] py-5">
        <div className="hd-wrap">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[0.8125rem] font-normal text-[var(--muted)]">
            <li>
              <span className="font-bold text-[var(--ink)]" dir="ltr">{READING_COUNT}</span> سؤال قراءة
            </li>
            <li>
              <span className="font-bold text-[var(--ink)]" dir="ltr">{HOEREN_COUNT}</span> سؤال استماع
            </li>
            <li>
              <span className="font-bold text-[var(--ink)]" dir="ltr">4</span> أجزاء بنفس ترتيب جوته
            </li>
            <li className="text-[var(--muted)]">منصة تدريب مستقلة، مش تابعة لمعهد جوته.</li>
          </ul>
        </div>
      </section>

      {/* 2 — what is inside: the four parts, one row */}
      <section className="bg-white py-14 sm:py-16">
        <div className="hd-wrap">
          <h2 className="hd-h2">الامتحان أربع أجزاء، وحد نجاح واحد</h2>
          <p className="hd-body mt-2 max-w-xl">
            ترتيب جوته الرسمي: كل جزء لوحده من <span dir="ltr">100</span>، والنجاح <span dir="ltr">60</span> في كل جزء.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {PARTS_ALL.map((part) => (
              <li key={part.de} className="hd-card p-4">
                <Icon name={part.icon} className="h-6 w-6 text-[var(--accent)]" strokeWidth={1.4} />
                <p className="mt-3 text-sm font-bold">
                  <span dir="ltr">{part.de}</span> — {part.ar}
                </p>
                <p className="mt-1 text-xs font-normal text-[var(--muted)]">{part.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3 — the full exam and its report, explained rather than shown as a score */}
      <section className="bg-[var(--surface-2)] py-14 sm:py-20">
        <div className="hd-wrap grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16">
          <div className="hd-dial-panel p-6">
            <Gauge score={SCORE} target={TARGET} parts={PARTS} />
          </div>
          <div>
            <h2 className="hd-h2">امتحان كامل، وتقرير بيقولك انت فين</h2>
            <p className="hd-body mt-3 max-w-md">
              بعد الامتحان بتطلع درجة PrüfFit من <span dir="ltr">100</span> وخط النجاح <span dir="ltr">60</span>،
              وكل جزء لوحده، والفجوة بينك وبين الخط بالظبط. الصورة اللي جنبك من امتحان حقيقي جوه المنصة.
            </p>
            <Link href="/pruefung" className="hd-btn mt-6">
              ابدأ امتحان كامل
            </Link>
            <p className="mt-3 text-xs font-normal text-[var(--muted)]">
              من غير تسجيل. التصحيح على السيرفر، ودرجتك بتتحفظ على جهازك.
            </p>
          </div>
        </div>
      </section>

      {/* 2 — the certificate */}
      <section className="bg-[var(--surface)] py-16 sm:py-20">
        <div className="hd-wrap grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-normal tracking-[0.18em] text-[var(--gold-ink)]">ZERTIFIKAT</p>
            <h2 className="hd-h2 mt-3">شهادة PrüfFit</h2>
            <p className="hd-body mt-3 max-w-md">
              لما توصل ٦٠ في الأجزاء الأربعة، الشهادة بتتفتح باسمك وتاريخك ودرجتك في كل جزء. تقدير جاهزية من
              منصة تدريب مستقلة، ومكتوب عليها كده بالنص — مش شهادة من معهد جوته.
            </p>
            <Link
              href="/zertifikat"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--accent)]"
            >
              شوف الشهادة
              <Icon name="check" className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
          <CertificateCard />
        </div>
      </section>

      {/* 3 — practice now */}
      <section className="bg-[var(--surface-2)] py-16 sm:py-20">
        <div className="hd-wrap grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <p className="text-xs font-normal tracking-[0.18em] text-[var(--muted)]">JETZT ÜBEN</p>
            <h2 className="hd-h2 mt-3">سؤال من الامتحان، دلوقتي</h2>
            <p className="hd-body mt-3 max-w-sm">
              تلات أسئلة حقيقية من بنك القراءة، بيتصححوا على الصفحه بالشرح — من غير تسجيل ومن غير ما تسيب الصفحه.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                { icon: "check" as IconName, text: "تصحيح فوري بالعربي بعد كل سؤال" },
                { icon: "target" as IconName, text: "نتيجة سريعة وأضعف جزء عندك" },
                { icon: "lock" as IconName, text: "مفتاح الإجابة على السيرفر، مش في المتصفح" },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-2 text-sm font-normal text-[var(--muted)]">
                  <Icon name={item.icon} className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.8} />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
          <HomeQuestion items={SAMPLE_ITEMS} />
        </div>
      </section>

      {/* 5 — pricing */}
      <section id="pricing" className="bg-[var(--surface-2)] py-16 sm:py-20">
        <div className="hd-wrap">
          <h2 className="hd-h2">الباقات</h2>
          <p className="hd-body mt-2 max-w-lg">
            الاشتراك بكود تفعيل: بتشتري الكود وتفعّله من صفحة «فعّل الكود». {MANUAL_PAYMENT.explanation}
          </p>

          <div className="mt-8 grid items-start gap-5 sm:grid-cols-[0.78fr_1.22fr]">
            <div className="hd-plan-quiet p-5">
              <div className="flex items-center gap-2">
                <Icon name="wallet" className="h-4 w-4 text-[var(--muted)]" />
                <h3 className="text-sm font-normal text-[var(--muted)]">مجاني</h3>
              </div>
              <p className="mt-2 text-lg font-bold text-[var(--muted)]">من غير اشتراك</p>
              <ul className="mt-3 space-y-1.5 text-[0.8125rem] font-normal leading-relaxed text-[var(--muted)]">
                <li>٣ تصحيحات كتابة كل يوم</li>
                <li>القاموس ٢٠ بحث و٢ موضوع بطاقات ونصين استماع كل يوم</li>
                <li>القراءة والجرامر وبناء الجملة من غير حد</li>
              </ul>
              <Link
                href="/lesen"
                className="mt-5 block rounded-[0.625rem] border border-[var(--line)] py-2 text-center text-[0.8125rem] font-normal text-[var(--muted)] transition hover:border-[var(--ink)] hover:text-[var(--ink)]"
              >
                ابدأ مجانًا
              </Link>
            </div>

            {[SUBSCRIPTION_PLAN].map((plan) => (
              <div key={plan.id} className="hd-plan-strong p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Icon name="seal" className="h-5 w-5 text-[var(--gold)]" />
                    <h3 className="text-base font-bold text-white">{plan.nameAr}</h3>
                  </div>
                  <span className="rounded-md border border-[var(--gold)]/40 px-2.5 py-1 text-[11px] font-normal text-[var(--gold-soft)]">
                    الباقة الكاملة
                  </span>
                </div>

                <p className="mt-4 text-[2rem] font-bold leading-none text-white">
                  <span dir="ltr">{plan.priceEGP}</span> جنيه
                  <span className="text-sm font-normal text-white/45"> / {plan.nameAr}</span>
                </p>

                <div className="mt-3">
                  <FoundingOffer plan={plan} />
                </div>

                <ul className="mt-4 space-y-2 text-sm font-normal text-white/70">
                  {SUBSCRIPTION_FEATURES.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Icon name="check" className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--gold)]" strokeWidth={2} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link href="/einloesen" className="hd-btn mt-6 w-full">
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
