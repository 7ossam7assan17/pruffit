import type { Metadata } from "next";
import Link from "next/link";
import { cacheLife } from "next/cache";

import {
  GOETHE_B1_URL,
  GOETHE_B2_URL,
  GOETHE_DATES,
  GOETHE_LEVELS,
  GOETHE_READ_AT,
  GOETHE_READ_AT_LABEL,
  GOETHE_SOURCE_URL,
  type GoetheDate,
} from "@/lib/goethe-dates";
import { readGoetheStore } from "@/lib/goethe-store";
import DaysLeft from "./DaysLeft";
import { BookStatus, OpenCount } from "./LiveStatus";

const BASE = "https://pruffit.vercel.app";

const TITLE = "مواعيد امتحان جوته في مصر ورسوم B1 و B2";
const DESCRIPTION =
  "مواعيد امتحان جوته القادمة في مصر (الدقي بالقاهرة والغردقة) وآخر ميعاد للتسجيل في كل موعد، ورسوم امتحان B1 جوته وB2 بالجنيه المصري — مسحوبة من بيانات معهد جوته نفسه.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE}/goethe-termine` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE}/goethe-termine`,
    type: "article",
  },
};

const LOCATION_AR: Record<string, string> = {
  Dokki: "الدقي، القاهرة",
  Hurghada: "الغردقة",
};

function fmtPrice(price: number): string {
  return price.toLocaleString("en-US");
}

function LevelBlock({ level, dates }: { level: string; dates: GoetheDate[] }) {
  const price = dates[0].price;
  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-900">
          امتحان <span dir="ltr" lang="de">{level}</span>
        </h2>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-slate-100 px-2 py-2 text-slate-700">
            الرسوم <span dir="ltr">{fmtPrice(price)}</span> جنيه
          </span>
          <span className="rounded-full bg-slate-100 px-2 py-2 text-slate-700">
            المواعيد المنشورة: <span dir="ltr">{dates.length}</span>
          </span>
          <OpenCount bookTos={dates.map((item) => item.bookTo)} />
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[21rem] text-right text-xs sm:text-sm">
          <thead>
            <tr className="text-xs text-slate-500">
              <th className="pb-2 pl-2 font-normal">تاريخ الامتحان</th>
              <th className="pb-2 pl-2 font-normal">آخر ميعاد للتسجيل</th>
              <th className="pb-2 pl-2 font-normal">المكان</th>
              <th className="pb-2 pl-2 font-normal">باقي كام يوم</th>
            </tr>
          </thead>
          <tbody>
            {dates.map((item) => {
              return (
                <tr key={`${item.level}-${item.date}-${item.location}`} className="border-t border-slate-100">
                  <td className="py-2 pl-2">
                    <div className="font-semibold text-slate-900">{item.dateLabel}</div>
                    <div className="text-xs text-slate-500">{item.weekday}</div>
                  </td>
                  <td className="py-2 pl-2">
                    <span className="text-slate-700">{item.bookToLabel}</span>
                    <BookStatus bookTo={item.bookTo} />
                  </td>
                  <td className="py-2 pl-2">
                    <span dir="ltr" className="text-slate-700">{item.location}</span>
                    {LOCATION_AR[item.location] && (
                      <div className="text-xs text-slate-500">{LOCATION_AR[item.location]}</div>
                    )}
                  </td>
                  <td className="py-2 pl-2"><DaysLeft date={item.date} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href="/mein-plan"
          className="min-h-11 rounded-xl bg-[var(--green-deep)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--green-lift)]"
        >
          ابدأ خطة من دلوقتي
        </Link>
        <Link
          href="/pruefung"
          className="min-h-11 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          امتحان تجريبي كامل بالوقت
        </Link>
      </div>
    </section>
  );
}

// The daily cron at /api/goethe/refresh writes the newest read of the institute's
// data to Supabase. The page serves that read and revalidates often enough that a
// refresh shows up quickly, without ever going to the institute on a page view.
async function loadDates() {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 3600 });
  const stored = await readGoetheStore();
  const age = (value: string) => Math.max(0, Math.round((Date.now() - new Date(value).getTime()) / 86400000));
  if (stored) {
    return {
      dates: stored.payload,
      fetchedAt: stored.fetched_at,
      ageDays: age(stored.fetched_at),
      ok: stored.source_ok,
      note: stored.note,
      fallback: false,
    };
  }
  const bundled = `${GOETHE_READ_AT}T00:00:00Z`;
  return {
    dates: GOETHE_DATES,
    fetchedAt: bundled,
    ageDays: age(bundled),
    ok: true,
    note: null,
    fallback: true,
  };
}

function cairoIso(value: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(value));
}

function arabicDay(value: string): string {
  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    timeZone: "Africa/Cairo",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export default async function GoetheTerminePage() {
  const data = await loadDates();
  const readIso = cairoIso(data.fetchedAt);
  const ageDays = data.ageDays;
  const stale = ageDays >= 3;
  const updatedLabel = arabicDay(data.fetchedAt);
  // Dates are filtered against the day the stored read was made, so the list holds
  // only exams that were still ahead at that point. The live countdown and the
  // open/closed state are computed on the device.
  const upcoming = data.dates.filter((item) => item.date >= readIso);
  const b1 = upcoming.filter((item) => item.level === "B1");
  const b2 = upcoming.filter((item) => item.level === "B2");

  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-8">
      <nav className="text-xs text-slate-500">
        <Link href="/" className="hover:text-[var(--green)]">الرئيسية</Link>
        <span className="mx-2">·</span>
        <Link href="/pruefung" className="hover:text-[var(--green)]">امتحان كامل</Link>
      </nav>

      <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
        مواعيد امتحان جوته في مصر ورسومه
      </h1>
      <p className="mt-2 text-sm leading-7 text-slate-700">
        دي مواعيد امتحانات معهد جوته المنشورة لمصر، بآخر ميعاد للتسجيل في كل موعد، والمكان، والرسوم
        بالجنيه المصري. الأرقام كلها مسحوبة من بيانات المعهد نفسه مش من تقديرات، والصفحة بتوريك تاريخ
        آخر قراءة ليها.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-slate-900 px-4 py-2 font-semibold text-white">
          آخر تحديث: {updatedLabel}
        </span>
        <span className="rounded-full bg-slate-100 px-4 py-2 text-slate-700">
          المواعيد القادمة المنشورة: <span dir="ltr">{upcoming.length}</span>
        </span>
        <span className="rounded-full bg-slate-100 px-4 py-2 text-slate-700">
          المصدر:{" "}
          <a href={GOETHE_SOURCE_URL} target="_blank" rel="noreferrer" className="underline">
            معهد جوته القاهرة
          </a>
        </span>
      </div>

      {(!data.ok || stale) && (
        <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-900">
          {data.ok
            ? `المواعيد اللي تحت آخر تحديث ناجح ليها كان يوم ${updatedLabel} (${ageDays} يوم). المعهد بيغير المواعيد، فاتأكد من صفحته قبل ما تحجز.`
            : `آخر محاولة تحديث للمواعيد فشلت، واللي معروض هو آخر نسخة ناجحة من يوم ${updatedLabel}. اتأكد من صفحة المعهد قبل ما تحجز.`}
        </div>
      )}

      <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-900">
        <strong>رسوم امتحان <span dir="ltr" lang="de">B1</span> جوته:</strong>
        <span dir="ltr"> {b1.length ? fmtPrice(b1[0].price) : "—"} </span> جنيه، و
        <strong>رسوم امتحان <span dir="ltr" lang="de">B2</span> جوته:</strong>
        <span dir="ltr"> {b2.length ? fmtPrice(b2[0].price) : "—"} </span> جنيه (زي ما منشور في بيانات
        المعهد، والرسوم ممكن تتغير).
        <div className="mt-2 text-xs text-amber-800">
          المواعيد والرسوم بتيجي من المعهد وبتتغير. اتأكد من صفحة المعهد الرسمية قبل ما تحوّل فلوس أو
          تحجز.
        </div>
      </div>

      {GOETHE_LEVELS.map((level) => {
        const dates = upcoming.filter((item) => item.level === level);
        if (!dates.length) return null;
        return <LevelBlock key={level} level={level} dates={dates} />;
      })}

      <section className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700">
        <h2 className="text-base font-bold text-slate-900">المصادر وإيه اللي متأكدين منه</h2>
        <ul className="mt-2 list-disc space-y-2 pr-6">
          <li>
            المواعيد والرسوم ومواعيد قفل التسجيل من{" "}
            <a href={GOETHE_SOURCE_URL} target="_blank" rel="noreferrer" className="underline">
              صفحة امتحانات معهد جوته القاهرة
            </a>{" "}
            وبيانات البحث عن الامتحانات بتاعته، اتقرأت يوم {GOETHE_READ_AT_LABEL}.
          </li>
          <li>
            صفحة <span dir="ltr" lang="de">B1</span>:{" "}
            <a href={GOETHE_B1_URL} target="_blank" rel="noreferrer" className="underline" dir="ltr">
              goethe.de/…/gzb1.html
            </a>
            {" · "}
            صفحة <span dir="ltr" lang="de">B2</span>:{" "}
            <a href={GOETHE_B2_URL} target="_blank" rel="noreferrer" className="underline" dir="ltr">
              goethe.de/…/gzb2.html
            </a>
          </li>
          <li>
            المكان مكتوب زي ما المعهد ناشره بالظبط: <span dir="ltr">Dokki</span> (الدقي، القاهرة) و
            <span dir="ltr"> Hurghada</span> (الغردقة). لو المعهد ضاف فرع تاني، هيظهر في الصفحة دي بعد
            التحديث الجاي.
          </li>
          <li>
            عدد الأيام اللي فاضلة بيتحسب على جهازك من تاريخ الامتحان، فممكن يختلف يوم لو سافرت في
            توقيت تاني.
          </li>
          <li>
            الأسعار اللي فوق هي رسوم الامتحان المنشورة بس، ومش بتشمل أي رسوم إضافية أو شحن من المعهد.
          </li>
        </ul>
      </section>

      <p className="mt-6 text-xs text-slate-500">
        PrüfFit منصة تدريب مستقلة، ومش تابعة لمعهد جوته. المواعيد والرسوم هنا منقولة من المعهد للعرض
        بس، والحجز بيتم عند المعهد نفسه.
      </p>
    </main>
  );
}
