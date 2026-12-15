import type { Metadata } from "next";
import Link from "next/link";

import AuthStatus from "@/app/components/AuthStatus";
import FoundingOffer from "@/app/components/FoundingOffer";
import SiteHeader from "@/app/components/SiteHeader";
import HomeQuestion from "@/app/components/HomeQuestion";
import Gauge from "@/app/components/home/Gauge";
import CertificateCard from "@/app/components/home/CertificateCard";
import Icon, { type IconName } from "@/app/components/home/Icons";
import { MANUAL_PAYMENT, SUBSCRIPTION_FEATURES, SUBSCRIPTION_PLAN } from "@/lib/plans";
import { READING_TESTS } from "@/lib/lesen-data";

export const metadata: Metadata = {
  title: "PrüfFit — جاهز للامتحان | تدريب جوته B1 بالعربي",
  description:
    "درجة PrüfFit من ١٠٠ تقولك انت جاهز لامتحان جوته B1 ولا لأ، وخط النجاح ٦٠. امتحان كامل بالوقت، تقرير بنقاط كل جزء، وشهادة PrüfFit لما تعدّي الأربعة.",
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

const FEATURES: { icon: IconName; de: string; ar: string; note: string }[] = [
  { icon: "book", de: "Lesen", ar: "القراءة", note: "٦٥ دقيقة" },
  { icon: "headphones", de: "Hören", ar: "الاستماع", note: "٤٠ دقيقة" },
  { icon: "pen", de: "Schreiben", ar: "الكتابة", note: "٦٠ دقيقة" },
  { icon: "mic", de: "Sprechen", ar: "المحادثة", note: "١٥ دقيقة" },
  { icon: "target", de: "PrüfFit", ar: "درجة من ١٠٠", note: "الخط ٦٠" },
  { icon: "seal", de: "Zertifikat", ar: "شهادة PrüfFit", note: "٦٠ في الأربعة" },
];

export default function HomePage() {
  const gap = Math.max(0, TARGET - SCORE);

  return (
    <main dir="rtl" className="home-design bg-white text-[var(--ink)]">
      {/* 1 — the score, on a dark ground */}
      <section className="hd-hero pb-16 sm:pb-20">
        <SiteHeader dark />
        <div className="hd-wrap pt-12 sm:pt-16">
          <p className="hd-wordmark text-[11px] font-normal text-white/50">PRÜFFIT</p>
          <h1 className="hd-h1 mt-4">PrüfFit</h1>
          <p className="hd-lead mt-3 max-w-md">جاهز للامتحان.</p>

          <div className="mt-10 grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16">
            <Gauge score={SCORE} target={TARGET} parts={PARTS} />
            <div>
              <p className="text-lg font-bold text-white sm:text-xl">
                فاضل <span dir="ltr">{gap}</span> درجة للخط.
              </p>
              <p className="hd-small mt-2 max-w-sm !text-white/55">
                الرقم ده من تقرير امتحان كامل جوه المنصه: القراءة <span dir="ltr">30</span>، الاستماع{" "}
                <span dir="ltr">17</span>. الكتابة والمحادثة بيتصححوا في الامتحان الكامل.
              </p>
              <Link href="/pruefung" className="hd-btn mt-6 w-full sm:w-auto">
                ابدأ امتحان كامل
              </Link>
              <p className="mt-3 text-xs font-normal text-white/40">
                من غير تسجيل. التصحيح على السيرفر، ودرجتك بتتحفظ على جهازك.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — the certificate */}
      <section className="bg-[var(--surface)] py-16 sm:py-20">
        <div className="hd-wrap grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-normal tracking-[0.18em] text-[var(--gold)]">ZERTIFIKAT</p>
            <h2 className="hd-h2 mt-3">شهادة PrüfFit</h2>
            <p className="hd-body mt-3 max-w-md">
              لما توصل ٦٠ في الأجزاء الأربعة، الشهادة بتتفتح باسمك وتاريخك ودرجتك في كل جزء. تقدير جاهزية من
              منصة تدريب مستقلة، ومكتوب عليها كده بالنص — مش شهادة من معهد جوته.
            </p>
            <Link href="/zertifikat" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)]">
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
                <li key={item.text} className="flex items-start gap-2.5 text-sm font-normal text-[var(--muted)]">
                  <Icon name={item.icon} className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.8} />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
          <HomeQuestion items={SAMPLE_ITEMS} />
        </div>
      </section>

      {/* 4 — what the four parts are */}
      <section className="bg-[var(--surface)] py-16 sm:py-20">
        <div className="hd-wrap">
          <h2 className="hd-h2">أربع أجزاء، وحد نجاح واحد</h2>
          <p className="hd-body mt-2 max-w-lg">
            ترتيب جوته الرسمي للامتحان: كل جزء لوحده من ١٠٠، والنجاح ٦٠ في كل جزء.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {FEATURES.map((item) => (
              <div key={item.de} className="hd-card p-4">
                <Icon name={item.icon} className="h-6 w-6 text-[var(--accent)]" />
                <p className="mt-3 text-sm font-bold text-[var(--ink)]">
                  <span dir="ltr">{item.de}</span> — {item.ar}
                </p>
                <p className="mt-1 text-xs font-normal text-[var(--muted)]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 — pricing */}
      <section id="pricing" className="bg-[var(--surface-2)] py-16 sm:py-20">
        <div className="hd-wrap">
          <h2 className="hd-h2">الباقات</h2>
          <p className="hd-body mt-2 max-w-lg">
            الاشتراك بكود تفعيل: بتشتري الكود وتفعّله من صفحة «فعّل الكود». {MANUAL_PAYMENT.explanation}
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="hd-card flex flex-col p-6">
              <div className="flex items-center gap-2">
                <Icon name="wallet" className="h-5 w-5 text-[var(--muted)]" />
                <h3 className="text-base font-bold">مجاني</h3>
              </div>
              <p className="mt-3 text-2xl font-bold">من غير اشتراك</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm font-normal text-[var(--muted)]">
                <li>٣ تصحيحات كتابة كل يوم</li>
                <li>القاموس ٢٠ بحث و٢ موضوع بطاقات ونصين استماع كل يوم</li>
                <li>القراءة والجرامر وبناء الجملة من غير حد</li>
              </ul>
              <Link
                href="/lesen"
                className="mt-6 rounded-[0.625rem] border border-[var(--line)] py-2.5 text-center text-sm font-bold text-[var(--ink)] transition hover:border-[var(--ink)]"
              >
                ابدأ مجانًا
              </Link>
            </div>

            {[SUBSCRIPTION_PLAN].map((plan) => (
              <div key={plan.id} className="hd-card flex flex-col p-6 ring-1 ring-[var(--accent)]/25">
                <div className="flex items-center gap-2">
                  <Icon name="seal" className="h-5 w-5 text-[var(--gold)]" />
                  <h3 className="text-base font-bold">{plan.nameAr}</h3>
                </div>
                <p className="mt-3 text-2xl font-bold">
                  <span dir="ltr">{plan.priceEGP}</span> جنيه
                  <span className="text-sm font-normal text-[var(--muted)]"> / {plan.nameAr}</span>
                </p>
                <div className="mt-3">
                  <FoundingOffer plan={plan} />
                </div>
                <ul className="mt-4 flex-1 space-y-2 text-sm font-normal text-[var(--muted)]">
                  {SUBSCRIPTION_FEATURES.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Icon name="check" className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" strokeWidth={2} />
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

      {/* 6 — footer */}
      <footer className="bg-[var(--ink)] py-12 text-white/60">
        <div className="hd-wrap flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="hd-wordmark text-[11px] text-white/40">PRÜFFIT</p>
            <p className="mt-2 text-sm font-normal">جاهز للامتحان.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-normal">
            <Link href="/terms" className="hover:text-white">شروط الاستخدام</Link>
            <Link href="/privacy" className="hover:text-white">الخصوصية</Link>
            <span className="text-white/35">منصة تدريب مستقلة، مش تابعة لمعهد جوته.</span>
          </div>
          <div className="sm:hidden"><AuthStatus /></div>
        </div>
      </footer>
    </main>
  );
}
