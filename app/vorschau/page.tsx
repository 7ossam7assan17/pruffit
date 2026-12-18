import type { Metadata } from "next";
import Link from "next/link";

import { TEXTS } from "@/lib/hoeren-data";
import { READING_TESTS } from "@/lib/lesen-data";
import { SCHREIBEN_TASKS } from "@/lib/schreiben-data";

import "./vorschau.css";

export const metadata: Metadata = {
  title: "عينة التصميم — PrüfFit",
  robots: { index: false, follow: false },
};

// Everything on this page comes from the real bank: no invented exercises.
const germanTitle = (title: string) => title.split("—").slice(1).join("—").trim() || title;

const t1 = TEXTS.find((text) => text.id === "t1")!;
const t2 = TEXTS.find((text) => text.id === "t2")!;
const lesen = READING_TESTS.find((test) => test.id === "b1-teil1")!;
const schreiben = SCHREIBEN_TASKS.find((task) => task.id === "b1s1")!;

const SLOGAN = "محدش بيسمعك تعالى احنا هنسمعك ونعلمك";

const NAV = [
  { href: "/lesen", label: "القراءة" },
  { href: "/hoeren", label: "الاستماع" },
  { href: "/schreiben", label: "الكتابة" },
  { href: "/sprechen", label: "المحادثة" },
  { href: "/preise", label: "الباقات" },
];

export default function VorschauHome() {
  return (
    <main dir="rtl" className="pf2">
      <div className="pf2-top">
        <span className="pf2-wordmark">PRÜFFIT</span>
        <nav className="pf2-nav">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <section className="pf2-hero">
        <div>
          <p className="pf2-kicker">جوته B1 و B2 · تدريب بالعربي</p>
          <h1 className="pf2-h1">
            اتدرّب على الامتحان
            <span className="pf2-h1-line2">بنفس شكل الورقة، وقبل ما تدخل.</span>
          </h1>
          <p className="pf2-lead">
            قراءة واستماع وكتابة ومحادثة، وكل إجابة بتتصحح بالعربي وتقولك غلطت فين.
          </p>
          <Link href="/lesen" className="pf2-btn">
            ابدأ مجانًا
          </Link>
          <p className="pf2-hero-note">من غير كارت ومن غير تسجيل.</p>
        </div>

        <article className="pf2-card">
          <p className="pf2-card-kicker">استماع · B1 · الجزء الأول</p>
          <h2 className="pf2-card-title">{germanTitle(t1.title)}</h2>
          <hr className="pf2-hairline" />
          <p className="pf2-card-q pf2-latin" dir="ltr">
            {t1.items[0].question}
          </p>
          {t1.items[0].options.map((option) => (
            <div key={option} className="pf2-opt">
              <span className="pf2-opt-mark" aria-hidden />
              <span>{option}</span>
            </div>
          ))}
          <p className="pf2-card-meta">سؤال 1 من 10 · تسمع النص مرتين</p>
        </article>
      </section>

      <section className="pf2-slogan">
        <p>{SLOGAN}</p>
      </section>

      <section className="pf2-row">
        <p className="pf2-row-head">من بنك التمارين</p>
        <div className="pf2-row-grid">
          <article className="pf2-card pf2-tilt-a">
            <p className="pf2-card-kicker">استماع · B1 · الجزء الأول</p>
            <h3 className="pf2-card-title">{germanTitle(t2.title)}</h3>
            <p className="pf2-card-q pf2-latin" dir="ltr">
              {t2.items[0].question}
            </p>
            <p className="pf2-card-meta">سؤالين · تسمع النص مرتين</p>
          </article>

          <article className="pf2-card pf2-tilt-b">
            <p className="pf2-card-kicker">قراءة · B1 · الجزء الأول</p>
            <h3 className="pf2-card-title pf2-latin" dir="ltr">
              {lesen.passage.split("\n")[0]}
            </h3>
            <p className="pf2-card-q pf2-latin" dir="ltr">
              {lesen.questions[1].text}
            </p>
            <p className="pf2-card-meta">نص كامل · 6 أسئلة صح وخطأ</p>
          </article>

          <article className="pf2-card pf2-tilt-c">
            <p className="pf2-card-kicker">كتابة · B1 · الجزء الأول</p>
            <h3 className="pf2-card-title pf2-latin" dir="ltr">
              {germanTitle(schreiben.title)}
            </h3>
            <p className="pf2-card-q">{schreiben.points_ar.join(" · ")}</p>
            <p className="pf2-card-meta">
              {schreiben.minWords} كلمة على الأقل · تصحيح بالعربي
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
