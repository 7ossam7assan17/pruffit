"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
import { emojiFor } from "@/lib/wort-emoji";
import { fluent3dSrc } from "@/lib/fluent3d";
import Link from "next/link";

import { wordSlug } from "@/lib/word-slug";

import { THEMEN, type Thema, type Wortbild, hatPlural } from "@/lib/wortbilder-data";
import { speakGerman, unlockAudio } from "@/lib/speech";
import { consumeLimit } from "@/lib/limits";
import LimitNote from "@/app/components/LimitNote";
const STORED_THEME = "pruffit-wortbilder-theme";
const PAGE_SIZE = 36;

function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5h3L12 5v14l-5-4.5H4z" />
      <path d="M16 9a4 4 0 0 1 0 6" />
      <path d="M18.5 6.5a8 8 0 0 1 0 11" />
    </svg>
  );
}

export default function WortbilderClient({ words }: { words: Wortbild[] }) {
  const [thema, setThema] = useState<Thema | "alle">("alle");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [limitNote, setLimitNote] = useState("");

  // The clip plays from the cached audio file, exactly like the dictionary, so
  // the card still speaks with the iPhone ring switch on. The device voice is
  // only the fallback inside speakGerman.
  async function speak(key: string, text: string) {
    unlockAudio();
    setSpeaking(key);
    await speakGerman(text, () => setSpeaking((current) => (current === key ? null : current)));
  }

  function speakButton(key: string, text: string, label: string) {
    const active = speaking === key;
    return (
      <button
        type="button"
        onClick={() => void speak(key, text)}
        aria-label={label}
        title={label}
        aria-pressed={active}
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
          active ? "border-[var(--green)] bg-[var(--green-deep)] text-white" : "border-slate-300 bg-white text-slate-600 active:bg-slate-100"
        }`}
      >
        <SpeakerIcon />
      </button>
    );
  }

  useEffect(() => {
    try {
      const asked = new URLSearchParams(window.location.search).get("thema");
      const saved = window.localStorage.getItem(STORED_THEME);
      const theme = THEMEN.find((item) => item.id === (asked ?? saved));
      if (theme) setThema(theme.id);
    } catch { /* Browsing without storage still works. */ }
  }, []);

  async function selectTheme(theme: Thema | "alle") {
    // Switching to a topic counts against the daily allowance; the plain "all
    // words" list stays open.
    if (theme !== "alle" && theme !== thema) {
      const gate = await consumeLimit("wortbilder");
      if (!gate.allowed) {
        setLimitNote(gate.message ?? "");
        return;
      }
    }
    setLimitNote("");
    setThema(theme);
    setVisible(PAGE_SIZE);
    try { window.localStorage.setItem(STORED_THEME, theme); } catch { /* No storage. */ }
  }

  async function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = THEMEN.length;
    const next = event.key === "ArrowLeft" ? (index + 1) % count
      : event.key === "ArrowRight" ? (index - 1 + count) % count
      : event.key === "Home" ? 0
      : event.key === "End" ? count - 1
      : -1;
    if (next < 0) return;
    event.preventDefault();
    await selectTheme(THEMEN[next].id);
    document.getElementById(`wortbilder-tab-${THEMEN[next].id}`)?.focus();
  }

  const shown = useMemo(
    () => (thema === "alle" ? words : words.filter((wort) => wort.thema === thema)),
    [words, thema],
  );

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="min-[1025px]:hidden"><MobileMenu /></div>
            <Link href="/" className="shrink-0 text-lg font-bold text-[var(--green)]">PrüfFit</Link>
          </div>
          <div className="hidden min-[1025px]:flex items-center gap-4 text-xs font-medium text-slate-600">
            <Link href="/karten" className="hover:text-[var(--green)]">بطاقاتي</Link>
            <Link href="/start" className="hover:text-[var(--green)]">أول أسبوع</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 pt-6">
        <h1 className="text-2xl font-bold">بطاقات الكلمات بالصور</h1>
        <p className="mt-2 text-sm text-slate-600">
          <span dir="ltr" className="font-semibold">{words.length}</span> كلمة من مفردات الامتحان، مقسمة على{" "}
          <span dir="ltr">{THEMEN.length}</span> مواضيع. كل كلمة ليها معنى بالعربية وجملة ألمانية صحيحة وترجمتها.
          الصور التي تراها أُنشئت للمنصة، وليست صورًا من الإنترنت — والكلمة التي ليس لها صورة يعبر عنها
          بشكل حقيقي تظهر دون صورة إطلاقًا، بدل صورة تضللك.
        </p>

        <div className="mt-4 flex items-center justify-between gap-4">
          <h2 id="wortbilder-themes" className="font-semibold">اختر موضوعًا</h2>
          <button
            type="button"
            onClick={() => void selectTheme("alle")}
            aria-pressed={thema === "alle"}
            className={`min-h-11 rounded-xl border px-4 text-xs font-semibold ${
              thema === "alle" ? "border-[var(--green)] bg-[var(--green-deep)] text-white" : "border-slate-200 bg-white text-slate-700"
            }`}
          >
            كل الكلمات
          </button>
        </div>
        <div role="tablist" aria-labelledby="wortbilder-themes" className="mt-2 grid grid-cols-2 gap-2 min-[360px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6">
          {THEMEN.map((item, index) => (
            <button
              key={item.id}
              id={`wortbilder-tab-${item.id}`}
              type="button"
              role="tab"
              tabIndex={item.id === thema || (thema === "alle" && index === 0) ? 0 : -1}
              aria-selected={thema === item.id}
              aria-controls="wortbilder-panel"
              onClick={() => void selectTheme(item.id)}
              onKeyDown={(event) => void onTabKey(event, index)}
              className={`min-h-11 min-w-0 break-words rounded-xl border px-2 py-2 text-center text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                thema === item.id ? "border-[var(--green)] bg-[var(--green-deep)] text-white" : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              {item.ar}
              <span dir="ltr" lang="de" className="mt-2 block text-xs leading-tight font-normal opacity-85">{item.de}</span>
            </button>
          ))}
        </div>

        {limitNote ? <LimitNote text={limitNote} /> : null}

        <section
          id="wortbilder-panel"
          role={thema !== "alle" ? "tabpanel" : undefined}
          aria-labelledby={thema !== "alle" ? `wortbilder-tab-${thema}` : undefined}
          aria-label={thema === "alle" ? "كل الكلمات" : undefined}
          className="mt-4"
        >
        <div className="grid grid-cols-1 gap-4 min-[361px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {shown.slice(0, visible).map((wort) => (
            <article key={wort.id} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="rounded-xl bg-slate-50 p-2">
                <WortImage icon={wort.icon} wort={wort.wort} thema={wort.thema} />
              </div>
              <div className="mt-2 flex items-center gap-2">
                {speakButton(
                  `${wort.id}:wort`,
                  `${wort.artikel ? `${wort.artikel} ` : ""}${wort.wort}`,
                  "اسمع الكلمة",
                )}
                <p
                  dir="ltr"
                  lang="de"
                  style={{ hyphens: "auto", WebkitHyphens: "auto" } as React.CSSProperties}
                  className={`min-w-0 flex-1 break-words text-right font-bold text-slate-900 ${
                    wort.wort.length > 13 ? "text-sm leading-5" : "text-base"
                  }`}
                >
                  {wort.artikel ? `${wort.artikel} ` : ""}
                  {wort.wort}
                </p>
              </div>
              <p className="text-sm text-slate-700">{wort.arabisch}</p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-xs leading-5 text-slate-500">
                {hatPlural(wort) ? (
                  <span className="break-words">
                    الجمع: <span dir="ltr">{wort.plural}</span>
                  </span>
                ) : null}
                <span dir="ltr">{wort.niveau}</span>
                <Link href={`/wort/${wordSlug(wort.wort)}`} className="font-semibold text-[var(--green)] underline">
                  صحح نطقك
                </Link>
              </p>
              <div className="mt-2 flex items-start gap-2">
                {speakButton(`${wort.id}:satz`, wort.beispiel, "اسمع الجملة")}
                <p dir="ltr" lang="de" className="min-w-0 flex-1 text-right text-xs leading-6 text-slate-700">{wort.beispiel}</p>
              </div>
              <p className="text-xs leading-5 text-slate-500">{wort.beispielAr}</p>
            </article>
          ))}
        </div>

        {visible < shown.length && (
          <button type="button" onClick={() => setVisible(visible + PAGE_SIZE)} className="mt-4 min-h-11 rounded-xl border border-[var(--green)] px-4 text-sm font-semibold text-[var(--green)]">
            اعرض كلمات أكثر ({Math.min(visible, shown.length)} / {shown.length})
          </button>
        )}
        </section>

        <p className="mt-4 text-xs text-slate-500">
          هذه البطاقات للمراجعة السريعة. المراجعة المتباعدة على أخطائك أنت موجودة في «بطاقاتي».
        </p>
      </div>
    </main>
  );
}

// The drawing when the set has one, and an emoji that means the word when it
// does not. A card must never show a broken image.
function WortImage({ icon, wort, thema }: { icon: string; wort: string; thema: string }) {
  const [broken, setBroken] = useState(false);
  const emoji = emojiFor(wort, thema);
  if (broken || !emoji) {
    // No picture that truly means this word: the card is built from the word
    // itself, with no empty square where a picture would have been.
    if (!emoji) return null;
    return (
      <span aria-hidden="true" className="mx-auto flex h-20 w-20 items-center justify-center text-4xl">
        {emoji}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={fluent3dSrc(icon) ?? `/wortbilder/${icon}.svg`}
      alt=""
      width={80}
      height={80}
      loading="lazy"
      onError={() => setBroken(true)}
      className="mx-auto h-20 w-20"
    />
  );
}
