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
import { PRACTICE_TEXTS } from "@/lib/hoeren-data";
import { SCHREIBEN_TASKS } from "@/lib/schreiben-data";
import { ALL_WORTBILDER } from "@/lib/wortbilder-data";
import { READING_EXTRA } from "@/lib/lesen-extra";
import { READING_EXTRA_3 } from "@/lib/lesen-extra-3";
import { BANK_LESEN } from "@/lib/bank-lesen";
import { BANK2_LESEN } from "@/lib/bank2-lesen";
import { BANK2_HOEREN } from "@/lib/bank2-hoeren";
import { BANK2_SCHREIBEN } from "@/lib/bank2-schreiben";
import { BANK_HOEREN } from "@/lib/bank-hoeren";
import { SCHREIBEN_EXTRA } from "@/lib/schreiben-extra";
import { SCHREIBEN_TASKS_2 } from "@/lib/schreiben-2";
import { BANK_SCHREIBEN } from "@/lib/bank-schreiben";

export const metadata: Metadata = {
  title: "PrüfFit — جاهز للامتحان | تدريب جوته B1 بالعربي",
  description:
    "درجة PrüfFit من 100 تقولك انت جاهز لامتحان جوته B1 ولا لأ، وخط النجاح 60. امتحان كامل بالوقت، تقرير بنقاط كل جزء، وشهادة PrüfFit لما تعدّي الأربعة.",
};

// The numbers below are the report of a real full exam taken inside the site
// (model 1, B1): reading 9/30, listening 5/30, writing and speaking not graded.
const SCORE = 24;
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

// Counts come from the exercise bank itself, so the band can never claim more
// than the platform actually holds. Nothing here is typed in by hand.
const READING_ALL = [...READING_TESTS, ...READING_EXTRA, ...READING_EXTRA_3, ...BANK_LESEN, ...BANK2_LESEN];
const HOEREN_ALL = [...PRACTICE_TEXTS, ...BANK_HOEREN, ...BANK2_HOEREN];
const SCHREIBEN_ALL = [...SCHREIBEN_TASKS, ...SCHREIBEN_EXTRA, ...SCHREIBEN_TASKS_2, ...BANK_SCHREIBEN, ...BANK2_SCHREIBEN];

const STATS = [
  { n: READING_ALL.reduce((sum, test) => sum + test.questions.length, 0), label: "سؤال قراءة" },
  { n: HOEREN_ALL.reduce((sum, text) => sum + text.items.length, 0), label: "سؤال استماع" },
  { n: SCHREIBEN_ALL.length, label: "موضوع كتابة" },
  { n: ALL_WORTBILDER.length, label: "كلمة بصورتها" },
];

const PARTS_ALL: { icon: IconName; de: string; ar: string; note: string }[] = [
  { icon: "book", de: "Lesen", ar: "القراءة", note: "65 دقيقة" },
  { icon: "headphones", de: "Hören", ar: "الاستماع", note: "40 دقيقة" },
  { icon: "pen", de: "Schreiben", ar: "الكتابة", note: "60 دقيقة" },
  { icon: "mic", de: "Sprechen", ar: "المحادثة", note: "15 دقيقة" },
];

export default function HomePage() {
  const gap = Math.max(0, TARGET - SCORE);

  return (
    <main dir="rtl" className="home-design bg-white text-[var(--ink)]">
      {/* 1 — the first screen introduces the product. No score, no report,
          no dashboard: the visitor has answered nothing yet. */}
      <section className="hd-hero pb-14 sm:pb-16">
        <SiteHeader />
        <div className="hd-wrap pt-14 sm:pt-20">
          <p className="hd-wordmark text-xs font-normal text-[var(--muted)]">PRÜFFIT</p>
          <h1 className="hd-h1 mt-6 max-w-2xl">
            اتدرّب على امتحان جوته <span dir="ltr">B1</span>
            <span className="hd-h1-light">بنفس شكل الورقة، وقبل ما تدخل.</span>
          </h1>
          <p className="hd-lead mt-4 max-w-xl">
            قراءة واستماع وكتابة ومحادثة، تصحيح بالعربي، ودرجة من <span dir="ltr">100</span> تقولك انت فين.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/lesen" className="hd-btn">
              ابدأ مجانًا
            </Link>
            <Link
              href="/mein-plan"
              className="inline-flex min-h-12 items-center rounded-full border-2 border-[var(--ink)] px-6 text-sm font-bold text-[var(--ink)] transition hover:bg-[var(--ink)] hover:text-white"
            >
              خطتي
            </Link>
          </div>
        </div>
      </section>

      {/* the numbers band: every figure counted from the bank at build time */}
      <section className="hd-numbers">
        <div className="hd-wrap">
          <ul className="hd-numbers-row">
            {STATS.map((stat) => (
              <li key={stat.label}>
                <span className="hd-numbers-n" dir="ltr">{stat.n}</span>
                <span className="hd-numbers-l">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hd-slogan">
        <p>محدش بيسمعك تعالى احنا هنسمعك ونعلمك</p>
      </section>

      {/* 1b — proof, quiet: real counts from the content, no invented logos */}
      <section className="border-b border-[var(--line)] bg-[var(--surface-2)] py-8">
        <div className="hd-wrap">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-normal text-[var(--muted)]">
            <li>
              <span className="font-bold text-[var(--ink)]" dir="ltr">30</span> سؤال قراءة في الموديول
            </li>
            <li>
              <span className="font-bold text-[var(--ink)]" dir="ltr">30</span> سؤال استماع
            </li>
            <li>
              <span className="font-bold text-[var(--ink)]" dir="ltr">65</span> دقيقة قراءة و
              <span className="font-bold text-[var(--ink)]" dir="ltr">40</span> استماع
            </li>
            <li className="text-[var(--muted)]">منصة تدريب مستقلة، مش تابعة لمعهد جوته.</li>
          </ul>
        </div>
      </section>

      {/* 2 — what is inside: the four parts, one row */}
      <section className="bg-white py-14 sm:py-16">
        <div className="hd-wrap">
          <h2 className="hd-h2">الامتحان أربع أجزاء، وكل جزء لوحده</h2>
          <p className="hd-body mt-4 max-w-xl">
            ترتيب جوته الرسمي: كل جزء بيتقيّم لوحده من <span dir="ltr">100</span>، ولازم{" "}
            <span dir="ltr">60</span> في كل جزء. مفيش تعويض جزء بجزء، ومفيش درجة إجمالية بتنجّي حد.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {PARTS_ALL.map((part) => (
              <li key={part.de} className="hd-card p-4">
                <Icon name={part.icon} className="h-6 w-6 text-[var(--accent)]" strokeWidth={1.4} />
                <p className="mt-4 text-sm font-bold">
                  <span dir="ltr">{part.de}</span> — {part.ar}
                </p>
                <p className="mt-2 text-xs font-normal text-[var(--muted)]">{part.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3 — the full exam and its report, explained rather than shown as a score */}
      <section className="bg-[var(--surface-2)] py-14 sm:py-16">
        <div className="hd-wrap grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16">
          <div className="hd-dial-panel p-6">
            <Gauge score={SCORE} target={TARGET} parts={PARTS} />
          </div>
          <div>
            <h2 className="hd-h2">امتحان كامل، وتقرير بيقولك انت فين</h2>
            <p className="hd-body mt-4 max-w-md">
              بعد الامتحان بتطلع درجة PrüfFit من <span dir="ltr">100</span> وخط النجاح <span dir="ltr">60</span>،
              وكل جزء لوحده، والفجوة بينك وبين الخط بالظبط. الصورة اللي جنبك من امتحان حقيقي جوه المنصة.
            </p>
            <Link href="/pruefung" className="hd-btn mt-6">
              ابدأ امتحان كامل
            </Link>
            <p className="mt-4 text-xs font-normal text-[var(--muted)]">
              من غير تسجيل. التصحيح على السيرفر، ودرجتك بتتحفظ على جهازك.
            </p>
          </div>
        </div>
      </section>

      {/* 2 — the certificate */}
      <section className="bg-[var(--surface)] py-14 sm:py-16">
        <div className="hd-wrap grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-normal tracking-[0.18em] text-[var(--gold-ink)]">ZERTIFIKAT</p>
            <h2 className="hd-h2 mt-4">شهادة PrüfFit</h2>
            <p className="hd-body mt-4 max-w-md">
              لما توصل 60 في الأجزاء الأربعة، الشهادة بتتفتح باسمك وتاريخك ودرجتك في كل جزء. تقدير جاهزية من
              منصة تدريب مستقلة، ومكتوب عليها كده بالنص — مش شهادة من معهد جوته.
            </p>
            <Link
              href="/zertifikat"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--accent)]"
            >
              شوف الشهادة
              <Icon name="check" className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
          <CertificateCard />
        </div>
      </section>

      {/* 3 — practice now */}
      <section className="bg-[var(--surface-2)] py-14 sm:py-16">
        <div className="hd-wrap grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <p className="text-xs font-normal tracking-[0.18em] text-[var(--muted)]">JETZT ÜBEN</p>
            <h2 className="hd-h2 mt-4">سؤال من الامتحان، دلوقتي</h2>
            <p className="hd-body mt-4 max-w-sm">
              تلات أسئلة حقيقية من بنك القراءة، بيتصححوا على الصفحه بالشرح — من غير تسجيل ومن غير ما تسيب الصفحه.
            </p>
            <ul className="mt-6 space-y-4">
              {[
                { icon: "check" as IconName, text: "تصحيح فوري بالعربي بعد كل سؤال" },
                { icon: "target" as IconName, text: "نتيجة سريعة وأضعف جزء عندك" },
                { icon: "lock" as IconName, text: "مفتاح الإجابة على السيرفر، مش في المتصفح" },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-2 text-sm font-normal text-[var(--muted)]">
                  <Icon name={item.icon} className="mt-2 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.8} />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
          <HomeQuestion items={SAMPLE_ITEMS} />
        </div>
      </section>

      {/* 5 — pricing: one hero card, the free one a full card beside it */}
      <section id="pricing" className="bg-[var(--surface-2)] py-14 sm:py-16">
        <div className="hd-wrap">
          <h2 className="hd-h2">الباقات</h2>
          <p className="hd-body mt-4 max-w-lg">
            الاشتراك بكود تفعيل: بتشتري الكود وتفعّله من صفحة «فعّل الكود». {MANUAL_PAYMENT.explanation}
          </p>

          <p className="mt-6 text-sm font-normal text-[var(--muted)]">
            كل الأسعار لمدة <bdi dir="ltr">3</bdi> شهور.
          </p>

          <div className="mt-6 grid items-start gap-6 sm:grid-cols-[1.18fr_0.82fr]">
            {[SUBSCRIPTION_PLAN].map((plan) => (
              <div key={plan.id} className="hd-plan-strong relative flex h-full flex-col p-6 text-[var(--ink)] sm:p-8">
                <span className="hd-badge">الباقة الكاملة</span>
                <h3 className="text-base font-bold text-[var(--ink)]">باقة PrüfFit</h3>
                <FoundingOffer plan={plan} />
                <ul className="mt-6 flex-1 space-y-2 text-sm font-normal text-[var(--muted)]">
                  {SUBSCRIPTION_FEATURES.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Icon name="check" className="mt-2 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" strokeWidth={2} />
                      <span>
                        {feature.split(/(\(B1 و B2\))/g).map((chunk, i) =>
                          chunk === "(B1 و B2)" ? (
                            <bdi key={i} dir="ltr">
                              {chunk}
                            </bdi>
                          ) : (
                            <span key={i}>{chunk}</span>
                          ),
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href="/einloesen" className="hd-btn mt-6 w-full">
                  فعّل اشتراكك
                </Link>
              </div>
            ))}

            <div className="hd-card flex h-full flex-col p-6 sm:p-8">
              <h3 className="text-base font-bold">التدريب المجاني</h3>
              <p className="mt-2 text-sm font-normal text-[var(--muted)]">من غير اشتراك ومن غير كارت.</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm font-normal leading-relaxed text-[var(--muted)]">
                <li>
                  <bdi dir="ltr">3</bdi> تصحيحات كتابة كل يوم
                </li>
                <li>
                  القاموس <bdi dir="ltr">20</bdi> بحث و<bdi dir="ltr">2</bdi> موضوع بطاقات ونصين استماع كل يوم
                </li>
                <li>القراءة والجرامر وبناء الجملة من غير حد</li>
              </ul>
              <Link
                href="/lesen"
                className="mt-6 flex min-h-[3.625rem] items-center justify-center rounded-[0.625rem] border border-[var(--line)] text-center text-sm font-bold text-[var(--ink)] transition hover:border-[var(--ink)]"
              >
                ابدأ مجانًا
              </Link>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
