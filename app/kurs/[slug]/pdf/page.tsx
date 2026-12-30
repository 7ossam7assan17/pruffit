import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BEISPIELE_EXTRA } from "@/lib/kurs-beispiele-extra";
import { lektionBySlug, zielVon } from "@/lib/kurs";
import { namenFuer } from "@/lib/kurs-namen";
import { worteVon } from "@/lib/kurs-woerter";
import { pfadName } from "@/lib/levels";
import { ordneWoerter } from "@/lib/wort-reihenfolge";

import DruckKnopf from "./DruckKnopf";

// The sheet is rendered on request: every chapter is already in the bundle, and
// prerendering a hundred sheets at build time buys nothing.
export const instant = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const lektion = lektionBySlug(slug);
  if (!lektion) return { title: "الفصل غير موجود | PrüFit" };
  return {
    title: `${lektion.titelAr} — نسخة للطباعة | PrüFit`,
    description: `فصل ${lektion.nummer} من ${lektion.titelAr}: المفردات والحوار والتصريف والقواعد في ورقة واحدة تُطبع أو تُحفظ PDF.`,
    alternates: { canonical: `https://pruffit.vercel.app/kurs/${lektion.slug}/pdf` },
    robots: { index: false, follow: true },
  };
}

// One chapter on one sheet: the words, the dialogue, the conjugations, the
// grammar points and the questions, in the order the lesson teaches them. The
// sheet is printed by the browser, so it carries the notebook's own paper and
// ink instead of a second design.
export default async function KapitelPdfPage({ params }: PageProps) {
  const { slug } = await params;
  const lektion = lektionBySlug(slug);
  if (!lektion) notFound();

  const stufe = lektion.id.slice(0, 2).toUpperCase();
  const namen = namenFuer(lektion);
  const kern = ordneWoerter(worteVon(lektion.kern));
  const extra = ordneWoerter(worteVon(lektion.extra));
  const zusatz = BEISPIELE_EXTRA[lektion.id] ?? {};
  const abschnitte = lektion.abschnitte.map((abschnitt, index) => ({
    ...abschnitt,
    beispiele: [...abschnitt.beispiele, ...(zusatz[index] ?? [])],
  }));
  const teile =
    lektion.dialoge && lektion.dialoge.length > 0
      ? lektion.dialoge
      : [{ titelDe: lektion.titelDe, titelAr: lektion.titelAr, bild: "", zeilen: lektion.dialog ?? [] }];

  return (
    <main dir="rtl" className="pdf-page">
      <div className="pdf-bar">
        <Link href={`/kurs/${lektion.slug}`} className="pdf-back">
          رجوع إلى الدرس
        </Link>
        <span className="pdf-bar-note">اختر «حفظ كـ PDF» في نافذة الطباعة</span>
        <DruckKnopf />
      </div>

      <article className="pdf-sheet">
        <header className="pdf-head">
          <p className="pdf-kicker">
            {pfadName(stufe)} · الفصل {lektion.nummer}
          </p>
          <h1 className="pdf-title">{lektion.titelAr}</h1>
          <p className="pdf-titelde" dir="ltr">
            {lektion.titelDe}
          </p>
          <p className="pdf-goal">هدف الدرس: {zielVon(lektion)}</p>
        </header>

        {kern.length + extra.length > 0 ? (
          <section className="pdf-sec">
            <h2 className="pdf-sec-h">المفردات</h2>
            <ul className="pdf-worte">
              {[...kern, ...extra].map((wort) => (
                <li key={wort.id} className="pdf-wort-item">
                  <span dir="ltr" className="pdf-wort">
                    {wort.artikel ? `${wort.artikel} ` : ""}
                    {wort.wort}
                    {wort.plural && wort.plural !== "-" && wort.plural !== "—" ? (
                      <span className="pdf-pl"> · {wort.plural}</span>
                    ) : null}
                  </span>
                  <span className="pdf-wort-ar">{wort.arabisch}</span>
                  <span dir="ltr" className="pdf-bsp-de">
                    {wort.beispiel}
                  </span>
                  <span className="pdf-bsp-ar">{wort.beispielAr}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {teile.map((teil, index) => (
          <section className="pdf-sec" key={`dialog-${index}`}>
            <h2 className="pdf-sec-h">
              الحوار{teile.length > 1 ? ` ${index + 1}` : ""} — <span dir="ltr">{teil.titelDe}</span>
            </h2>
            <ol className="pdf-dialog">
              {teil.zeilen.map((zeile, zeilenIndex) => (
                <li key={zeilenIndex} className={`pdf-zeile pdf-${zeile.speaker.toLowerCase()}`}>
                  <span className="pdf-sp">{namen[zeile.speaker]}</span>
                  <span dir="ltr" className="pdf-zeile-de">
                    {zeile.de}
                  </span>
                  <span className="pdf-zeile-ar">{zeile.ar}</span>
                </li>
              ))}
            </ol>
          </section>
        ))}

        {lektion.konjugation.length > 0 ? (
          <section className="pdf-sec">
            <h2 className="pdf-sec-h">التصريف</h2>
            <table className="pdf-tbl pdf-konj">
              <thead>
                <tr>
                  <th>الفعل</th>
                  <th>ich</th>
                  <th>du</th>
                  <th>er / sie / es</th>
                  <th>wir</th>
                  <th>ihr</th>
                  <th>sie / Sie</th>
                </tr>
              </thead>
              <tbody>
                {lektion.konjugation.map((verb) => (
                  <tr key={verb.verb}>
                    <td dir="ltr" className="pdf-verb">
                      {verb.verb}
                    </td>
                    <td dir="ltr">{verb.ich}</td>
                    <td dir="ltr">{verb.du}</td>
                    <td dir="ltr">{verb.er}</td>
                    <td dir="ltr">{verb.wir}</td>
                    <td dir="ltr">{verb.ihr}</td>
                    <td dir="ltr">{verb.sie}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ) : null}

        {abschnitte.length > 0 ? (
          <section className="pdf-sec">
            <h2 className="pdf-sec-h">القواعد</h2>
            {abschnitte.map((abschnitt, index) => (
              <div className="pdf-regel" key={`regel-${index}`}>
                <p className="pdf-regel-t">{abschnitt.punktAr}</p>
                <ul className="pdf-beispiele">
                  {abschnitt.beispiele.map((beispiel, beispielIndex) => (
                    <li key={beispielIndex}>
                      <span dir="ltr" className="pdf-bsp-de">
                        {beispiel.de}
                      </span>
                      <span className="pdf-bsp-ar">{beispiel.ar}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ) : null}

        {lektion.fragen.length > 0 ? (
          <section className="pdf-sec">
            <h2 className="pdf-sec-h">أسئلة الفصل</h2>
            <ol className="pdf-fragen">
              {lektion.fragen.map((frage, index) => (
                <li key={index} className="pdf-frage">
                  <p dir="auto" className="pdf-frage-t">
                    {frage.q}
                  </p>
                  <ul className="pdf-optionen">
                    {frage.options.map((option, optionIndex) => (
                      <li key={optionIndex}>
                        <span className="pdf-option-l">{String.fromCharCode(65 + optionIndex)}</span>
                        <span dir="auto">{option}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <p className="pdf-loesungen">
              <span className="pdf-loesungen-t">مفاتيح الإجابات:</span>{" "}
              <span dir="ltr">
                {lektion.fragen
                  .map((frage, index) => `${index + 1}: ${String.fromCharCode(65 + frage.correct)}`)
                  .join(" · ")}
              </span>
            </p>
          </section>
        ) : null}

        <footer className="pdf-foot">
          <span>PrüFit</span>
          <span>منصة تدريب مستقلة، غير تابعة لمعهد جوته.</span>
        </footer>
      </article>
    </main>
  );
}
