import type { Metadata } from "next";
import Link from "next/link";

import MenuIcon from "@/app/components/home/MenuIcon";
import type { MenuIconName } from "@/lib/nav";
import ContinueCard from "@/app/components/ContinueCard";
import { KURS_CHAPTERS } from "@/lib/kurs-chapters";

export const metadata: Metadata = {
  title: "PrüFit — تعلّم الألماني من A1 إلى B2 مع تدريب على امتحان جوته",
  description:
    "تعلم الألماني من الصفر إلى B2: دروس مرتبة، تمارين وامتحانات مستوى، تحضير لامتحان جوته، وشرح بالعربي.",
};

// The path is the page: four steps, each one a door to its own level. The
// numbers come from the course itself, so a step can never promise more lessons
// than the level holds.
const STUFEN: { level: string; name: string; label: string; text: string; icon: MenuIconName }[] = [
  { level: "a1", name: "A1", label: "البداية", text: "الحروف والتحيات والتعريف بالنفس.", icon: "book-open" },
  { level: "a2", name: "A2", label: "الأساسيات", text: "الحياة اليومية والسؤال والجواب.", icon: "messages-square" },
  { level: "b1", name: "B1", label: "المتوسط", text: "المواقف والرأي والرسائل.", icon: "file-pen" },
  { level: "b2", name: "B2", label: "المتقدّم", text: "النقاش والنصوص الطويلة والامتحان.", icon: "chart-column" },
];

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

  return (
    <main dir="rtl" className="app-home">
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
              تعلّم الألمانية من A1 إلى B2 بشرح عربي، مع تدريب على امتحان جوته.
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

        <section className="home-block" aria-labelledby="home-unterricht">
          <h2 id="home-unterricht" className="home-block-titel">
            جوّه الدرس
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

        <div className="home-schluss">
          <Link href="/kurs/stufe/a1" className="home-schluss-knopf">
            ابدأ الآن
          </Link>
        </div>
      </div>
    </main>
  );
}
