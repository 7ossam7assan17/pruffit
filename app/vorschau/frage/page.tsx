import type { Metadata } from "next";
import Link from "next/link";

import { TEXTS } from "@/lib/hoeren-data";

import "../vorschau.css";

export const metadata: Metadata = {
  title: "عينة سؤال — PrüfFit",
  robots: { index: false, follow: false },
};

const teil1 = TEXTS.filter((text) => text.level === "B1" && text.part === 1);
const items = teil1.flatMap((text) => text.items.map((item) => ({ ...item, textId: text.id })));
const current = items[2]; // سؤال 3 من 10
const currentText = teil1.find((text) => text.id === current.textId)!;

// short is the mobile chip label: the module name only, so the row number is
// shown once, by the badge, in the same Latin system as «سؤال 3 من 10».
const LESSONS = [
  { n: "1", label: "الاستماع — الجزء الأول", short: "استماع", now: true },
  { n: "2", label: "الاستماع — الجزء الثاني", short: "استماع" },
  { n: "3", label: "الاستماع — الجزء الثالث", short: "استماع" },
  { n: "4", label: "القراءة — الجزء الأول", short: "قراءة" },
  { n: "5", label: "القراءة — الجزء الثاني", short: "قراءة" },
  { n: "6", label: "الكتابة — رسالة لصديق", short: "كتابة" },
  { n: "7", label: "المحادثة — تعرّف بنفسك", short: "محادثة" },
];

const NAV = [
  { href: "/lesen", label: "القراءة" },
  { href: "/hoeren", label: "الاستماع" },
  { href: "/schreiben", label: "الكتابة" },
  { href: "/sprechen", label: "المحادثة" },
];

export default function VorschauFrage() {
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

      <div className="pf2-quiz">
        <aside>
          <p className="pf2-side-title">التمارين</p>
          <ul className="pf2-side-list">
            {LESSONS.map((lesson) => (
              <li key={lesson.n} className={`pf2-side-item${lesson.now ? " pf2-side-on" : ""}`}>
                <span>{lesson.n}</span>
                <span className="pf2-label-full">{lesson.label}</span>
                <span className="pf2-label-short">{lesson.short}</span>
              </li>
            ))}
          </ul>
        </aside>

        <section className="pf2-main">
          <div className="pf2-progress">
            <p className="pf2-progress-label">
              سؤال <b>3</b> من <b>10</b>
            </p>
            <div className="pf2-dots" aria-hidden>
              {items.map((item, index) => (
                <span
                  key={item.id}
                  className={`pf2-dot${index === 2 ? " pf2-dot-now" : index < 2 ? " pf2-dot-done" : ""}`}
                />
              ))}
            </div>
          </div>

          <article className="pf2-qcard">
            <p className="pf2-card-kicker">استماع · B1 · الجزء الأول</p>
            <p className="pf2-qsource pf2-latin" dir="ltr">
              {currentText.title.split("—").slice(1).join("—").trim()}
            </p>
            <p className="pf2-qtext pf2-latin" dir="ltr">
              {current.question}
            </p>
            {current.options.map((option, index) => (
              <div key={option} className={`pf2-opt${index === 0 ? " pf2-opt-on" : ""}`}>
                <span className="pf2-opt-mark" aria-hidden />
                <span>{option}</span>
              </div>
            ))}

            <div className="pf2-actions">
              <span className="pf2-btn">تحقق</span>
              <span className="pf2-btn pf2-btn-ghost">تخطي</span>
            </div>
            <p className="pf2-hint">تسمع النص مرتين قبل ما تجاوب، والشرح بيطلع بالعربي بعد التحقق.</p>
          </article>

          <p className="pf2-next">
            الدرس اللي بعده: <Link href="/hoeren">الاستماع — الجزء الثاني</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
