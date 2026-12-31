"use client";

import { useEffect, useMemo, useState } from "react";

import { recordAnswer, skillView, weakestSkill, SKILL_AR } from "@/lib/mastery";
import { readSettings } from "@/lib/plan-settings";
import { readStoredPlacement } from "@/lib/placement";
import type { Skill } from "@/lib/mastery";
import type { HisseFrage, HisseLektion, HissePool } from "@/lib/hisse";
import { speakGermanSlow } from "@/lib/speech";


// Arabic runs right to left, so a German word inside an Arabic line needs its own
// left-to-right element; otherwise the browser reorders the whole sentence.
function Gemischt({ text, className }: { text: string; className?: string }) {
  const teile = text.split(/([A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9\-]*(?:\s+[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9\-]*)*)/g);
  return (
    <span className={className}>
      {teile.map((teil, i) =>
        /^[A-Za-zÄÖÜäöüß]/.test(teil) ? (
          <bdi key={i} dir="ltr" className="font-semibold">
            {teil}
          </bdi>
        ) : (
          <span key={i}>{teil}</span>
        ),
      )}
    </span>
  );
}

type Schritt =
  | { art: "erklaerung"; lektion: HisseLektion }
  | { art: "frage"; frage: HisseFrage; lektion: HisseLektion };

const FRAGEN_JE_HASSE = 5;

function stufeWaehlen(): string {
  // The session follows the level the student actually has: the plan he built,
  // then the level test, and only then the levels he has already finished.
  const plan = readSettings();
  if (plan?.level) return plan.level;
  const getestet = readStoredPlacement();
  if (getestet?.level) return getestet.level;
  try {
    const bestanden = JSON.parse(window.localStorage.getItem("pruffit.kurs.levels.v1") ?? "[]") as string[];
    const reihenfolge = ["A1", "A2", "B1", "B2"];
    const naechste = reihenfolge.find((stufe) => !bestanden.includes(stufe));
    return naechste ?? "B2";
  } catch {
    return "A1";
  }
}

// One session on a single screen: Frau Layl explains, asks, corrects, and the
// next question follows without a page change.
export default function StundeClient({ pool }: { pool: HissePool }) {
  const [stufe, setStufe] = useState<string>("A1");
  const [schritt, setSchritt] = useState(0);
  const [gewaehlt, setGewaehlt] = useState<number | null>(null);
  const [geprueft, setGeprueft] = useState(false);
  const [richtig, setRichtig] = useState(0);
  const [fehler, setFehler] = useState<{ frage: string; richtig: string; gewaehlt: string }[]>([]);
  const [fertig, setFertig] = useState(false);
  const [start, setStart] = useState(0);
  const [schwach, setSchwach] = useState<string | null>(null);
  const [skill, setSkill] = useState<Skill | null>(null);

  useEffect(() => {
    setStufe(stufeWaehlen());
    const schwachste = weakestSkill();
    if (schwachste) {
      setSchwach(SKILL_AR[schwachste.skill]);
      setSkill(schwachste.skill);
    }
    setStart(Date.now());
  }, []);

  const schritte = useMemo<Schritt[]>(() => {
    // A level the pool does not carry yet (C1 today) falls back to the level
    // below it, never to A1 for a student who is on B2.
    const reihen = ["A1", "A2", "B1", "B2"];
    const passend = pool[stufe]?.length ? stufe : ([...reihen].reverse().find((s) => s <= stufe && pool[s]?.length) ?? "A1");
    const lektionen = pool[passend] ?? [];
    if (lektionen.length === 0) return [];
    // The weakest skill decides what to practise: grammar and vocabulary both
    // come from the rule and its questions, so the first lesson of the level is
    // the entry point and the questions follow it.
    // The weakest skill decides where the session starts: grammar first, then
    // vocabulary, then reading, listening and writing, each on its own lesson.
    const reihenfolge: Record<Skill, number> = { grammatik: 0, wortschatz: 1, lesen: 2, hoeren: 3, schreiben: 4 };
    const stelle = skill ? reihenfolge[skill] : 0;
    // A session moves on day by day, so tomorrow is not the same lesson again.
    const tag = Math.floor(Date.now() / 86400000);
    const stelleImJahr = (stelle + tag) % lektionen.length;
    const lektion = lektionen[stelleImJahr];
    const vorher = lektionen[(stelleImJahr - 1 + lektionen.length) % lektionen.length];
    const raus: Schritt[] = [{ art: "erklaerung", lektion }];
    // One question from the lesson before, so what was learned earlier comes
    // back before anything new.
    if (vorher && vorher.id !== lektion.id && vorher.fragen.length > 0) {
      raus.push({
        art: "frage",
        frage: { ...vorher.fragen[0], thema: `مراجعة: ${vorher.titel}` },
        lektion: vorher,
      });
    }
    for (const frage of lektion.fragen.slice(0, FRAGEN_JE_HASSE - (raus.length - 1))) {
      raus.push({ art: "frage", frage, lektion });
    }
    return raus;
  }, [pool, stufe, skill]);

  const gesamt = schritte.filter((s) => s.art === "frage").length;
  const aktuell = schritte[schritt];

  if (schritte.length === 0) return null;

  if (fertig) {
    const quote = gesamt ? Math.round((richtig / gesamt) * 100) : 0;
    return (
      <div className="space-y-3">
        <div className="app-card app-pad text-center">
          <p className="text-sm font-bold text-[var(--ink)]">خلصت حصة النهاردة</p>
          <p className="mt-2 text-4xl font-extrabold text-[var(--green)]">
            {richtig} من {gesamt}
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">{quote}% صح</p>
        </div>

        {fehler.length > 0 ? (
          <div className="app-card app-pad">
            <p className="text-sm font-bold text-[var(--ink)]">أخطاؤك في الحصة</p>
            <div className="mt-2 space-y-2">
              {fehler.map((eintrag, i) => (
                <div key={i} className="rounded-xl border border-[var(--line)] px-3 py-2">
                  <p dir="ltr" className="text-xs font-semibold text-[var(--ink)]">{eintrag.frage}</p>
                  <p className="mt-1 text-xs leading-6 text-red-700">اخترت: {eintrag.gewaehlt}</p>
                  <p className="text-xs leading-6 text-emerald-700">الصح: {eintrag.richtig}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="app-card app-pad">
            <p className="text-sm leading-7 text-[var(--ink)]">مفيش ولا غلطة في الحصة دي. حصة بكرة هتكون أصعب شوية.</p>
          </div>
        )}

        <div className="app-card app-pad">
          <p className="text-sm font-bold text-[var(--ink)]">خطة بكرة</p>
          <p className="mt-1 text-xs leading-6 text-[var(--muted)]">
            {schwach
              ? `أضعف مهارة عندك دلوقتي: ${schwach}. حصة بكرة هتبدأ منها بسؤالين سخنين قبل الجديد.`
              : "لسه مفيش بيانات كفاية عن مستواك، فحصة بكرة هتكمل من نفس الدرس."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSchritt(0);
            setGewaehlt(null);
            setGeprueft(false);
            setRichtig(0);
            setFehler([]);
            setFertig(false);
            setStart(Date.now());
          }}
          className="w-full rounded-2xl bg-[var(--green-deep)] px-4 py-3 text-sm font-bold text-white"
        >
          ابدأ حصة بكرة
        </button>
      </div>
    );
  }

  if (aktuell.art === "erklaerung") {
    return (
      <div className="space-y-3">
        <div className="app-card app-pad">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--icon-bg)] text-base">🎧</span>
            <div>
              <p className="text-sm font-bold text-[var(--ink)]">فراو ليل</p>
              <p className="text-xs text-[var(--muted)]">{aktuell.lektion.titel}</p>
            </div>
          </div>
          <p className="mt-2 rounded-xl bg-[var(--icon-bg)] px-3 py-2 text-[11px] leading-6 text-[var(--green)]">
            {schwach ? `أضعف مهارة عندك: ${schwach}` : `حصة مستوى ${stufe}`}
          </p>
          <p className="mt-3 text-sm leading-8 text-[var(--ink)]">
            <Gemischt text={aktuell.lektion.regel.text} />
          </p>
          {aktuell.lektion.regel.beispielDe ? (
            <p dir="ltr" className="mt-2 rounded-xl bg-[var(--icon-bg)] px-3 py-2 text-sm font-semibold text-[var(--green)]">
              {aktuell.lektion.regel.beispielDe}
            </p>
          ) : null}
          {aktuell.lektion.regel.beispielAr ? (
            <p className="mt-1 text-xs leading-6 text-[var(--muted)]">{aktuell.lektion.regel.beispielAr}</p>
          ) : null}
        </div>

        {aktuell.lektion.woerter.length > 0 ? (
          <div className="app-card app-pad">
            <p className="text-xs font-bold text-[var(--muted)]">كلمات الحصة</p>
            <div className="mt-2 space-y-2">
              {aktuell.lektion.woerter.map((wort) => (
                <div key={wort.de} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] px-3 py-2">
                  <div>
                    <p dir="ltr" className="text-sm font-bold text-[var(--ink)]">{wort.de}</p>
                    <p className="text-xs text-[var(--muted)]">{wort.ar}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void speakGermanSlow(wort.de)}
                    className="rounded-full bg-[var(--icon-bg)] px-3 py-1.5 text-xs font-bold text-[var(--green)]"
                  >
                    استمع
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => setSchritt(1)}
          className="w-full rounded-2xl bg-[var(--green-deep)] px-4 py-3 text-sm font-bold text-white"
        >
          يلا نبدأ
        </button>
      </div>
    );
  }

  const frage = aktuell.frage;
  const nummer = schritte.slice(0, schritt + 1).filter((s) => s.art === "frage").length;
  const fortschritt = Math.round(((nummer - (geprueft ? 0 : 1)) / Math.max(1, gesamt)) * 100);

  const fehlerTyp = (): "bedeutung" | "konjugation" | "fall" | "artikel" | "wortstellung" | "sonstiges" => {
    const q = frage.q.toLowerCase();
    if (q.includes("was bedeutet") || q.includes("bedeutet")) return "bedeutung";
    if (q.includes("konjugier") || q.includes("verb")) return "konjugation";
    if (q.includes("artikel") || q.includes("der/die/das")) return "artikel";
    if (q.includes("fall") || q.includes("akkusativ") || q.includes("dativ")) return "fall";
    if (q.includes("satz") || q.includes("stellung") || q.includes("reihenfolge")) return "wortstellung";
    return "sonstiges";
  };

  const korrektur = () => {
    if (gewaehlt === null) return "";
    if (gewaehlt === frage.correct) {
      const fremd = frage.whyWrong.find((text, i) => i !== frage.correct && text);
      return fremd ? `${frage.options[frage.correct]} هي الصح. ${fremd}` : `${frage.options[frage.correct]} هي الصح.`;
    }
    const grund = frage.whyWrong[gewaehlt];
    const richtigGrund = frage.whyWrong[frage.correct];
    return [
      grund ? `${frage.options[gewaehlt]}: ${grund}` : `«${frage.options[gewaehlt]}» مش الإجابة المطلوبة هنا.`,
      `الصح: ${frage.options[frage.correct]}${richtigGrund ? ` — ${richtigGrund}` : ""}`,
    ].join(" ");
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-[var(--muted)]">
        <span>
          سؤال {nummer} من {gesamt}
        </span>
        <span>{fortschritt}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--line)]">
        <div className="h-full rounded-full bg-[var(--green-deep)]" style={{ width: `${fortschritt}%` }} />
      </div>

      <div className="app-card app-pad">
        <p className="text-sm font-bold text-[var(--ink)]">فراو ليل بتسألك</p>
        <p dir="ltr" className="mt-2 text-base font-semibold leading-8 text-[var(--ink)]">{frage.q}</p>
        <div className="mt-3 space-y-2">
          {frage.options.map((option, i) => {
            const istRichtig = geprueft && i === frage.correct;
            const istFalsch = geprueft && gewaehlt === i && i !== frage.correct;
            return (
              <button
                key={option}
                type="button"
                disabled={geprueft}
                onClick={() => setGewaehlt(i)}
                className={[
                  "flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-start text-sm",
                  istRichtig ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "",
                  istFalsch ? "border-red-400 bg-red-50 text-red-900" : "",
                  !geprueft && gewaehlt === i ? "border-[var(--ink)] bg-[var(--icon-bg)]" : "",
                  !geprueft && gewaehlt !== i ? "border-[var(--line)]" : "",
                ].join(" ")}
              >
                <span dir="ltr" className="font-semibold">{option}</span>
                {frage.optionsAr?.[i] ? <span className="text-xs text-[var(--muted)]">{frage.optionsAr[i]}</span> : null}
              </button>
            );
          })}
        </div>

        {!geprueft ? (
          <button
            type="button"
            disabled={gewaehlt === null}
            onClick={() => {
              setGeprueft(true);
              const korrekt = gewaehlt === frage.correct;
              if (korrekt) setRichtig((n) => n + 1);
              else if (gewaehlt !== null) {
                setFehler((alt) => [
                  ...alt,
                  { frage: frage.q, richtig: frage.options[frage.correct], gewaehlt: frage.options[gewaehlt] },
                ]);
              }
              recordAnswer({
                skill: skill ?? "grammatik",
                topic: frage.thema,
                correct: korrekt,
                ms: Date.now() - start,
                errorType: fehlerTyp(),
              });
              setStart(Date.now());
            }}
            className="mt-3 w-full rounded-2xl bg-[var(--green-deep)] px-4 py-3 text-sm font-bold text-white disabled:opacity-40"
          >
            تحقق
          </button>
        ) : (
          <div className="mt-3">
            <p
              className={[
                "rounded-xl px-3 py-2 text-sm font-bold",
                gewaehlt === frage.correct ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800",
              ].join(" ")}
            >
              {gewaehlt === frage.correct ? "صح ✔" : "غلط ✕"}
            </p>
            <p className="mt-2 text-sm leading-7 text-[var(--ink)]">{korrektur()}</p>
            <button
              type="button"
              onClick={() => {
                if (nummer >= gesamt) {
                  setFertig(true);
                  return;
                }
                setSchritt((n) => n + 1);
                setGewaehlt(null);
                setGeprueft(false);
              }}
              className="mt-3 w-full rounded-2xl bg-[var(--green-deep)] px-4 py-3 text-sm font-bold text-white"
            >
              السؤال اللي بعده
            </button>
          </div>
        )}
      </div>

      <p className="text-center text-[11px] text-[var(--muted)]">
        {skillView().length > 0 ? "كل إجابة تحدّث نموذج مستواك" : `الحصة من مستوى ${stufe}`}
      </p>
    </div>
  );
}
