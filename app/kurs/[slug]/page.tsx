import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import AudioButton from "@/app/components/AudioButton";
import { KURS_LEKTIONEN, lektionBySlug, naechsteLektion, zielVon, type KursKonjugation } from "@/lib/kurs";
import { ALL_WORTBILDER } from "@/lib/wortbilder-data";

import KursDialogAudio from "./KursDialogAudio";
import KursLektion from "./KursLektion";
import KursGate from "./KursGate";
import KursQuiz from "./KursQuiz";
import KursWoerter, { type KursWort } from "./KursWoerter";

const BASE = "https://pruffit.vercel.app";
const PERSONEN = ["ich", "du", "er", "wir", "ihr", "sie"] as const;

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

function tabelle(konjugation: KursKonjugation[]) {
  return konjugation.map((verb) => {
    const gruppen: { personen: string[]; form: string }[] = [];
    for (const person of PERSONEN) {
      const form = verb[person];
      const letzte = gruppen[gruppen.length - 1];
      if (letzte && letzte.form === form) letzte.personen.push(person);
      else gruppen.push({ personen: [person], form });
    }
    return { verb: verb.verb, gruppen };
  });
}

export default async function LektionPage({ params }: PageProps) {
  const { slug } = await params;
  const lektion = lektionBySlug(slug);
  if (!lektion) notFound();

  const kern = worteVon(lektion.kern);
  const extra = worteVon(lektion.extra);
  const naechste = naechsteLektion(lektion);
  const vorherige = KURS_LEKTIONEN.filter((item) => item.nummer < lektion.nummer).map((item) => item.id);
  const konjugation = tabelle(lektion.konjugation);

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
                <div className="space-y-3">
                  {konjugation.map((verb) => (
                    <div key={verb.verb} className="overflow-hidden rounded-xl border border-slate-200">
                      <p dir="ltr" className="bg-slate-100 px-3 py-2 text-right text-sm font-bold text-slate-900">
                        {verb.verb}
                      </p>
                      <table className="w-full text-sm">
                        <tbody>
                          {verb.gruppen.map((gruppe) => (
                            <tr key={gruppe.personen.join("-")} className="border-t border-slate-100">
                              <th scope="row" dir="ltr" className="w-1/2 px-3 py-2 text-left font-medium text-slate-500">
                                {gruppe.personen.join(" / ")}
                              </th>
                              <td dir="ltr" className="px-3 py-2 text-left font-semibold text-slate-900">
                                {gruppe.form}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              ),
            },
            {
              id: "worte",
              titel: "كلمات الدرس",
              zaehler: `${kern.length + extra.length} كلمة`,
              inhalt: (
                <div className="space-y-5">
                  <KursWoerter titel={`كلمات أساسية (${kern.length})`} worte={kern} />
                  {extra.length ? <KursWoerter titel={`كلمات إضافية (${extra.length})`} worte={extra} /> : null}
                </div>
              ),
            },
            {
              id: "uebung",
              titel: "التمرين",
              zaehler: `${lektion.fragen.length} أسئلة`,
              inhalt: (
                <KursQuiz
                  lektionId={lektion.id}
                  fragen={lektion.fragen}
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
