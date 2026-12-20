import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import AudioButton from "@/app/components/AudioButton";
import { KURS_LEKTIONEN, lektionBySlug, naechsteLektion, zielVon, type KursFrageMitKey, type KursKonjugation } from "@/lib/kurs";
import { zusatzFragen } from "@/lib/kurs-zusatz-fragen";
import { ALL_WORTBILDER } from "@/lib/wortbilder-data";

import KursDialogAudio from "./KursDialogAudio";
import KursKonjugationTabelle from "./KursKonjugation";
import KursLektion from "./KursLektion";
import KursGate from "./KursGate";
import KursQuiz from "./KursQuiz";
import KursWoerter, { type KursWort } from "./KursWoerter";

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
    description: `${lektion.titelAr} (${lektion.titelDe}): كلمات بصوتها، حوار مترجم، القاعدة في جدول، وتمرين من ١٠ أسئلة.`,
    alternates: { canonical: `${BASE}/kurs/${lektion.slug}` },
    openGraph: { title: titel, url: `${BASE}/kurs/${lektion.slug}`, type: "article" },
  };
}

function worteVon(namen: string[]): KursWort[] {
  const out: KursWort[] = [];
  for (const name of namen) {
    const gesucht = name.toLowerCase().replace(/-$/, "");
    const treffer =
      ALL_WORTBILDER.find((item) => item.wort.toLowerCase() === gesucht) ??
      ALL_WORTBILDER.find((item) => item.wort.toLowerCase().startsWith(gesucht));
    if (treffer) {
      out.push({
        id: treffer.id,
        wort: treffer.wort,
        artikel: treffer.artikel,
        plural: treffer.plural,
        arabisch: treffer.arabisch,
        beispiel: treffer.beispiel,
        beispielAr: treffer.beispielAr,
        thema: treffer.thema,
      });
    }
  }
  return out;
}


function mitBdi(text: string) {
  return text.split(/([A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß,./\- ]*[A-Za-zÄÖÜäöüß.])/g).map((teil, index) =>
    /[A-Za-zÄÖÜäöüß]/.test(teil) ? (
      <bdi key={index} dir="ltr">
        {teil}
      </bdi>
    ) : (
      <span key={index}>{teil}</span>
    ),
  );
}

export default async function LektionPage({ params }: PageProps) {
  const { slug } = await params;
  const lektion = lektionBySlug(slug);
  if (!lektion) notFound();

  const kern = worteVon(lektion.kern);
  const extra = worteVon(lektion.extra);
  const naechste = naechsteLektion(lektion);
  const vorherige = KURS_LEKTIONEN.filter((item) => item.nummer < lektion.nummer).map((item) => item.id);
  const levelPool = KURS_LEKTIONEN.filter((item) => item.id.startsWith(lektion.id.slice(0, 2)))
    .flatMap((item) => item.konjugation)
    .filter((verb, index, alle) => alle.findIndex((andere) => andere.verb === verb.verb) === index);
  // the lesson's own ten plus questions built from the same lesson's material:
  // the quiz draws a different ten out of this bank on every attempt
  const bank: KursFrageMitKey[] = [
    ...lektion.fragen.map((frage, index) => ({ ...frage, key: `${lektion.id}-${index}` })),
    ...zusatzFragen(lektion, [...kern, ...extra]).map((frage, index) => ({ ...frage, key: `${lektion.id}-z${index}` })),
  ];

  return (
    <main dir="rtl" className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <Link href="/kurs" className="text-sm font-semibold text-slate-600 underline">
          مسار المبتدئين
        </Link>
        <span className="text-xs text-slate-500">
          {lektion.id.slice(0, 2).toUpperCase()} · درس {lektion.nummer} من{" "}
          {KURS_LEKTIONEN.filter((item) => item.id.startsWith(lektion.id.slice(0, 2))).length}
        </span>
      </div>

      <KursGate lektionId={lektion.id} vorherige={vorherige}>
        <header>
          <p className="text-xs tracking-[0.16em] text-slate-500">LEKTION {lektion.nummer}</p>
          <h1 className="mt-2 text-xl font-bold leading-8 text-slate-900">{lektion.titelAr}</h1>
          <p dir="ltr" className="mt-1 text-sm text-slate-500">
            {lektion.titelDe}
          </p>
          <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-base leading-7 text-slate-700">
            <span className="font-bold">هدف الدرس: </span>
            {zielVon(lektion)}
          </p>
        </header>

        <KursLektion
          lektionId={lektion.id}
          sektionen={[
            {
              id: "dialog",
              titel: "الحوار",
              zaehler: `${lektion.dialog.length} جمل`,
              inhalt: (
                <div>
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2">
                    <span className="text-xs font-semibold text-slate-600">اسمع الحوار كامل بصوتين</span>
                    <KursDialogAudio src={`/audio/kurs/${lektion.slug}.mp3`} />
                  </div>
                  <ul className="mt-3 space-y-2">
                    {lektion.dialog.map((zeile, index) => (
                      <li
                        key={index}
                        className={`rounded-xl border p-3 ${
                          zeile.speaker === "A" ? "border-slate-200 bg-white" : "border-emerald-100 bg-emerald-50/40"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p dir="ltr" className="text-right text-[15px] font-medium leading-7 text-slate-900">
                            {zeile.de}
                          </p>
                          <AudioButton text={zeile.de} label="اسمع" compact />
                        </div>
                        <p className="mt-1 text-sm leading-7 text-slate-600">{zeile.ar}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            },
            {
              id: "erklaerung",
              titel: "الشرح",
              zaehler: `${lektion.abschnitte.length} نقاط`,
              inhalt: (
                <div className="space-y-3">
                  {lektion.abschnitte.map((abschnitt, index) => (
                    <article key={index} className="rounded-xl border border-slate-200 bg-white p-3.5">
                      <h3 className="text-[15px] font-bold leading-7 text-slate-900">
                        <span className="text-slate-400">{index + 1}. </span>
                        {mitBdi(abschnitt.punktAr)}
                      </h3>
                      <ul className="mt-2 space-y-2">
                        {abschnitt.beispiele.map((beispiel) => (
                          <li key={beispiel.de} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                            <div className="flex items-start justify-between gap-2">
                              <p dir="ltr" className="text-right text-[15px] leading-7 text-slate-900">
                                {beispiel.de}
                              </p>
                              <AudioButton text={beispiel.de} label="اسمع" compact />
                            </div>
                            <p className="mt-1 text-sm leading-7 text-slate-600">{beispiel.ar}</p>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              ),
            },
            {
              id: "konjugation",
              titel: "التصريف",
              zaehler: `${lektion.konjugation.length} أفعال`,
              inhalt: (
                <KursKonjugationTabelle lektionId={lektion.id} eigene={lektion.konjugation} pool={levelPool} anzahl={4} />
              ),
            },
            {
              id: "worte",
              titel: "كلمات الدرس",
              zaehler: `${kern.length + extra.length} كلمة`,
              inhalt: (
                <div className="space-y-5">
                  <KursWoerter
                    titel={`كلمات أساسية (${kern.length})`}
                    worte={kern}
                    lektionId={lektion.id}
                    gesamt={kern.length + extra.length}
                  />
                  {extra.length ? (
                    <KursWoerter
                      titel={`كلمات إضافية (${extra.length})`}
                      worte={extra}
                      lektionId={lektion.id}
                      gesamt={kern.length + extra.length}
                    />
                  ) : null}
                </div>
              ),
            },
            {
              id: "uebung",
              titel: "التمرين",
              zaehler: "10 أسئلة",
              inhalt: (
                <KursQuiz
                  lektionId={lektion.id}
                  bank={bank}
                  naechsterSlug={naechste?.slug}
                  naechsterTitel={naechste ? `${naechste.nummer}. ${naechste.titelAr}` : undefined}
                />
              ),
            },
          ]}
        />
      </KursGate>
    </main>
  );
}
