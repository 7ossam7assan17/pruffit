import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import AudioButton from "@/app/components/AudioButton";
import { KURS_CHAPTERS } from "@/lib/kurs-chapters";
import { LESSON_TO_CHAPTER } from "@/lib/chapters";
import { videosFor } from "@/lib/lesson-videos";
import KursVideo from "./KursVideo";
import { ALT_ZU_KAPITEL } from "@/lib/kurs-legacy-redirects";
import { KURS_LEKTIONEN, lektionBySlug, naechsteLektion, zielVon, type KursFrageMitKey, type KursKonjugation } from "@/lib/kurs";
import { zusatzFragen } from "@/lib/kurs-zusatz-fragen";
import { uebungenFuer } from "@/lib/kurs-uebungen";
import { BEISPIELE_EXTRA } from "@/lib/kurs-beispiele-extra";
import { VERB_AR } from "@/lib/verb-ar";
import { ALL_WORTBILDER } from "@/lib/wortbilder-data";

import KursDialogAudio from "./KursDialogAudio";
import { dialogAudio } from "@/lib/kurs-dialog-audio";
import KursErklaerung from "./KursErklaerung";
import KursKonjugationTabelle from "./KursKonjugation";
import KursLektion from "./KursLektion";
import KursGate from "./KursGate";
import TeilUebung, { KursUebungenProvider } from "./KursUebungen";
import KursWoerter, { type KursWort } from "./KursWoerter";
import { ordneWoerter } from "@/lib/wort-reihenfolge";
import KursDialog from "./KursDialog";
import A1BasisTafel from "./A1BasisTafel";
import { uebungFuer } from "@/lib/lektion-uebung";

const BASE = "https://pruffit.vercel.app";
interface PageProps {
  params: Promise<{ slug: string }>;
}

// Every lesson gets one picture at the top of its dialogue: the phone for a
// lesson about telephoning, the hallway for one about meeting people, and the
// classroom for the rest. A picture that does not match the scene is worse than
// the same one twice.
function szeneFuer(lektion: { titelDe: string; slug: string }) {
  const text = `${lektion.titelDe} ${lektion.slug}`.toLowerCase();
  if (/begruessung/.test(lektion.slug)) return "/szenen/kurs.webp";
  if (/telefon|anruf|handy|nummer/.test(text)) return "/szenen/telefon.webp";
  if (/begr|vorstell|person|kennenlern|name/.test(text)) return "/szenen/vorstellen.webp";
  return "/szenen/kurs.webp";
}

// Two speakers need two names. Lessons that do not name their people get a
// pair from this list, picked by the lesson itself so the same lesson always
// shows the same two people.
const NAMEN_PAARE: { A: string; B: string }[] = [
  { A: "Lena", B: "Karim" },
  { A: "Sara", B: "Jonas" },
  { A: "Mia", B: "Omar" },
  { A: "Nour", B: "Felix" },
  { A: "Hana", B: "David" },
  { A: "Yara", B: "Tobias" },
  { A: "Mona", B: "Lukas" },
  { A: "Rania", B: "Jan" },
];

function namenFuer(lektion: { slug: string; personen?: { A?: string; B?: string } }) {
  if (lektion.personen?.A && lektion.personen?.B) return { A: lektion.personen.A, B: lektion.personen.B };
  let h = 0;
  for (let i = 0; i < lektion.slug.length; i++) h = (h * 31 + lektion.slug.charCodeAt(i)) % 9973;
  return NAMEN_PAARE[h % NAMEN_PAARE.length];
}

export function generateStaticParams() {
  // Every chapter is a page, and every old lesson keeps its page too, so a link
  // a student saved before the chapters still opens.
  return [...KURS_CHAPTERS, ...KURS_LEKTIONEN].map((lektion) => ({ slug: lektion.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  // An old lesson link opens the chapter that owns the lesson now.
  const kapitelSlug = ALT_ZU_KAPITEL[slug];
  if (kapitelSlug) redirect(`/kurs/${kapitelSlug}`);
  const lektion = lektionBySlug(slug);
  if (!lektion) return { title: "درس غير موجود" };
  const titel = `${lektion.titelAr} — درس ${lektion.nummer} في مسار المبتدئين`;
  return {
    title: titel,
    description: `${lektion.titelAr} (${lektion.titelDe}): كلمات بصوتها، حوار مترجم، القاعدة في جدول، وتمرين على كل جزء من الدرس.`,
    alternates: { canonical: `${BASE}/kurs/${lektion.slug}` },
    openGraph: { title: titel, url: `${BASE}/kurs/${lektion.slug}`, type: "article" },
  };
}

function worteVon(namen: string[]): KursWort[] {
  const out: KursWort[] = [];
  for (const name of namen) {
    const gesucht = name.toLowerCase().replace(/-$/, "");
    // A stem such as "Lieblings-" is written to be completed by the dictionary, so
    // it may match a longer word. A whole word may not: "schön" must never come
    // back as "Schönwetterphase", and "bar" never as "Bargeld".
    const treffer =
      ALL_WORTBILDER.find((item) => item.wort === name) ??
      ALL_WORTBILDER.find((item) => item.wort.toLowerCase() === gesucht) ??
      (name.endsWith("-") ? ALL_WORTBILDER.find((item) => item.wort.toLowerCase().startsWith(gesucht)) : undefined);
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


export default async function LektionPage({ params }: PageProps) {
  const { slug } = await params;
  const lektion = lektionBySlug(slug);
  if (!lektion) notFound();


  // Pronouns, numbers and weekdays read in their own order, not scattered
  // through the alphabetical list.
  const kern = ordneWoerter(worteVon(lektion.kern));
  const extra = ordneWoerter(worteVon(lektion.extra));
  const naechste = naechsteLektion(lektion);
  const stufe = lektion.id.slice(0, 2).toUpperCase();
  const vorherigeStufe = stufe === "A2" ? "A1" : stufe === "B1" ? "A2" : stufe === "B2" ? "B1" : null;
  const zusatzBeispiele = BEISPIELE_EXTRA[lektion.id] ?? {};
  const abschnitte = lektion.abschnitte.map((abschnitt, index) => ({
    ...abschnitt,
    beispiele: [...abschnitt.beispiele, ...(zusatzBeispiele[index] ?? [])],
  }));
  const levelPool = KURS_LEKTIONEN.filter((item) => item.id.startsWith(lektion.id.slice(0, 2)))
    .flatMap((item) => item.konjugation)
    .filter((verb, index, alle) => alle.findIndex((andere) => andere.verb === verb.verb) === index);
  // the lesson's own ten plus questions built from the same lesson's material:
  // the quiz draws a different ten out of this bank on every attempt
  const bedeutungen: Record<string, string> = {};
  for (const verb of [...lektion.konjugation, ...levelPool]) {
    if (bedeutungen[verb.verb]) continue;
    const basis = verb.verb.replace(/^sich\s+/, "").toLowerCase();
    const karte = ALL_WORTBILDER.find((item) => item.wort.toLowerCase() === basis);
    bedeutungen[verb.verb] = karte?.arabisch ?? VERB_AR[verb.verb] ?? VERB_AR[basis] ?? "";
  }
  // Each part of the lesson is practised where it is taught, and the general
  // exercise at the end draws a fixed share from every part except the dialogue:
  // a line of dialogue on its own is hard to follow once the scene is gone, so
  // it is asked in the dialogue step and never in the closing exercise.
  // The videos of the chapter this lesson belongs to. Every lesson of a chapter
  // shows the same videos; a chapter without videos shows no video step at all.
  const lektionVideos = videosFor(LESSON_TO_CHAPTER[lektion.id] ?? lektion.id);
  const uebungen = uebungenFuer(lektion, kern);
  const mitKey = (fragen: typeof uebungen.wortschatz, kuerzel: string): KursFrageMitKey[] =>
    fragen.map((frage, index) => ({ ...frage, key: `${lektion.id}-${kuerzel}${index}` }));
  // Two sets out of the same bank: a part drill draws from one, the closing
  // exercise from the other, so a question asked inside a step is never asked
  // again in the exercise that closes the lesson. Each set has its own cycle,
  // so a learner meets the whole bank before anything comes back.
  const zweiSaetze = (fragen: KursFrageMitKey[]) => {
    const teil: KursFrageMitKey[] = [];
    const allgemein: KursFrageMitKey[] = [];
    fragen.forEach((frage, index) => (index % 2 === 0 ? teil : allgemein).push(frage));
    return { teil, allgemein };
  };
  const wort = zweiSaetze(mitKey(uebungen.wortschatz, "uw"));
  const grammatik = zweiSaetze(mitKey(uebungen.grammatik, "ug"));
  const konjugation = zweiSaetze(mitKey(uebungen.konjugation, "uk"));
  const bankWort = wort.allgemein;
  const bankGrammatik = grammatik.allgemein;
  const bankKonjugation = konjugation.allgemein;
  // The lesson's own dialogue questions move to the dialogue step with the ones
  // built from the same lines: the closing exercise never asks about a scene
  // the learner can no longer see.
  const bankDialog = mitKey(
    [...uebungen.dialog, ...lektion.fragen.filter((frage) => frage.typ === "dialog")],
    "ud",
  );
  // The questions the lesson already asked keep their place, once: a generated
  // question never asks again what the lesson's own list already asks.
  const gefragt = new Set(
    [...wort.teil, ...wort.allgemein, ...grammatik.teil, ...grammatik.allgemein, ...konjugation.teil, ...konjugation.allgemein].map(
      (frage) => frage.q.trim().toLowerCase(),
    ),
  );
  const bankLektion: KursFrageMitKey[] = [
    ...lektion.fragen.filter((frage) => frage.typ !== "dialog").map((frage, index) => ({ ...frage, key: `${lektion.id}-${index}` })),
    ...zusatzFragen(lektion, [...kern, ...extra]).map((frage, index) => ({ ...frage, key: `${lektion.id}-z${index}` })),
  ].filter((frage) => !gefragt.has(frage.q.trim().toLowerCase()));
  const bank = {
    lektion: bankLektion,
    wortschatz: bankWort,
    grammatik: bankGrammatik,
    konjugation: bankKonjugation,
    wortschatzTeil: wort.teil,
    grammatikTeil: grammatik.teil,
    konjugationTeil: konjugation.teil,
    dialog: bankDialog,
  };
  // The closing exercise mixes every part except the dialogue, and the share of
  // each is fixed, so one part can never crowd the others out of an attempt.
  // Fifty questions per attempt, the words taking the largest share. A part
  // whose bank is shorter than its share hands the rest to the words, so an
  // attempt is fifty questions wherever the chapter can carry them.
  const ZIEL = 50;
  const allgemeinMix = [
    { teil: "wortschatz" as const, titel: "المفردات", anzahl: 26 },
    { teil: "grammatik" as const, titel: "القواعد", anzahl: 10 },
    { teil: "konjugation" as const, titel: "التصريف", anzahl: 8 },
    { teil: "lektion" as const, titel: "أسئلة الدرس", anzahl: 6 },
  ].map((teil) => ({ ...teil, anzahl: Math.min(teil.anzahl, bank[teil.teil].length) }));
  const fehlend = ZIEL - allgemeinMix.reduce((summe, teil) => summe + teil.anzahl, 0);
  if (fehlend > 0) {
    allgemeinMix[0].anzahl = Math.min(allgemeinMix[0].anzahl + fehlend, bank.wortschatz.length);
  }
  const allgemeinAnzahl = allgemeinMix.reduce((summe, teil) => summe + teil.anzahl, 0);

  return (
    <main dir="rtl" className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="lesson-bar" dir="ltr">
        <Link href="/kurs" className="lesson-bar-back">
          <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
          رجوع
        </Link>
        <div className="lesson-bar-mid" dir="rtl">
          <span className="lesson-bar-num">LEKTION {lektion.nummer}</span>
          <h1 className="lesson-bar-name">{lektion.titelAr}</h1>
        </div>
        <Link href="/kurs" className="lesson-bar-path" dir="rtl">
          مسار المبتدئين
        </Link>
      </div>

      <KursGate level={stufe} vorheriges={vorherigeStufe}>
        <header className="mt-2">
          <p dir="ltr" className="text-sm text-slate-500">
            {lektion.titelDe}
          </p>
          <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-base leading-7 text-slate-700">
            <span className="font-bold">هدف الدرس: </span>
            {zielVon(lektion)}
          </p>
        </header>

        {(() => {
          const uebung = uebungFuer({ id: lektion.id, slug: lektion.slug });
          return (
            uebung.hoeren === undefined && uebung.schreiben === undefined ? null : (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {uebung.hoeren ? (<Link
                href={`/hoeren?level=${lektion.id.slice(0, 2).toUpperCase()}`}
                className="rounded-xl border border-[var(--line)] bg-[var(--icon-bg)] px-3 py-2.5 text-sm leading-6 text-[var(--green)]"
              >
                <span className="block text-xs font-bold opacity-70">استماع على نفس الموضوع</span>
                <span dir="ltr" className="block font-semibold">{uebung.hoeren.title}</span>
              </Link>) : null}
              {uebung.schreiben ? (<Link
                href={`/schreiben?level=${lektion.id.slice(0, 2).toUpperCase()}`}
                className="rounded-xl border border-[var(--line)] bg-[var(--icon-bg)] px-3 py-2.5 text-sm leading-6 text-[var(--green)]"
              >
                <span className="block text-xs font-bold opacity-70">كتابة على نفس الموضوع</span>
                <span dir="ltr" className="block font-semibold">{uebung.schreiben.title}</span>
              </Link>) : null}
            </div>
            )
          );
        })()}

        <KursUebungenProvider bank={bank}>
        <KursLektion
          lektionId={lektion.id}
          titelAr={lektion.titelAr}
          sektionen={[
            {
              id: "dialog",
              titel: "الحوار",
              zaehler: `${(lektion.dialoge ?? [{ zeilen: lektion.dialog ?? [] }]).reduce((n, teil) => n + teil.zeilen.length, 0)} جمل`,
              inhalt: (
                <div>
                  <div className="lesson-listen">
                    <span>اسمع الحوار كامل بصوتين</span>
                    <KursDialogAudio src={dialogAudio(lektion.id)} />
                  </div>
                  {(lektion.dialoge ?? [
                    {
                      titelAr: lektion.titelAr,
                      titelDe: lektion.titelDe,
                      bild: szeneFuer(lektion),
                      zeilen: lektion.dialog ?? [],
                    },
                  ]).map((teil, index, alle) => (
                    <KursDialog
                      key={index}
                      zeilen={teil.zeilen}
                      namen={namenFuer(lektion)}
                      ort={teil.titelDe}
                      bild={teil.bild}
                      nummer={alle.length > 1 ? index + 1 : 1}
                      titel={teil.titelAr}
                    />
                  ))}
                  <div className="mt-5" id="drill-dialog">
                    <TeilUebung
                      id={`${lektion.id}:dialog`}
                      mix={[{ teil: "dialog", titel: "", anzahl: 10 }]}
                      titel="تمرين الحوار"
                      hinweis="على جمل الحوار ومعانيها"
                    />
                  </div>
                </div>
              ),
            },
            ...(lektionVideos.length > 0
              ? [
                  {
                    id: "video",
                    titel: "فيديو الدرس",
                    zaehler: lektionVideos.length === 1 ? "فيديو واحد" : `${lektionVideos.length} فيديوهات`,
                    inhalt: <KursVideo videos={lektionVideos} />,
                  },
                ]
              : []),
            {
              id: "erklaerung",
              titel: "الشرح",
              zaehler: `${lektion.abschnitte.length} نقاط`,
              inhalt: (
                <div>
                  <KursErklaerung abschnitte={abschnitte} />
                  <div className="mt-5" id="drill-grammatik">
                    <TeilUebung
                      id={`${lektion.id}:grammatik`}
                      mix={[{ teil: "grammatikTeil", titel: "", anzahl: 10 }]}
                      titel="تمرين القواعد"
                      hinweis="على أمثلة القاعدة وترتيب الجملة"
                    />
                  </div>
                </div>
              ),
            },
            {
              id: "konjugation",
              titel: "التصريف",
              zaehler: `${lektion.konjugation.length} أفعال`,
              inhalt: (
                <div>
                  <KursKonjugationTabelle
                    lektionId={lektion.id}
                    eigene={lektion.konjugation}
                    pool={levelPool}
                    anzahl={4}
                    bedeutungen={bedeutungen}
                  />
                  <div className="mt-5" id="drill-konjugation">
                    <TeilUebung
                      id={`${lektion.id}:konjugation`}
                      mix={[{ teil: "konjugationTeil", titel: "", anzahl: 10 }]}
                      titel="تمرين التصريف"
                      hinweis="كل فعل من الدرس مع ضمائره الستة"
                    />
                  </div>
                </div>
              ),
            },
            {
              id: "worte",
              titel: "كلمات الدرس",
              zaehler: "",
              inhalt: (
                <div className="space-y-5">
                  {lektion.id === "a1-00" ? <A1BasisTafel /> : null}
                  <KursWoerter
                    titel={`كلمات أساسية (${kern.length})`}
                    worte={kern}
                    lektionId={lektion.id}
                    gesamt={kern.length}
                  />
                  {extra.length ? (
                    <KursWoerter
                      titel={`كلمات إضافية (${extra.length})`}
                      worte={extra}
                      lektionId={lektion.id}
                      gesamt={0}
                      einklappbar
                    />
                  ) : null}
                  <div id="drill-wortschatz">
                  <TeilUebung
                    id={`${lektion.id}:wortschatz`}
                    mix={[{ teil: "wortschatzTeil", titel: "", anzahl: 10 }]}
                    titel="تمرين المفردات"
                    hinweis="على كلمات هذا الدرس: المعنى والأداة والجمع"
                  />
                  </div>
                </div>
              ),
            },
            {
              id: "uebung",
              titel: "التمرين",
              zaehler: `${allgemeinAnzahl} سؤالًا`,
              inhalt: (
                <TeilUebung
                  id={lektion.id}
                  mix={allgemeinMix}
                  fortschritt={lektion.id}
                  naechsterSlug={naechste?.slug}
                  naechsterTitel={naechste ? `${naechste.nummer}. ${naechste.titelAr}` : undefined}
                />
              ),
            },
          ]}
        />
        </KursUebungenProvider>
      </KursGate>
    </main>
  );
}
