import type { Metadata } from "next";
import Image from "next/image";
import fs from "node:fs";
import path from "node:path";

import { emojiFor } from "@/lib/wort-emoji";
import { fluent3dSrc } from "@/lib/fluent3d";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ALL_WORTBILDER, THEMEN, type Wortbild, hatPlural } from "@/lib/wortbilder-data";
import { wordSlug } from "@/lib/word-slug";
import Aussprache from "@/app/components/Aussprache";
import WordAudio from "./WordAudio";
import AudioButton from "@/app/components/AudioButton";

const BASE = "https://pruffit.vercel.app";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function fullWord(wort: Wortbild): string {
  return `${wort.artikel ? `${wort.artikel} ` : ""}${wort.wort}`;
}

function topicName(id: Wortbild["thema"]): string {
  return THEMEN.find((item) => item.id === id)?.de ?? id;
}

// Every word page is a real page: the word, its forms, the meaning, the example
// with its translation, the picture and the pronunciation clip.
function bySlug(slug: string): { wort: Wortbild; topicWords: Wortbild[]; index: number } | null {
  const wort = ALL_WORTBILDER.find((item) => wordSlug(item.wort) === slug);
  if (!wort) return null;
  const topicWords = ALL_WORTBILDER.filter((item) => item.thema === wort.thema);
  return { wort, topicWords, index: topicWords.findIndex((item) => item.id === wort.id) };
}

export function generateStaticParams() {
  return ALL_WORTBILDER.map((wort) => ({ slug: wordSlug(wort.wort) }));
}


export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const found = bySlug(slug);
  if (!found) return { title: "الكلمة غير موجودة" };
  const { wort } = found;
  const title = `معنى ${wort.wort} بالعربية — ${fullWord(wort)}`;
  const description = `${wort.arabisch}. ${fullWord(wort)}${
    hatPlural(wort) ? ` (الجمع: ${wort.plural})` : ""
  } — ${wort.beispiel} ${wort.beispielAr}`;
  return {
    title,
    description,
    alternates: { canonical: `${BASE}/wort/${slug}` },
    openGraph: {
      title,
      description,
      url: `${BASE}/wort/${slug}`,
      type: "article",
    },
  };
}

export default async function WortPage({ params }: PageProps) {
  const { slug } = await params;
  const found = bySlug(slug);
  if (!found) notFound();
  const { wort, topicWords, index } = found;
  const previous = index > 0 ? topicWords[index - 1] : null;
  const next = index < topicWords.length - 1 ? topicWords[index + 1] : null;
  const topic = THEMEN.find((item) => item.id === wort.thema);
  const fluent3d = fluent3dSrc(wort.icon);
  const hasDrawing = fs.existsSync(path.join(process.cwd(), "public", "wortbilder", `${wort.icon}.svg`));

  return (
    <main dir="rtl" className="mx-auto max-w-2xl px-4 py-8">
      <nav className="text-xs text-slate-500">
        <Link href="/wortbilder" className="hover:text-[var(--green)]">بطاقات الكلمات</Link>
        <span className="mx-2">·</span>
        <Link href={`/wortbilder?thema=${wort.thema}`} className="hover:text-[var(--green)]">
          {topic?.ar ?? wort.thema}
        </Link>
      </nav>

      <article className="mt-4 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              <span dir="ltr" lang="de">{fullWord(wort)}</span>
            </h1>
            <p className="mt-2 text-lg text-slate-700">{wort.arabisch}</p>
          </div>
          {(fluent3d || hasDrawing || emojiFor(wort.wort, wort.thema)) && (
          <div className="rounded-xl bg-slate-50 p-2">
            {fluent3d || hasDrawing ? (
              <Image src={fluent3d ?? `/wortbilder/${wort.icon}.svg`} alt="" width={72} height={72} unoptimized className="h-18 w-18" />
            ) : (
              // Generated words have no hand-drawn card yet: show the same emoji
              // the vocabulary grid falls back to instead of a broken image.
              <span aria-hidden className="flex h-18 w-18 items-center justify-center text-4xl">
                {emojiFor(wort.wort, wort.thema)}
              </span>
            )}
          </div>
          )}
        </div>

        <dl className="mt-4 grid gap-2 text-sm text-slate-700">
          <div className="flex flex-wrap gap-x-2">
            <dt className="text-slate-500">الأداة:</dt>
            <dd dir="ltr" lang="de">{wort.artikel ?? "—"}</dd>
          </div>
          {hatPlural(wort) && (
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-slate-500">الجمع:</dt>
              <dd dir="ltr" lang="de">{wort.plural}</dd>
            </div>
          )}
          <div className="flex flex-wrap gap-x-2">
            <dt className="text-slate-500">المستوى:</dt>
            <dd dir="ltr">{wort.niveau}</dd>
          </div>
          <div className="flex flex-wrap gap-x-2">
            <dt className="text-slate-500">الموضوع:</dt>
            <dd>{topic?.ar ?? wort.thema} ({topicName(wort.thema)})</dd>
          </div>
        </dl>

        <WordAudio text={fullWord(wort)} planKey={`wort:${slug}`} />

        <div className="mt-4">
          <Aussprache target={fullWord(wort)} labelAr="نطق الكلمة" compact planKey={`wort:${slug}`} />
        </div>

        <div className="mt-6 rounded-xl bg-slate-50 p-4">
          <p className="text-xs font-semibold text-slate-500">مثال</p>
          <div className="mt-2 flex items-start gap-2">
            <AudioButton text={wort.beispiel} label="اسمع المثال" compact />
            <p dir="ltr" lang="de" className="min-w-0 flex-1 text-right text-sm leading-6 text-slate-800">{wort.beispiel}</p>
          </div>
          <p className="mt-2 text-sm text-slate-600">{wort.beispielAr}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <Link href={`/woerterbuch?q=${encodeURIComponent(wort.wort)}`} className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:border-[var(--green)] hover:text-[var(--green)]">
            دوّر عليها في القاموس
          </Link>
          <Link href={`/wortbilder?thema=${wort.thema}`} className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:border-[var(--green)] hover:text-[var(--green)]">
            كل كلمات الموضوع
          </Link>
        </div>
      </article>

      <nav className="mt-4 flex items-center justify-between gap-4 text-sm">
        {previous ? (
          <Link href={`/wort/${wordSlug(previous.wort)}`} className="min-h-11 rounded-lg border border-slate-200 px-4 py-2 text-slate-700 hover:border-[var(--green)]">
            السابق: <span dir="ltr" lang="de">{previous.wort}</span>
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/wort/${wordSlug(next.wort)}`} className="min-h-11 rounded-lg border border-slate-200 px-4 py-2 text-slate-700 hover:border-[var(--green)]">
            التالي: <span dir="ltr" lang="de">{next.wort}</span>
          </Link>
        ) : <span />}
      </nav>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-sm font-semibold text-slate-700">كلمات تانية في نفس الموضوع</h2>
        <ul className="mt-2 flex flex-wrap gap-2 text-sm">
          {topicWords.filter((item) => item.id !== wort.id).slice(0, 12).map((item) => (
            <li key={item.id}>
              <Link href={`/wort/${wordSlug(item.wort)}`} dir="ltr" lang="de" className="min-h-11 rounded-lg bg-slate-50 px-2 py-2 text-slate-700 hover:bg-[var(--icon-bg)] hover:text-[var(--green)]">
                {item.wort}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
