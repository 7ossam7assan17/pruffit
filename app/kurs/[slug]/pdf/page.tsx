import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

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
    description: `فصل ${lektion.nummer} من ${lektion.titelAr}: المفردات الأساسية والحوار والتصريف والقواعد في ورقة تُطبع أو تُحفظ PDF.`,
    alternates: { canonical: `https://pruffit.vercel.app/kurs/${lektion.slug}/pdf` },
    robots: { index: false, follow: true },
  };
}

// A page of the sheet is a fixed A4 box: the head, the foot and the watermark
// belong to the page itself, so the browser cannot push them onto the next sheet
// or leave them off. The blocks are packed by an estimated height in millimetres
// rather than by a count, because a question and a word are not the same size.
const PAGE_HEIGHT_MM = 225;

interface Block {
  mm: number;
  node: ReactNode;
}

function pack(blocks: Block[]): Block[][] {
  const pages: Block[][] = [];
  let current: Block[] = [];
  let used = 0;
  for (const block of blocks) {
    if (used + block.mm > PAGE_HEIGHT_MM && current.length > 0) {
      pages.push(current);
      current = [];
      used = 0;
    }
    current.push(block);
    used += block.mm;
  }
  if (current.length > 0) pages.push(current);
  return pages;
}

export default async function KapitelPdfPage({ params }: PageProps) {
  const { slug } = await params;
  const lektion = lektionBySlug(slug);
  if (!lektion) notFound();

  const stufe = lektion.id.slice(0, 2).toUpperCase();
  const namen = namenFuer(lektion);
  const kern = ordneWoerter(worteVon(lektion.kern));
  const zusatz = BEISPIELE_EXTRA[lektion.id] ?? {};
  const abschnitte = lektion.abschnitte.map((abschnitt, index) => ({
    ...abschnitt,
    beispiele: [...abschnitt.beispiele, ...(zusatz[index] ?? [])],
  }));
  const teile =
    lektion.dialoge && lektion.dialoge.length > 0
      ? lektion.dialoge
      : [{ titelDe: lektion.titelDe, titelAr: lektion.titelAr, bild: "", zeilen: lektion.dialog ?? [] }];

  const blocks: Block[] = [];

  blocks.push({
    mm: 22,
    node: <p className="pdf-goal">هدف الدرس: {zielVon(lektion)}</p>,
  });

  if (kern.length > 0) {
    blocks.push({
      mm: 12,
      node: <h2 className="pdf-sec-h">المفردات الأساسية</h2>,
    });
    // Two words share a line, so a word costs about half its own height.
    for (const wort of kern) {
      blocks.push({
        mm: 9,
        node: (
          <li className="pdf-wort-item">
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
        ),
      });
    }
  }

  teile.forEach((teil, index) => {
    if (teil.zeilen.length === 0) return;
    blocks.push({
      mm: 16 + teil.zeilen.length * 17,
      node: (
        <>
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
        </>
      ),
    });
  });

  if (lektion.konjugation.length > 0) {
    blocks.push({
      mm: 20 + lektion.konjugation.length * 10,
      node: (
        <>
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
        </>
      ),
    });
  }

  abschnitte.forEach((abschnitt, index) => {
    blocks.push({
      mm: 18 + abschnitt.beispiele.length * 10,
      node: (
        <div className="pdf-regel">
          {index === 0 ? <h2 className="pdf-sec-h">القواعد</h2> : null}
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
      ),
    });
  });

  lektion.fragen.forEach((frage, index) => {
    blocks.push({
      mm: 40,
      node: (
        <div className="pdf-frage">
          {index === 0 ? <h2 className="pdf-sec-h">أسئلة الفصل</h2> : null}
          <p dir="auto" className="pdf-frage-t">
            {index + 1}. {frage.q}
          </p>
          <ul className="pdf-optionen">
            {frage.options.map((option, optionIndex) => (
              <li key={optionIndex}>
                <span className="pdf-option-l">{String.fromCharCode(65 + optionIndex)}</span>
                <span dir="auto">{option}</span>
              </li>
            ))}
          </ul>
        </div>
      ),
    });
  });

  if (lektion.fragen.length > 0) {
    blocks.push({
      mm: 18,
      node: (
        <p className="pdf-loesungen">
          <span className="pdf-loesungen-t">مفاتيح الإجابات:</span>{" "}
          <span dir="ltr">
            {lektion.fragen
              .map((frage, index) => `${index + 1}: ${String.fromCharCode(65 + frage.correct)}`)
              .join(" · ")}
          </span>
        </p>
      ),
    });
  }

  const pages = pack(blocks);

  return (
    <main dir="rtl" className="pdf-page">
      <div className="pdf-bar">
        <Link href={`/kurs/${lektion.slug}`} className="pdf-back">
          رجوع إلى الدرس
        </Link>
        <span className="pdf-bar-note">اختر «حفظ كـ PDF» في نافذة الطباعة</span>
        <DruckKnopf />
      </div>

      <div className="pdf-sheet">
        {pages.map((page, pageIndex) => (
          <article className="pdf-seite" data-mm={page.reduce((n, b) => n + b.mm, 0)} key={pageIndex}>
            <div className="pdf-ruecken" aria-hidden="true" />
            <div className="pdf-wasserzeichen" aria-hidden="true">
              PrüFit
            </div>

            <header className="pdf-kopf">
              <div className="pdf-kopf-links">
                <span className="pdf-stufe">{stufe}</span>
                <span className="pdf-marke">PrüFit</span>
              </div>
              <div className="pdf-kopf-rechts">
                <span className="pdf-folge">FOLGE {String(lektion.nummer).padStart(2, "0")}</span>
                <span className="pdf-kopf-ar">{lektion.titelAr}</span>
                <span dir="ltr" className="pdf-kopf-de">
                  {lektion.titelDe}
                </span>
                <span className="pdf-kopf-strich" aria-hidden="true" />
              </div>
            </header>

            <div className="pdf-inhalt">
              {pageIndex === 0 ? (
                <p className="pdf-kicker">
                  {pfadName(stufe)} · الفصل {lektion.nummer}
                </p>
              ) : null}
              {page.some((block) => (block.node as { type?: unknown })?.type) ? null : null}
              {renderBlocks(page)}
            </div>

            <footer className="pdf-fuss">
              <span className="pdf-fuss-marke">PrüFit</span>
              <span className="pdf-fuss-note">منصة تدريب مستقلة، غير تابعة لمعهد جوته.</span>
              <span className="pdf-fuss-kapitel">
                صفحة {pageIndex + 1} من {pages.length}
              </span>
            </footer>
          </article>
        ))}
      </div>
    </main>
  );
}

function renderBlocks(page: Block[]): ReactNode {
  // Words are one list on the page, so their items are wrapped in it here
  // instead of each item carrying its own <ul>.
  const out: ReactNode[] = [];
  let words: ReactNode[] = [];
  page.forEach((block, index) => {
    const node = block.node as { props?: { className?: string } };
    const isWord = node?.props?.className === "pdf-wort-item";
    if (isWord) {
      words.push(block.node);
      return;
    }
    if (words.length > 0) {
      out.push(
        <ul className="pdf-worte" key={`w-${index}`}>
          {words}
        </ul>,
      );
      words = [];
    }
    out.push(<div key={`b-${index}`}>{block.node}</div>);
  });
  if (words.length > 0) {
    out.push(
      <ul className="pdf-worte" key="w-last">
        {words}
      </ul>,
    );
  }
  return out;
}
