import type { Metadata } from "next";
import Link from "next/link";

import FoundingOffer from "@/app/components/FoundingOffer";
import SiteHeader from "@/app/components/SiteHeader";
import { FreePlanCard } from "@/app/components/PlanState";
import HomeGrammar from "@/app/components/HomeGrammar";
import EncouragementBand from "@/app/components/home/EncouragementBand";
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
import { BANK_GRAMMATIK } from "@/lib/bank-grammatik";
import { BANK2_GRAMMATIK } from "@/lib/bank2-grammatik";
import { BANK3_GRAMMATIK } from "@/lib/bank3-grammatik";
import { BANK2_LESEN } from "@/lib/bank2-lesen";
import { BANK2_HOEREN } from "@/lib/bank2-hoeren";
import { BANK2_SCHREIBEN } from "@/lib/bank2-schreiben";
import { BANK3_LESEN } from "@/lib/bank3-lesen";
import { BANK3_HOEREN } from "@/lib/bank3-hoeren";
import { BANK3_SCHREIBEN } from "@/lib/bank3-schreiben";
import { BANK4_LESEN } from "@/lib/bank4-lesen";
import { BANK6_LESEN } from "@/lib/bank6-lesen";
import { BANK4_HOEREN } from "@/lib/bank4-hoeren";
import { BANK5_HOEREN } from "@/lib/bank5-hoeren";
import { BANK6_HOEREN } from "@/lib/bank6-hoeren";
import { BANK4_SCHREIBEN } from "@/lib/bank4-schreiben";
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

// The practice block asks grammar only, drawn from the real grammar banks with
// the full sentence and the Arabic reason, so no question ever appears without
// its own context.
const GRAMMAR_SAMPLE = [...BANK_GRAMMATIK, ...BANK2_GRAMMATIK, ...BANK3_GRAMMATIK]
  .filter((item) => item.level === "B1" || item.level === "B2")
  .map((item) => ({
    id: item.id,
    level: item.level,
    frage: item.frage,
    options: item.options,
    correctIndex: item.correctIndex,
    erklaerung_ar: item.erklaerung_ar,
  }));

// Counts come from the exercise bank itself, so the band can never claim more
// than the platform actually holds. Nothing here is typed in by hand.
const READING_ALL = [...READING_TESTS, ...READING_EXTRA, ...READING_EXTRA_3, ...BANK_LESEN, ...BANK2_LESEN, ...BANK3_LESEN, ...BANK4_LESEN, ...BANK6_LESEN];
const HOEREN_ALL = [...PRACTICE_TEXTS, ...BANK_HOEREN, ...BANK2_HOEREN, ...BANK3_HOEREN, ...BANK4_HOEREN, ...BANK5_HOEREN, ...BANK6_HOEREN];
const SCHREIBEN_ALL = [...SCHREIBEN_TASKS, ...SCHREIBEN_EXTRA, ...SCHREIBEN_TASKS_2, ...BANK_SCHREIBEN, ...BANK2_SCHREIBEN, ...BANK3_SCHREIBEN, ...BANK4_SCHREIBEN];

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

const WEGE = [
  {
    href: "/kurs",
    kicker: "من الصفر",
    titel: "مبتدئ — ابدأ من A1",
    text: "دروس مرتّبة، حوار بصوتين، وتمرين بعد كل درس. المستوى اللي بعده بيفتح بامتحانه.",
  },
  {
    href: "/pruefung",
    kicker: "عندي امتحان",
    titel: "امتحان كامل بشكل جوته",
    text: "أربع أجزاء، تصحيح بالعربي، ودرجة من 100 تقولك انت فين قبل ما تدخل.",
  },
];

const FORTSCHRITT = [
  { href: "/fortschritt", titel: "تقدمي", text: "درجاتك في كل جزء وآخر محاولاتك." },
  { href: "/mein-plan", titel: "خطتي", text: "الخطة اللي ماشية عليها ومواعيدها." },
  { href: "/einstufung", titel: "امتحان تحديد المستوى", text: "20 سؤال يقولوك تبدأ من فين." },
];

const WERKZEUGE = [
  { href: "/woerterbuch", titel: "القاموس", text: "كلمة ألماني بمعناها وأمثلتها." },
  { href: "/karten", titel: "الكروت", text: "مراجعة سريعة للكلمات." },
  { href: "/grammatik", titel: "خريطة الجرامر", text: "القواعد كلها في خريطة واحدة." },
  { href: "/satzbau", titel: "خريطة الجملة", text: "اسحب أجزاء الجملة وشوف الترتيب." },
];

function SectionKopf({ kicker, titel, text }: { kicker: string; titel: string; text?: string }) {
  return (
    <div>
      <p className="text-xs font-normal tracking-[0.18em] text-[var(--muted)]">{kicker}</p>
      <h2 className="hd-h2 mt-3">{titel}</h2>
      {text ? <p className="hd-body mt-3 max-w-xl">{text}</p> : null}
    </div>
  );
}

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

        </div>
      </section>

      {/* المدخل الأساسي: اختيارين */}
      <section className="bg-[var(--surface)] pb-12 sm:pb-14">
        <div className="hd-wrap grid gap-3 sm:grid-cols-2">
          {WEGE.map((weg) => (
            <Link
              key={weg.href}
              href={weg.href}
              className="hd-card flex flex-col p-5 transition hover:border-[var(--ink)]"
            >
              <span className="text-xs font-normal tracking-[0.16em] text-[var(--muted)]">{weg.kicker}</span>
              <span className="mt-3 block text-lg font-bold text-[var(--ink)]">{weg.titel}</span>
              <span className="mt-2 block text-sm font-normal leading-6 text-[var(--muted)]">{weg.text}</span>
            </Link>
          ))}
        </div>
      </section>

      <EncouragementBand />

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
          <p className="mt-4 text-xs font-normal text-[var(--muted)]">
            الأرقام محسوبة من بنك المنصة نفسه. منصة تدريب مستقلة، مش تابعة لمعهد جوته.
          </p>
        </div>
      </section>

      {/* تقدمك */}
      <section className="bg-white py-14 sm:py-16">
        <div className="hd-wrap">
          <SectionKopf kicker="تقدمك" titel="انت فين دلوقتي" text="درجاتك ومحاولاتك وخطتك في مكان واحد." />
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {FORTSCHRITT.map((punkt) => (
              <li key={punkt.href}>
                <Link href={punkt.href} className="hd-card flex h-full flex-col p-5 transition hover:border-[var(--ink)]">
                  <span className="text-base font-bold text-[var(--ink)]">{punkt.titel}</span>
                  <span className="mt-2 block text-sm font-normal leading-6 text-[var(--muted)]">{punkt.text}</span>
                </Link>
              </li>
            ))}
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

      {/* أدوات */}
      <section className="bg-[var(--surface-2)] py-14 sm:py-16">
        <div className="hd-wrap">
          <SectionKopf kicker="أدوات" titel="أدوات بتذاكر بيها في أي وقت" text="كل أداة بتفتح على طول، من غير تسجيل." />
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {WERKZEUGE.map((werkzeug) => (
              <li key={werkzeug.href}>
                <Link href={werkzeug.href} className="hd-card flex h-full flex-col p-4 transition hover:border-[var(--ink)]">
                  <span className="text-sm font-bold text-[var(--ink)]">{werkzeug.titel}</span>
                  <span className="mt-2 block text-xs font-normal leading-6 text-[var(--muted)]">{werkzeug.text}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
            <div>
              <p className="text-xs font-normal tracking-[0.18em] text-[var(--muted)]">JETZT ÜBEN</p>
              <h2 className="hd-h2 mt-3">سؤال من الامتحان، دلوقتي</h2>
              <p className="hd-body mt-3 max-w-sm">
                سؤال جرامر حقيقي من بنك المنصة، بجملته الكاملة واختياراته، وبيتصحح على الصفحه بشرح عربي — من غير تسجيل ومن غير ما تسيب الصفحه.
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  { icon: "check" as IconName, text: "تصحيح فوري وسبب مختصر بالعربي بعد كل إجابة" },
                  { icon: "target" as IconName, text: "المستوى والجزء مكتوبين على كل سؤال" },
                  { icon: "lock" as IconName, text: "سؤال جديد كل مرة، ومفيش سؤال من غير جمله" },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-2 text-sm font-normal text-[var(--muted)]">
                    <Icon name={item.icon} className="mt-2 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.8} />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
            <HomeGrammar items={GRAMMAR_SAMPLE} />
          </div>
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

            <FreePlanCard />
          </div>
        </div>
      </section>

    </main>
  );
}
