import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import AudioButton from "@/app/components/AudioButton";
import { KURS_LEKTIONEN, lektionBySlug, naechsteLektion } from "@/lib/kurs";
import { ALL_WORTBILDER, type Wortbild } from "@/lib/wortbilder-data";

import KursGate from "./KursGate";
import KursQuiz from "./KursQuiz";

const BASE = "https://pruffit.vercel.app";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return KURS_LEKTIONEN.map((lektion) => ({ slug: lektion.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const lektion = lektionBySlug(slug);
  if (!lektion) return { title: "درس غير موجود" };
  const titel = `${lektion.titelAr} — درس ${lektion.nummer} في مسار المبتدئين`;
  return {
    title: titel,
    description: `${lektion.zielAr} درس ${lektion.level} فيه كلمات بصوتها وقاعدة وتمرين قصير.`,
    alternates: { canonical: `${BASE}/kurs/${lektion.slug}` },
    openGraph: { title: titel, url: `${BASE}/kurs/${lektion.slug}`, type: "article" },
  };
}

function wort(wortId: string): Wortbild | undefined {
  return ALL_WORTBILDER.find((item) => item.id === wortId);
}

function vollesWort(item: Wortbild): string {
  return `${item.artikel ? `${item.artikel} ` : ""}${item.wort}`;
}

export default async function LektionPage({ params }: PageProps) {
  const { slug } = await params;
  const lektion = lektionBySlug(slug);
  if (!lektion) notFound();

  const worte = lektion.wortIds.map(wort).filter((item): item is Wortbild => Boolean(item));
  const naechste = naechsteLektion(lektion);
  const vorherige = KURS_LEKTIONEN.filter(
    (item) => item.level === lektion.level && item.nummer < lektion.nummer,
  ).map((item) => item.id);

  return (
    <main dir="rtl" className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <Link href="/kurs" className="text-sm font-semibold text-slate-600 underline">
          مسار المبتدئين
        </Link>
        <span className="text-xs text-slate-500">
          {lektion.level} · درس {lektion.nummer}
        </span>
      </div>

      <KursGate lektionId={lektion.id} vorherige={vorherige}>
        <header className="mb-6">
          <p className="text-xs tracking-[0.16em] text-slate-500">LEKTION {lektion.nummer}</p>
          <h1 className="mt-2 text-xl font-bold leading-8 text-slate-900">{lektion.titelAr}</h1>
          <p dir="ltr" className="mt-1 text-sm text-slate-500">
            {lektion.titelDe}
          </p>
          <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-7 text-slate-700">
            <span className="font-bold">هدف الدرس: </span>
            {lektion.zielAr}
          </p>
        </header>

        <section aria-labelledby="kurs-erklaerung">
          <h2 id="kurs-erklaerung" className="text-base font-bold text-slate-900">
            الشرح
          </h2>
          <div className="mt-2 space-y-2 text-sm leading-8 text-slate-700">
            {lektion.erklaerungAr.map((absatz) => (
              <p key={absatz}>{absatz}</p>
            ))}
          </div>
        </section>

        <section className="mt-8" aria-labelledby="kurs-worte">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="kurs-worte" className="text-base font-bold text-slate-900">
              كلمات الدرس
            </h2>
            <span className="text-xs text-slate-500">{worte.length} كلمة</span>
          </div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {worte.map((item) => (
              <li key={item.id} className="rounded-xl border border-slate-200 bg-white p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p dir="ltr" className="text-right text-sm font-bold text-slate-900">
                      {vollesWort(item)}
                      {item.plural && item.plural !== "-" ? (
                        <span className="text-xs font-normal text-slate-500"> · {item.plural}</span>
                      ) : null}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-700">{item.arabisch}</p>
                  </div>
                  <AudioButton text={vollesWort(item)} label="اسمع الكلمة" compact />
                </div>
                {item.beispiel ? (
                  <div className="mt-2 border-t border-slate-100 pt-2">
                    <p dir="ltr" className="text-right text-xs leading-6 text-slate-700">
                      {item.beispiel}
                    </p>
                    <p className="mt-0.5 text-xs leading-6 text-slate-500">{item.beispielAr}</p>
                    <div className="mt-1">
                      <AudioButton text={item.beispiel} label="اسمع المثال" />
                    </div>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-4" aria-labelledby="kurs-regel">
          <h2 id="kurs-regel" className="text-base font-bold text-slate-900">
            القاعدة: {lektion.grammatik.titelAr}
          </h2>
          <p className="mt-2 text-sm leading-8 text-slate-700">{lektion.grammatik.regelAr}</p>
          <ul className="mt-3 space-y-2">
            {lektion.grammatik.beispiele.map((beispiel) => (
              <li key={beispiel.de} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-start justify-between gap-2">
                  <p dir="ltr" className="text-right text-sm font-medium leading-7 text-slate-900">
                    {beispiel.de}
                  </p>
                  <AudioButton text={beispiel.de} label="اسمع" compact />
                </div>
                <p className="mt-1 text-xs leading-6 text-slate-600">{beispiel.ar}</p>
              </li>
            ))}
          </ul>
          <Link href="/grammatik" className="mt-3 inline-block text-sm font-semibold text-blue-700 underline">
            القاعدة دي مشروحة كاملة على خريطة الجرامر
          </Link>
        </section>

        <section className="mt-8" aria-labelledby="kurs-saetze">
          <h2 id="kurs-saetze" className="text-base font-bold text-slate-900">
            جمل للمحادثة
          </h2>
          <ul className="mt-3 space-y-2">
            {lektion.saetze.map((satz) => (
              <li key={satz.de} className="rounded-xl border border-slate-200 bg-white p-3">
                <div className="flex items-start justify-between gap-2">
                  <p dir="ltr" className="text-right text-sm font-medium leading-7 text-slate-900">
                    {satz.de}
                  </p>
                  <AudioButton text={satz.de} label="اسمع" compact />
                </div>
                <p className="mt-1 text-xs leading-6 text-slate-600">{satz.ar}</p>
              </li>
            ))}
          </ul>
        </section>

        <KursQuiz
          lektionId={lektion.id}
          fragen={lektion.quiz}
          naechsterSlug={naechste?.slug}
          naechsterTitel={naechste ? `${naechste.nummer}. ${naechste.titelAr}` : undefined}
        />
      </KursGate>
    </main>
  );
}
