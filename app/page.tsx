import type { Metadata } from "next";
import Link from "next/link";

import HomeProbe from "@/app/components/home/HomeProbe";
import HomeStufe, { type StufeFrage } from "@/app/components/home/HomeStufe";
import MenuIcon from "@/app/components/home/MenuIcon";
import type { MenuIconName } from "@/lib/nav";
import ContinueCard from "@/app/components/ContinueCard";
import { KURS_CHAPTERS } from "@/lib/kurs-chapters";
import { worteVon } from "@/lib/kurs-woerter";

export const metadata: Metadata = {
  title: "بروفيت PrüFit (بروفت) — منصة تعلم الألماني وامتحان جوته A1–C1",
  description:
    "بروفيت PrüFit (PrufFit · بروفت) منصة عربية لتعلم الألماني من A1 إلى C1: دروس مرتبة، كلمات بصوتها، تمارين وامتحانات مستوى، وتدريب على امتحان جوته Goethe بشرح عربي.",
  alternates: { canonical: "/" },
  keywords: [
    "بروفيت",
    "بروفت",
    "PrüFit",
    "PrufFit",
    "منصة تعلم الألماني",
    "تعلم الألمانية",
    "Deutsch lernen",
    "A1",
    "A2",
    "B1",
    "B2",
    "C1",
    "امتحان جوته",
    "Goethe-Zertifikat",
    "كورس ألماني",
  ],
};

// The two things a search engine should read off the front page: what the site
// teaches and how long it takes, then the questions a beginner actually asks.
// PrüFit is its own platform, not an arm of the Goethe-Institut, and the markup
// says so.
const STRUKTURDATEN = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Course",
      name: "PrüFit — منصة تعلم الألمانية من A1 إلى C1 مع تدريب على امتحان جوته",
      alternateName: ["بروفيت", "بروفت", "PrufFit"],
      description:
        "مسار دروس للألمانية من A1 إلى C1 بشرح عربي: كلمات بصوتها، حوارات مترجمة، قواعد، وتمارين، مع تدريب على ترتيب امتحان جوته وأقسامه الأربعة.",
      inLanguage: "ar",
      teaches: "Deutsch als Fremdsprache (A1–C1)",
      provider: {
        "@type": "EducationalOrganization",
        name: "PrüFit",
        alternateName: ["بروفيت", "بروفت", "PrufFit"],
        url: "https://pruffit.vercel.app",
      },
      hasCourseInstance: [
        { "@type": "CourseInstance", courseMode: "online", name: "A1" },
        { "@type": "CourseInstance", courseMode: "online", name: "A2" },
        { "@type": "CourseInstance", courseMode: "online", name: "B1" },
        { "@type": "CourseInstance", courseMode: "online", name: "B2" },
        { "@type": "CourseInstance", courseMode: "online", name: "C1" },
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EGP",
        category: "free",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "هل يمكنني البدء من الصفر؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "نعم. يبدأ المسار من درس A1 الأول: الحروف والتحيات والتعريف بالنفس، ثم يتدرّج إلى C1.",
          },
        },
        {
          "@type": "Question",
          name: "هل الدروس مجانية؟",
          acceptedAnswer: { "@type": "Answer", text: "نعم، البدء والدروس والتدريب مجانية." },
        },
        {
          "@type": "Question",
          name: "كيف أعرف مستواي الحالي؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "من الصفحة الرئيسية: اختبار من خمسة أسئلة يعطي أقرب نقطة بداية، وهناك اختبار تحديد مستوى أطول في صفحة تحديد المستوى.",
          },
        },
        {
          "@type": "Question",
          name: "هل هذا امتحان جوته الرسمي؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "لا. PrüFit منصة تدريب مستقلة على ترتيب الامتحان وتوقيته وأسئلته، وليست جهة امتحان معتمدة.",
          },
        },
      ],
    },
  ],
};

// The path is the page: four steps, each one a door to its own level. The
// numbers come from the course itself, so a step can never promise more lessons
// than the level holds.
const STUFEN: { level: string; name: string; label: string; text: string; icon: MenuIconName }[] = [
  { level: "a1", name: "A1", label: "البداية", text: "الحروف والتحيات والتعريف بالنفس.", icon: "book-open" },
  { level: "a2", name: "A2", label: "الأساسيات", text: "الحياة اليومية والسؤال والجواب.", icon: "messages-square" },
  { level: "b1", name: "B1", label: "المتوسط", text: "المواقف والرأي والرسائل.", icon: "file-pen" },
  { level: "b2", name: "B2", label: "المتقدّم", text: "النقاش والنصوص الطويلة والامتحان.", icon: "chart-column" },
  { level: "c1", name: "C1", label: "الإتقان", text: "نصوص أكاديمية ولغة العمل والتعبير الدقيق.", icon: "book-open" },
];

// One question from a lesson's own bank, found by the start of its German text so
// a reordered bank cannot quietly hand the front page a different question.
function frageAus(chapterId: string, anfang: string): StufeFrage | null {
  const chapter = KURS_CHAPTERS.find((item) => item.id === chapterId);
  const frage = chapter?.fragen.find((item) => item.q.startsWith(anfang));
  if (!chapter || !frage) return null;
  const level = chapterId.slice(0, 2);
  return {
    id: `${chapterId}:${anfang}`,
    level,
    levelName: level.toUpperCase(),
    q: frage.q,
    options: frage.options,
    optionsAr: frage.optionsAr,
    correct: frage.correct,
    warum: frage.whyWrong[frage.correct] ?? "",
  };
}

const IM_UNTERRICHT = [
  "تفتح الدرس فتجد كلماته في كروت: الكلمة ومثالها وترجمتها.",
  "تسمع كل سطر من الحوار بصوته، والحوار كله بزرار واحد في أوله.",
  "تحلّ التمارين فيصحّحها لك في الحال، وترى القاعدة خلف كل خطأ.",
];

export default function HomePage() {
  const zahlen = new Map<string, number>();
  for (const chapter of KURS_CHAPTERS) {
    const key = chapter.id.slice(0, 2);
    zahlen.set(key, (zahlen.get(key) ?? 0) + 1);
  }

  // The trial lesson and the level check borrow their content from the course
  // itself: three words of the first lesson and questions from five real lessons.
  const probeLektion = KURS_CHAPTERS.find((chapter) => chapter.id === "a1-01");
  const probeWorte = worteVon(["Guten Tag", "Name", "Telefonnummer"])
    .slice(0, 3)
    .map((wort) => ({
      id: wort.id,
      wort: wort.wort,
      artikel: wort.artikel,
      arabisch: wort.arabisch,
      beispiel: wort.beispiel,
    }));
  const probeFrageRoh = probeLektion?.fragen.find((item) => item.q.startsWith("Am ersten Tag im Kurs")) ?? probeLektion?.fragen[0];
  const probeFrage = probeFrageRoh
    ? {
        q: probeFrageRoh.q,
        options: probeFrageRoh.options,
        optionsAr: probeFrageRoh.optionsAr,
        correct: probeFrageRoh.correct,
        warum: probeFrageRoh.whyWrong[probeFrageRoh.correct] ?? "",
      }
    : null;
  const stufeFragen = [
    frageAus("a1-01", "Welche Zahl ist"),
    frageAus("a1-02", "Vor dem Essen sagt man"),
    frageAus("a2-01", "Ein Ort, an dem man alte Bilder"),
    frageAus("b1-01", "Was braucht man, wenn man selbst ein Auto"),
    frageAus("b2-01", "Wer immer wieder an ein fernes Land"),
  ].filter((item): item is StufeFrage => item !== null);

  return (
    <main dir="rtl" className="app-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUKTURDATEN) }}
      />
      <div className="app-shell">
        <header className="app-brand">
          <div className="app-brand-wrap">
            <span className="app-brand-name" dir="ltr">
              Prü<span>Fit</span>
            </span>
            <span className="app-brand-rule" aria-hidden="true" />
          </div>
          <Link href="/konto" className="app-round" aria-label="حسابي">
            <MenuIcon name="user" className="h-[18px] w-[18px]" />
          </Link>
        </header>

        <section className="home-hero">
          <div className="home-hero-text">
            <h1 className="home-satz">
              بروفيت PrüFit — منصة تعلم الألماني من A1 إلى C1، مع تدريب على امتحان جوته.
            </h1>
            <Link href="/kurs/stufe/a1" className="home-start">
              ابدأ الآن
            </Link>
            <p className="home-neben">
              البداية مجانية، ولو لم تعرف مستواك فاختبار تحديد المستوى{" "}
              <Link href="/einstufung">من هنا</Link>.
            </p>
          </div>
          <figure className="home-hero-bild">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero-absolvent.webp" alt="متعلّمة تحتفل بتخرّجها بعد إتمام مستواها" width={1200} height={700} />
          </figure>
        </section>

        <ContinueCard className="home-weiter" />

        <section className="home-stufen" aria-label="مسار المستويات">
          {STUFEN.map((stufe, index) => (
            <Link key={stufe.level} href={`/kurs/stufe/${stufe.level}`} className="home-stufe">
              <span className="home-stufe-num">{index + 1}</span>
              <span className="home-stufe-icon" aria-hidden="true">
                <MenuIcon name={stufe.icon} className="h-[18px] w-[18px]" />
              </span>
              <span className="home-stufe-name" dir="ltr">
                {stufe.name}
              </span>
              <span className="home-stufe-label">{stufe.label}</span>
              <span className="home-stufe-text">{stufe.text}</span>
              <span className="home-stufe-zahl">{zahlen.get(stufe.level) ?? 0} درسًا</span>
            </Link>
          ))}
        </section>

        {probeLektion && probeFrage && probeWorte.length === 3 ? (
          <HomeProbe
            worte={probeWorte}
            frage={probeFrage}
            lektionHref={`/kurs/${probeLektion.slug}`}
            lektionName={probeLektion.titelAr}
          />
        ) : null}

        <section className="home-block" aria-labelledby="home-unterricht">
          <h2 id="home-unterricht" className="home-block-titel">
            داخل الدرس
          </h2>
          <figure className="home-block-bild">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/home/lektion.webp" alt="صفحة درس: كروت الكلمات، وزرار الحوار، وسطر من الحوار" width={1200} height={909} loading="lazy" />
          </figure>
          <ul className="home-liste">
            {IM_UNTERRICHT.map((zeile) => (
              <li key={zeile}>{zeile}</li>
            ))}
          </ul>
        </section>

        <section id="pruefung" className="home-block home-block-weit" aria-labelledby="home-pruefung">
          <h2 id="home-pruefung" className="home-block-titel">
            امتحانات كاملة
          </h2>
          <figure className="home-block-bild">
            <picture>
              <source media="(max-width: 640px)" srcSet="/home/pruefung-mobile.webp" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/pruefung.webp" alt="صفحة تدريب على ترتيب الامتحان: الأقسام الأربعة وأوقاتها" width={1400} height={780} loading="lazy" />
            </picture>
          </figure>
          <div className="home-block-text">
            <p className="home-absatz">
              تمتحن على ترتيب الامتحان وتوقيته، قسمًا قسمًا، ثم ترى نتيجتك مفصّلة على الأقسام.
            </p>
            <p className="home-absatz">التصحيح فوري: تعرف الخطأ وسببه قبل أن تنتقل إلى السؤال التالي.</p>
          </div>
        </section>

        {stufeFragen.length === 5 ? <HomeStufe fragen={stufeFragen} hrefBase="/kurs/stufe/" /> : null}

        <div className="home-schluss">
          <Link href="/kurs/stufe/a1" className="home-schluss-knopf">
            ابدأ الآن
          </Link>
        </div>
      </div>
    </main>
  );
}
