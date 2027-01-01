import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import PageHeader from "@/app/components/PageHeader";
import SubTabs from "@/app/components/SubTabs";
import { EXAM_FORMAT_LEVELS, formatFor } from "@/lib/exam-format";

// One page per level that walks the whole exam: every module, its clock, what it
// asks of the learner, the mistakes that cost marks, and what to do in the room.
export function generateStaticParams() {
  return EXAM_FORMAT_LEVELS.map((level) => ({ level: level.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<{ level: string }> }): Promise<Metadata> {
  const { level } = await params;
  const format = formatFor(level);
  if (!format) return { title: "شرح الامتحان" };
  const titel = `شرح امتحان جوته ${format.level} خطوة بخطوة — الأجزاء والوقت والأخطاء`;
  const beschreibung = `كل أجزاء امتحان ${format.level}: القراءة والاستماع والكتابة والكلام، وقت كل جزء وعدد أجزائه والمطلوب فيه، وأكثر الأخطاء التي تضيّع الدرجات ونصائح عملية لكل جزء.`;
  return {
    title: titel,
    description: beschreibung,
    alternates: { canonical: `https://pruffit.vercel.app/pruefung/format/${format.level.toLowerCase()}` },
    openGraph: { title: titel, description: beschreibung, type: "article" },
  };
}

// One colour per exam part. The values live in the theme so the labels stay
// readable in the dark palette instead of sinking into the card.
const MODUL_FARBE: Record<string, string> = {
  lesen: "var(--green)",
  hoeren: "var(--modul-hoeren)",
  schreiben: "var(--modul-schreiben)",
  sprechen: "var(--modul-sprechen)",
};

export default async function ExamFormatPage({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  const format = formatFor(level);
  if (!format) notFound();

  return (
    <main dir="rtl" className="mx-auto w-full max-w-3xl">
      <PageHeader
        title={`شرح امتحان ${format.level}`}
        crumbs={[
          { href: "/", label: "الرئيسية" },
          { href: "/pruefung", label: "الامتحان" },
          { label: `شرح ${format.level}` },
        ]}
      />

      <div className="px-4 py-4">
        <SubTabs
          tabs={[
            { href: "/pruefung", label: "امتحان كامل" },
            { href: "/hoeren", label: "الاستماع" },
            { href: "/modellsatz", label: "نماذج" },
            { href: `/pruefung/format/${format.level.toLowerCase()}`, label: `شرح ${format.level}` },
          ]}
        />

        <section className="app-card app-pad mt-4">
          <p className="text-xs font-bold text-[var(--muted)]" dir="ltr">
            {format.titelDe}
          </p>
          <h2 className="mt-1 text-lg font-bold text-[var(--ink)]">{format.titelAr}</h2>
          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{format.introAr}</p>
          <p className="mt-3 rounded-xl bg-[var(--icon-bg)] px-3 py-2 text-sm font-semibold text-[var(--green)]">
            {format.gesamtAr}
          </p>
        </section>

        <nav aria-label="أجزاء الامتحان" className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {format.module.map((modul) => (
            <a
              key={modul.key}
              href={`#${modul.key}`}
              className="rounded-xl border border-[var(--line)] bg-[var(--card)] px-3 py-2 text-center text-xs font-bold"
              style={{ color: MODUL_FARBE[modul.key] }}
            >
              {modul.titelAr}
              <span className="mt-0.5 block text-[10px] font-normal text-[var(--muted)]">{modul.minuten}</span>
            </a>
          ))}
        </nav>

        {format.module.map((modul, index) => (
          <section key={modul.key} id={modul.key} className="app-card app-pad mt-4 scroll-mt-20">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-base font-bold text-[var(--ink)]">
                <span className="text-[var(--muted)]">{["١", "٢", "٣", "٤"][index]}.</span> {modul.titelAr}{" "}
                <span className="text-xs font-normal text-[var(--muted)]" dir="ltr">
                  {modul.titelDe}
                </span>
              </h2>
              <span className="shrink-0 text-xs font-bold" style={{ color: MODUL_FARBE[modul.key] }}>
                {modul.minuten} · {modul.teile} أجزاء
              </span>
            </div>

            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{modul.kurzAr}</p>

            <h3 className="mt-4 text-sm font-bold text-[var(--ink)]">المطلوب منك</h3>
            <ul className="mt-1 space-y-1 text-sm leading-7 text-[var(--muted)]">
              {modul.braucht.map((punkt) => (
                <li key={punkt} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--green-deep)]" />
                  <span>{punkt}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-4 text-sm font-bold text-[var(--ink)]">أخطاء تضيّع درجات</h3>
            <ul className="mt-1 space-y-1 text-sm leading-7 text-[var(--muted)]">
              {modul.fehler.map((punkt) => (
                <li key={punkt} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b23b3b]" />
                  <span>{punkt}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-4 text-sm font-bold text-[var(--ink)]">نصائح عملية</h3>
            <ul className="mt-1 space-y-1 text-sm leading-7 text-[var(--muted)]">
              {modul.tipps.map((punkt) => (
                <li key={punkt} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{punkt}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="app-card app-pad mt-4">
          <h2 className="text-base font-bold text-[var(--ink)]">خطة استعداد مقترحة</h2>
          <ul className="mt-2 space-y-1 text-sm leading-7 text-[var(--muted)]">
            {format.plan.map((punkt) => (
              <li key={punkt} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--green-deep)]" />
                <span>{punkt}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/pruefung"
              className="inline-flex min-h-11 items-center rounded-xl bg-[var(--green-deep)] px-4 text-sm font-bold text-white"
            >
              ابدأ امتحانًا كاملًا بالوقت
            </Link>
            <Link
              href="/hoeren"
              className="inline-flex min-h-11 items-center rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 text-sm font-bold text-[var(--ink)]"
            >
              تدرّب على الاستماع
            </Link>
          </div>
        </section>

        <nav className="mt-4 flex flex-wrap gap-2" aria-label="باقي المستويات">
          {EXAM_FORMAT_LEVELS.map((other) => (
            <Link
              key={other}
              href={`/pruefung/format/${other.toLowerCase()}`}
              className={`inline-flex min-h-9 items-center rounded-lg border px-3 text-xs font-bold ${
                other === format.level
                  ? "border-[var(--green)] bg-[var(--icon-bg)] text-[var(--green)]"
                  : "border-[var(--line)] bg-[var(--card)] text-[var(--muted)]"
              }`}
            >
              شرح {other}
            </Link>
          ))}
        </nav>

        <p className="mt-6 text-xs leading-6 text-[var(--muted)]">
          الصفحة تشرح هيكل الامتحان الرسمي بكلام المنصة. PrüFit منصة تدريب مستقلة، غير تابعة لمعهد جوته، ولا تحتوي
          نصوصًا من نماذج الامتحان.
        </p>
      </div>
    </main>
  );
}
