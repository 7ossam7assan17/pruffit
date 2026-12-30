"use client";

import { useEffect, useRef, useState } from "react";
import type { Wochenpruefung } from "@/lib/wochenpruefung";

const SCHLUESSEL = "pruffit.wochenpruefung.v1";
type Versuch = { woche: string; punkte: number; zeit: number };

function versuche(): Versuch[] {
  try {
    return JSON.parse(window.localStorage.getItem(SCHLUESSEL) ?? "[]") as Versuch[];
  } catch {
    return [];
  }
}

export default function WochenClient({ pruefung }: { pruefung: Wochenpruefung }) {
  const [start, setStart] = useState(false);
  const [index, setIndex] = useState(0);
  const [antworten, setAntworten] = useState<Record<string, number>>({});
  const [rest, setRest] = useState(20 * 60);
  const [fertig, setFertig] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gespeichert, setGespeichert] = useState(false);
  const [rang, setRang] = useState<{ platz: number; von: number } | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const frage = pruefung.fragen[index];
  // The passage and the recording are sent once per part, so a question that
  // follows reuses the one shown for the first question of its part.
  const teilText = (() => {
    for (let i = index; i >= 0; i -= 1) {
      const f = pruefung.fragen[i];
      if (f.teilId === frage.teilId && f.text) return f.text;
    }
    return undefined;
  })();
  const teilAudio = (() => {
    for (let i = index; i >= 0; i -= 1) {
      const f = pruefung.fragen[i];
      if (f.teilId === frage.teilId && f.audio) return f.audio;
    }
    return undefined;
  })();
  const beantwortet = Object.keys(antworten).length;
  const punkte = pruefung.fragen.filter((f) => antworten[f.id] === f.correct).length;

  useEffect(() => {
    if (!start || fertig) return;
    const t = window.setInterval(() => setRest((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => window.clearInterval(t);
  }, [start, fertig]);

  useEffect(() => {
    if (rest === 0 && start && !fertig) abschliessen();
  }, [rest]);

  const abschliessen = async () => {
    setFertig(true);
    const meine = pruefung.fragen.filter((f) => antworten[f.id] === f.correct).length;

    // The real ranking lives on the server. When it cannot be reached the paper
    // still scores, and the rank falls back to the attempts kept on this phone.
    try {
      await fetch("/api/wochenpruefung", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ week: pruefung.woche, score: meine }),
      });
      const antwort = await fetch(`/api/wochenpruefung?week=${encodeURIComponent(pruefung.woche)}`, {
        cache: "no-store",
      });
      if (antwort.ok) {
        const daten = (await antwort.json()) as { scores: number[] };
        const besser = daten.scores.filter((p) => p > meine).length;
        setRang({ platz: besser + 1, von: daten.scores.length });
        return;
      }
    } catch {
      // offline or blocked: fall through to the local count
    }

    const alle = [...versuche(), { woche: pruefung.woche, punkte: meine, zeit: Date.now() }];
    try {
      window.localStorage.setItem(SCHLUESSEL, JSON.stringify(alle));
    } catch {
      // storage may be full or blocked; the score still shows
    }
    const woche = alle.filter((v) => v.woche === pruefung.woche);
    const besser = woche.filter((v) => v.punkte > meine).length;
    setRang({ platz: besser + 1, von: woche.length });
  };

  const uhr = `${String(Math.floor(rest / 60)).padStart(2, "0")}:${String(rest % 60).padStart(2, "0")}`;

  if (!start) {
    return (
      <div className="space-y-3">
        <div className="app-card app-pad">
          <p className="text-base font-extrabold text-[var(--ink)]">امتحان الأسبوع</p>
          <p className="mt-1 text-xs text-[var(--muted)]">B1 · ٢٥ سؤال · ٢٠ دقيقة · مجاني بدون تسجيل</p>
          <p className="mt-2 text-sm leading-7 text-[var(--ink)]">
            نفس الامتحان لكل الناس، بيتغيّر كل يوم اثنين. في الآخر بتشوف درجتك وترتيبك.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setStart(true);
            setRest(20 * 60);
          }}
          className="w-full rounded-2xl bg-[var(--green-deep)] px-4 py-3 text-sm font-bold text-white"
        >
          ابدأ
        </button>
      </div>
    );
  }

  if (fertig) {
    return (
      <div className="space-y-3">
        <div className="app-card app-pad text-center">
          <p className="text-sm font-bold text-[var(--ink)]">نتيجتك</p>
          <p className="mt-1 text-4xl font-extrabold text-[var(--green)]">{punkte}/{pruefung.fragen.length}</p>
          {rang ? (
            <p className="mt-2 text-sm font-bold text-[var(--ink)]">
              ترتيبك {rang.platz} من {rang.von}
            </p>
          ) : null}
          <p className="mt-1 text-xs text-[var(--muted)]">{pruefung.woche}</p>
        </div>

        {!gespeichert ? (
          <div className="app-card app-pad">
            <p className="text-sm font-bold text-[var(--ink)]">تحليل أخطائك</p>
            <p className="mt-1 text-xs leading-6 text-[var(--muted)]">سيب اسمك وإيميلك ونبعتلك تحليل الغلطات.</p>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="الاسم"
              className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2 text-sm"
            />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="الإيميل"
              dir="ltr"
              className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2 text-sm"
            />
            <button
              type="button"
              disabled={!name.trim() || !email.includes("@")}
              onClick={() => {
                void fetch("/api/wochenpruefung", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ week: pruefung.woche, score: punkte, name, email }),
                }).catch(() => undefined);
                try {
                  window.localStorage.setItem(
                    "pruffit.wochenpruefung.kontakt",
                    JSON.stringify({ name, email, woche: pruefung.woche, punkte }),
                  );
                } catch {
                  // nothing to do if storage is blocked
                }
                setGespeichert(true);
              }}
              className="mt-2 w-full rounded-2xl bg-[var(--green-deep)] px-4 py-3 text-sm font-bold text-white disabled:opacity-40"
            >
              ابعتلي التحليل
            </button>
          </div>
        ) : (
          <div className="app-card app-pad">
            <p className="text-sm font-bold text-[var(--green)]">وصلنا بياناتك</p>
            <p className="mt-1 text-xs leading-6 text-[var(--muted)]">التحليل بيتبعت بعد ما تخلص الامتحان.</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold text-[var(--muted)]">{frage.teil}</span>
        <span className="font-bold tabular-nums text-[var(--green)]">{uhr}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--line)]">
        <div className="h-full rounded-full bg-[var(--green-deep)]" style={{ width: `${((index + 1) / pruefung.fragen.length) * 100}%` }} />
      </div>

      {teilText ? (
        <div className="app-card app-pad">
          <p className="mb-1 text-[11px] font-bold text-[var(--muted)]">النص</p>
          <p dir="ltr" className="whitespace-pre-line text-sm leading-8 text-[var(--ink)]">{teilText}</p>
        </div>
      ) : null}

      {teilAudio ? (
        <div className="app-card app-pad">
          <p className="mb-1 text-[11px] font-bold text-[var(--muted)]">التسجيل</p>
          <button
            type="button"
            onClick={() => {
              const el = audioRef.current;
              if (el) void el.play();
            }}
            className="rounded-full bg-[var(--icon-bg)] px-3 py-2 text-xs font-bold text-[var(--green)]"
          >
            شغّل التسجيل
          </button>
          <audio ref={audioRef} src={teilAudio} preload="none" />
        </div>
      ) : null}

      <div className="app-card app-pad border-t-4 border-t-[var(--green)]">
        <p className="mb-1 text-[11px] font-bold text-[var(--muted)]">السؤال {index + 1}</p>
        <p dir="ltr" className="text-sm font-semibold leading-7 text-[var(--ink)]">{frage.frage}</p>
        <div className="mt-2 space-y-1.5">
          {frage.options.map((opt, i) => (
            <button
              key={opt}
              type="button"
              onClick={() => setAntworten((a) => ({ ...a, [frage.id]: i }))}
              className={[
                "block w-full rounded-xl border px-3 py-2 text-start text-xs font-semibold",
                antworten[frage.id] === i ? "border-[var(--ink)] bg-[var(--icon-bg)] text-[var(--ink)]" : "border-[var(--line)] text-[var(--ink)]",
              ].join(" ")}
            >
              <bdi dir="ltr">{opt}</bdi>
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="flex-1 rounded-2xl border border-[var(--line)] px-4 py-3 text-sm font-bold text-[var(--ink)] disabled:opacity-40"
        >
          السابق
        </button>
        {index + 1 < pruefung.fragen.length ? (
          <button
            type="button"
            onClick={() => setIndex((i) => i + 1)}
            className="flex-1 rounded-2xl bg-[var(--green-deep)] px-4 py-3 text-sm font-bold text-white"
          >
            التالي
          </button>
        ) : (
          <button
            type="button"
            onClick={abschliessen}
            className="flex-1 rounded-2xl bg-[var(--green-deep)] px-4 py-3 text-sm font-bold text-white"
          >
            سلّم
          </button>
        )}
      </div>
      <p className="text-center text-[11px] text-[var(--muted)]">{beantwortet} من {pruefung.fragen.length} اتجاوب</p>
    </div>
  );
}
