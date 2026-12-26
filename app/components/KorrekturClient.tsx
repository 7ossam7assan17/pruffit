"use client";

import { useState } from "react";

// A B1 writing task and another student's answer. Both are built from the
// template layer, so they change with the profile and need no model call.
const AUFGABE =
  "Ihre Freundin Sara hat Ihnen geschrieben: «Ich ziehe nächsten Monat nach Benha. Kannst du mir helfen?» Antworten Sie: Bedanken Sie sich, fragen Sie nach dem Datum und schlagen Sie einen Termin vor.";
const ANTWORT =
  "Liebe Sara, vielen Dank für deine Nachricht. Ich freue mich sehr, dass du nach Benha ziehst. Wann genau kommst du an? Ich habe am Wochenende Zeit und kann dir helfen. Letzte Woche ich habe schon eine Wohnung für dich gesucht. Sag mir bitte Bescheid, ob du mit dem Zug oder mit der Bus kommst. Viele Grüße, Hossam";

const KRITERIEN = [
  { key: "erfuellung", name: "Erfüllung", ar: "استيفاء المطلوب", max: 4 },
  { key: "kohaerenz", name: "Kohärenz", ar: "ترابط النص", max: 4 },
  { key: "wortschatz", name: "Wortschatz", ar: "المفردات", max: 4 },
  { key: "strukturen", name: "Strukturen", ar: "التراكيب", max: 4 },
] as const;

const ECHT = { erfuellung: 3, kohaerenz: 3, wortschatz: 3, strukturen: 1 };
const FEHLER = ["Letzte Woche ich habe", "mit der Bus"];

export default function KorrekturClient() {
  const [punkte, setPunkte] = useState<Record<string, number>>({});
  const [markiert, setMarkiert] = useState<string[]>([]);
  const [gezeigt, setGezeigt] = useState(false);

  const vergeben = KRITERIEN.reduce((s, k) => s + (punkte[k.key] ?? 0), 0);
  const maximum = KRITERIEN.reduce((s, k) => s + k.max, 0);
  const echt = KRITERIEN.reduce((s, k) => s + ECHT[k.key], 0);
  const bereit = KRITERIEN.every((k) => punkte[k.key] !== undefined);

  return (
    <div className="space-y-3">
      <div>
        <p className="text-base font-extrabold text-[var(--ink)]">صحّح إجابة طالب</p>
        <p className="text-xs text-[var(--muted)]">B1 · Schreiben · Teil 1 · ٤ معايير</p>
      </div>

      <div className="app-card app-pad">
        <p className="text-[11px] font-bold text-[var(--muted)]">المهمة</p>
        <p dir="ltr" className="mt-1 text-xs leading-6 text-[var(--ink)]">{AUFGABE}</p>
      </div>

      <div className="app-card app-pad">
        <p className="text-[11px] font-bold text-[var(--muted)]">إجابة الطالب — اضغط على الكلمة الغلط</p>
        <p dir="ltr" className="mt-1 flex flex-wrap gap-x-1 gap-y-0.5 text-sm leading-7 text-[var(--ink)]">
          {ANTWORT.split(" ").map((wort, i) => {
            const key = `${i}`;
            const aktiv = markiert.includes(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() =>
                  setMarkiert((m) => (m.includes(key) ? m.filter((x) => x !== key) : [...m, key]))
                }
                className={aktiv ? "rounded bg-red-100 px-1 text-red-800 underline decoration-red-500" : ""}
              >
                {wort}
              </button>
            );
          })}
        </p>
        {gezeigt ? (
          <p className="mt-2 text-[11px] leading-6 text-[var(--muted)]">
            الأخطاء الحقيقية: <bdi dir="ltr">Letzte Woche ich habe</bdi> (ترتيب الجملة) ·{" "}
            <bdi dir="ltr">mit der Bus</bdi> (Dativ: mit dem Bus)
          </p>
        ) : null}
      </div>

      <div className="app-card app-pad">
        <p className="text-[11px] font-bold text-[var(--muted)]">تقييمك على معايير جوته</p>
        <div className="mt-2 space-y-2">
          {KRITERIEN.map((k) => (
            <div key={k.key} className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--ink)]">
                <bdi dir="ltr">{k.name}</bdi> · {k.ar}
              </span>
              <div className="flex gap-1">
                {Array.from({ length: k.max + 1 }).map((_, n) => (
                  <button
                    key={n}
                    type="button"
                    disabled={gezeigt}
                    onClick={() => setPunkte((p) => ({ ...p, [k.key]: n }))}
                    className={[
                      "h-7 w-7 rounded-lg text-[11px] font-bold",
                      punkte[k.key] === n ? "bg-[var(--ink)] text-[var(--paper)]" : "bg-[var(--line)] text-[var(--ink)]",
                      gezeigt && ECHT[k.key] === n ? "outline outline-2 outline-emerald-500" : "",
                    ].join(" ")}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {!gezeigt ? (
        <button
          type="button"
          disabled={!bereit}
          onClick={() => setGezeigt(true)}
          className="w-full rounded-2xl bg-[var(--ink)] px-4 py-3 text-sm font-bold text-[var(--paper)] disabled:opacity-40"
        >
          شوف تقييم الممتحن
        </button>
      ) : (
        <div className="app-card app-pad">
          <p className="text-sm font-bold text-[var(--ink)]">
            انت: {vergeben}/{maximum} · الممتحن: {echt}/{maximum}
          </p>
          <p className="mt-1 text-xs leading-6 text-[var(--muted)]">
            {vergeben > echt
              ? "قيّمت أعلى من الممتحن. الفرق الأكبر في Strukturen: ترتيب الجملة وحالة الجر."
              : vergeben < echt
                ? "قيّمت أقل من الممتحن."
                : "تقييمك مطابق للممتحن."}
          </p>
          <p className="mt-2 text-xs leading-6 text-[var(--green)]">بكرة: تمرين على Strukturen — ترتيب الجملة بعد ظرف الزمن.</p>
        </div>
      )}
    </div>
  );
}
