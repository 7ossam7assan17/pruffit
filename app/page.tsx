import type { Metadata } from "next";
import Link from "next/link";

import MenuIcon from "@/app/components/home/MenuIcon";
import ContinueCard from "@/app/components/ContinueCard";
import { KURS_CHAPTERS } from "@/lib/kurs-chapters";

export const metadata: Metadata = {
  title: "PrüFit — تعلّم الألماني من A1 إلى B2 مع تدريب على امتحان جوته",
  description:
    "تعلم الألماني من الصفر إلى B2: دروس مرتبة، تمارين وامتحانات مستوى، تحضير لامتحان جوته، وشرح بالعربي.",
};

// The path is the whole page: four steps, each one a door to its own level. The
// numbers come from the course itself, so a step can never promise more lessons
// than the level holds.
const STUFEN = [
  { level: "a1", name: "A1", label: "البداية", text: "الحروف والتحيات والتعريف بالنفس." },
  { level: "a2", name: "A2", label: "الأساسيات", text: "الحياة اليومية والسؤال والجواب." },
  { level: "b1", name: "B1", label: "المتوسط", text: "المواقف والرأي والرسائل." },
  { level: "b2", name: "B2", label: "المتقدّم", text: "النقاش والنصوص الطويلة والامتحان." },
] as const;

const BEWEISE = [
  { titel: "امتحانات كاملة", text: "نماذج على ترتيب الامتحان وتوقيته." },
  { titel: "تصحيح فوري", text: "تعرف خطأك وسببه بعد كل سؤال." },
  { titel: "ملازم للطباعة", text: "كل درس في ورقة تحمل اسمه وترقيمها." },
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

        <section className="home-kopf">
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
        </section>

        <ContinueCard className="home-weiter" />

        <section className="home-stufen" aria-label="مسار المستويات">
          {STUFEN.map((stufe, index) => (
            <Link key={stufe.level} href={`/kurs/stufe/${stufe.level}`} className="home-stufe">
              <span className="home-stufe-num">{index + 1}</span>
              <span className="home-stufe-body">
                <span className="home-stufe-name" dir="ltr">
                  {stufe.name}
                </span>
                <span className="home-stufe-label">{stufe.label}</span>
                <span className="home-stufe-text">{stufe.text}</span>
                <span className="home-stufe-zahl">{zahlen.get(stufe.level) ?? 0} درسًا</span>
              </span>
            </Link>
          ))}
        </section>

        <section className="home-beweise" aria-label="ما تجده على المنصة">
          {BEWEISE.map((beweis) => (
            <div key={beweis.titel} className="home-beweis">
              <span className="home-beweis-titel">{beweis.titel}</span>
              <span className="home-beweis-text">{beweis.text}</span>
            </div>
          ))}
        </section>

        {/* A reader who reaches the end of the page finds the same door again. */}
        <div className="home-schluss">
          <Link href="/kurs/stufe/a1" className="home-start">
            ابدأ الآن
          </Link>
        </div>
      </div>
    </main>
  );
}
