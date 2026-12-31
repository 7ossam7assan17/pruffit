"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { createCodes, listCodes, type CodeRow } from "@/lib/access";
import { listSupport, setSupportStatus, type SupportRow } from "@/lib/support";
import { PLANS } from "@/lib/plans";
import FoundingOfferCounter from "./FoundingOfferCounter";

// Authoring panel. The gate is the database, not this component: the row in
// public.authors is what lets a signed-in account read drafts and write at all.
// This screen only decides what to show.

type Level = "A1" | "A2" | "B1" | "B2";
type SectionKey = "lesen" | "hoeren" | "schreiben" | "sprechen";

interface ExerciseRow {
  id: string;
  level: Level;
  section: SectionKey;
  part: number;
  title: string;
  payload: Record<string, unknown>;
  published: boolean;
  position: number;
  updated_at: string;
}

const LEVELS: Level[] = ["A1", "A2", "B1", "B2"];
const SECTIONS: { key: SectionKey; label: string }[] = [
  { key: "lesen", label: "Lesen" },
  { key: "hoeren", label: "Hören" },
  { key: "schreiben", label: "Schreiben" },
  { key: "sprechen", label: "Sprechen" },
];

const TEMPLATES: Record<SectionKey, Record<string, unknown>> = {
  hoeren: {
    audioSrc: "/audio/hoeren/neu-1.mp3",
    transcript_de: "Text des Hörbeitrags …",
    items: [
      {
        question: "…?",
        options: ["Richtig", "Falsch"], optionsAr: ["صح", "خطأ"],
        correctIndex: 0,
        explanation_ar: "شرح الإجابة بالعربية.",
      },
    ],
  },
  lesen: {
    passage_de: "Text …",
    items: [
      {
        question: "…?",
        options: ["a) …", "b) …", "c) …"],
        correctIndex: 0,
        explanation_ar: "شرح الإجابة بالعربية.",
      },
    ],
  },
  schreiben: {
    task_de: "Aufgabe …",
    points: ["…", "…"],
    minWords: 80,
    model_de: "Musterlösung …",
  },
  sprechen: {
    task_de: "Aufgabe …",
    points: ["…", "…"],
    model_de: "Musterantwort …",
  },
};

function emptyDraft(): ExerciseRow {
  return {
    id: "",
    level: "B1",
    section: "hoeren",
    part: 1,
    title: "",
    payload: TEMPLATES.hoeren,
    published: false,
    position: 0,
    updated_at: "",
  };
}

export default function PanelClient() {
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [allowed, setAllowed] = useState(false);
  const [rows, setRows] = useState<ExerciseRow[]>([]);
  const [draft, setDraft] = useState<ExerciseRow>(emptyDraft);
  const [payloadText, setPayloadText] = useState(JSON.stringify(TEMPLATES.hoeren, null, 2));
  const [status, setStatus] = useState("");
  const planLabel = (id: string) => {
    const plan = PLANS.find((item) => item.id === id);
    return plan ? `${plan.nameAr} — ${plan.priceEGP} جنيه` : id;
  };

  const [codePlan, setCodePlan] = useState<string>(PLANS[0].id);
  const [codeCount, setCodeCount] = useState(5);
  const [codeDays, setCodeDays] = useState(PLANS[0].days);
  const [generated, setGenerated] = useState<string[]>([]);
  const [codeUses, setCodeUses] = useState(1);
  const [codeRows, setCodeRows] = useState<CodeRow[]>([]);
  const [copied, setCopied] = useState("");
  const [codeMessage, setCodeMessage] = useState("");
  const [views, setViews] = useState<{ path: string; count: number }[]>([]);
  const [viewsTotal, setViewsTotal] = useState(0);
  const [audioStats, setAudioStats] = useState<{ ok: number; cached: number; fail: number; quota: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<"authoring" | "support">("authoring");
  const [support, setSupport] = useState<SupportRow[]>([]);
  const [supportLoaded, setSupportLoaded] = useState(false);
  const [supportBusy, setSupportBusy] = useState("");

  useEffect(() => {
    const sb = supabase();
    if (!sb) {
      setStatus("سوبابيز غير مهيأ.");
      setReady(true);
      return;
    }
    let active = true;
    sb.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      const mail = data.session?.user.email ?? null;
      setEmail(mail);
      if (!mail) {
        setReady(true);
        return;
      }
      const { data: authorRows } = await sb.from("authors").select("email").limit(1);
      if (!active) return;
      setAllowed(Boolean(authorRows && authorRows.length > 0));
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!allowed) return;
    const sb = supabase();
    if (!sb) return;
    let active = true;
    sb.from("exercises")
      .select("id,level,section,part,title,payload,published,position,updated_at")
      .order("level")
      .order("section")
      .order("part")
      .order("position")
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setStatus(`مشكلة في التحميل: ${error.message}`);
          return;
        }
        setRows((data ?? []) as ExerciseRow[]);
      });
    return () => {
      active = false;
    };
  }, [allowed]);

  useEffect(() => {
    if (!allowed) return;
    const sb = supabase();
    if (!sb) return;
    let active = true;
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    sb.from("pageviews")
      .select("path")
      .gte("ts", since)
      .limit(5000)
      .then(({ data }) => {
        if (!active || !data) return;
        const counts = new Map<string, number>();
        for (const row of data as { path: string }[]) {
          counts.set(row.path, (counts.get(row.path) ?? 0) + 1);
        }
        setViewsTotal(data.length);
        setViews(
          [...counts.entries()]
            .map(([path, count]) => ({ path, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 8),
        );
      });
    return () => {
      active = false;
    };
  }, [allowed]);

  useEffect(() => {
    if (!allowed) return;
    const sb = supabase();
    if (!sb) return;
    let active = true;
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    sb.from("tts_events")
      .select("kind")
      .gte("ts", start.toISOString())
      .limit(5000)
      .then(({ data }) => {
        if (!active || !data) return;
        const counts = { ok: 0, cached: 0, fail: 0, quota: 0 };
        for (const row of data as { kind: keyof typeof counts }[]) {
          if (row.kind in counts) counts[row.kind] += 1;
        }
        setAudioStats(counts);
      });
    return () => {
      active = false;
    };
  }, [allowed]);

  useEffect(() => {
    if (!allowed) return;
    void listCodes().then(setCodeRows);
  }, [allowed, generated]);

  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1500);
    } catch {
      setCopied("المتصفح منع النسخ — حدد النص بإيدك.");
      window.setTimeout(() => setCopied(""), 2500);
    }
  }

  const grouped = useMemo(() => {
    const map = new Map<string, ExerciseRow[]>();
    for (const row of rows) {
      const key = `${row.level} · ${row.section}`;
      const list = map.get(key) ?? [];
      list.push(row);
      map.set(key, list);
    }
    return [...map.entries()];
  }, [rows]);

  function pick(row: ExerciseRow) {
    setDraft(row);
    setPayloadText(JSON.stringify(row.payload ?? {}, null, 2));
    setStatus("");
  }

  function startNew() {
    const fresh = emptyDraft();
    setDraft(fresh);
    setPayloadText(JSON.stringify(TEMPLATES[fresh.section], null, 2));
    setStatus("");
  }

  function setSection(section: SectionKey) {
    setDraft((d) => ({ ...d, section }));
    if (!draft.id) setPayloadText(JSON.stringify(TEMPLATES[section], null, 2));
  }

  async function save() {
    const sb = supabase();
    if (!sb) return;
    let payload: Record<string, unknown>;
    try {
      payload = JSON.parse(payloadText) as Record<string, unknown>;
    } catch {
      setStatus("المحتوى ليس JSON صحيحًا. أصلح الأقواس أولًا.");
      return;
    }
    if (!draft.title.trim()) {
      setStatus("اكتب عنوان للتمرين.");
      return;
    }
    setBusy(true);
    setStatus("");
    const body = {
      level: draft.level,
      section: draft.section,
      part: Number(draft.part) || 0,
      title: draft.title.trim(),
      payload,
      published: draft.published,
      position: Number(draft.position) || 0,
      created_by: email,
    };
    if (draft.id) {
      const { error } = await sb.from("exercises").update(body).eq("id", draft.id);
      setBusy(false);
      if (error) {
        setStatus(`لا أستطيع الحفظ: ${error.message}`);
        return;
      }
      setRows((list) => list.map((row) => (row.id === draft.id ? { ...row, ...body } as ExerciseRow : row)));
      setStatus("اتحفظ.");
      return;
    }
    const { data, error } = await sb.from("exercises").insert(body).select().single();
    setBusy(false);
    if (error) {
      setStatus(`لا أستطيع الإضافة: ${error.message}`);
      return;
    }
    setRows((list) => [...list, data as ExerciseRow]);
    setDraft(data as ExerciseRow);
    setStatus("اتضاف.");
  }

  async function remove() {
    const sb = supabase();
    if (!sb || !draft.id) return;
    if (!window.confirm("ستحذف هذا التمرين نهائيًا. متأكد؟")) return;
    setBusy(true);
    const { error } = await sb.from("exercises").delete().eq("id", draft.id);
    setBusy(false);
    if (error) {
      setStatus(`لا أستطيع الحذف: ${error.message}`);
      return;
    }
    setRows((list) => list.filter((row) => row.id !== draft.id));
    startNew();
    setStatus("اتمسح.");
  }

  useEffect(() => {
    if (tab !== "support" || !allowed) return;
    let active = true;
    void listSupport().then((rows) => {
      if (!active) return;
      setSupport(rows);
      setSupportLoaded(true);
    });
    return () => {
      active = false;
    };
  }, [tab, allowed]);

  async function toggleSupport(row: SupportRow) {
    const next = row.status === "new" ? "replied" : "new";
    setSupportBusy(row.id);
    const ok = await setSupportStatus(row.id, next);
    setSupportBusy("");
    if (!ok) {
      setStatus("لا أستطيع تغيير الحالة.");
      return;
    }
    setSupport((rows) =>
      rows.map((item) =>
        item.id === row.id
          ? { ...item, status: next, replied_at: next === "replied" ? new Date().toISOString() : null }
          : item,
      ),
    );
  }

  if (!ready) {
    return (
      <main dir="rtl" className="mx-auto max-w-3xl px-4 py-16 text-slate-500">
        نحمّل…
      </main>
    );
  }

  if (!email) {
    return (
      <main dir="rtl" className="mx-auto max-w-md px-4 py-16">
        <h1 className="text-2xl font-bold text-slate-900">لوحة التأليف</h1>
        <p className="mt-4 text-slate-600">هذه الصفحة لحساب واحد فقط. سجّل الدخول الأول.</p>
        <Link
          href="/login"
          className="mt-6 inline-flex rounded-xl bg-[var(--green-deep)] px-6 py-4 text-white hover:bg-[var(--green-lift)]"
        >
          تسجيل الدخول
        </Link>
      </main>
    );
  }

  if (!allowed) {
    return (
      <main dir="rtl" className="mx-auto max-w-md px-4 py-16">
        <h1 className="text-2xl font-bold text-slate-900">لوحة التأليف</h1>
        <p className="mt-4 text-slate-600">
          الحساب <span dir="ltr">{email}</span> مسجّل، لكنه ليس من ضمن حسابات التأليف.
        </p>
      </main>
    );
  }

  return (
    <main dir="rtl" className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">لوحة التأليف</h1>
          <p className="mt-2 text-sm text-slate-500">
            التمارين تتحفظ في قاعدة البيانات. المنشور فقط هو الذي يظهر للناس.
          </p>
        </div>
        <button
          onClick={startNew}
          className="min-h-11 rounded-xl bg-[var(--green-deep)] px-4 py-2 text-white hover:bg-slate-800"
        >
          تمرين جديد
        </button>
      </div>

      <div className="mt-6 flex gap-2 border-b border-slate-200">
        {([
          { key: "authoring", label: "التأليف" },
          { key: "support", label: "الدعم" },
        ] as const).map((item) => (
          <button
            key={item.key}
            onClick={() => setTab(item.key)}
            className={`-mb-px min-h-11 border-b-2 px-4 py-2 text-sm font-semibold ${
              tab === item.key
                ? "border-[var(--green-deep)] text-[var(--green-deep)]"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            {item.label}
            {item.key === "support" && support.some((row) => row.status === "new")
              ? ` (${support.filter((row) => row.status === "new").length})`
              : ""}
          </button>
        ))}
      </div>

      <div className={tab === "authoring" ? "mt-8 grid gap-6 lg:grid-cols-[280px_1fr]" : "hidden"}>
        <aside className="space-y-4">
          {grouped.length === 0 && (
            <p className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
              لا توجد تمارين في القاعدة بعد.
            </p>
          )}
          {grouped.map(([key, list]) => (
            <div key={key} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div dir="ltr" className="px-2 pb-2 text-xs font-semibold text-slate-500">
                {key}
              </div>
              <ul className="space-y-2">
                {list.map((row) => (
                  <li key={row.id}>
                    <button
                      onClick={() => pick(row)}
                      className={`w-full rounded-lg px-2 py-2 text-right text-sm hover:bg-slate-50 ${
                        draft.id === row.id ? "bg-slate-100 font-semibold" : ""
                      }`}
                    >
                      <span dir="ltr" className="block truncate">
                        {row.part > 0 ? `T${row.part} · ` : ""}
                        {row.title}
                      </span>
                      <span className={`text-xs ${row.published ? "text-emerald-600" : "text-amber-600"}`}>
                        {row.published ? "منشور" : "مسودة"}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        <div className="space-y-6">
        <FoundingOfferCounter />
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">أكواد التفعيل</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block text-sm">
              <span className="text-slate-600">الباقة</span>
              <select
                value={codePlan}
                onChange={(event) => {
                  const plan = PLANS.find((item) => item.id === event.target.value);
                  setCodePlan(event.target.value);
                  if (plan) setCodeDays(plan.days);
                }}
                className="mt-2 w-full rounded-lg border border-slate-300 px-2 py-2"
              >
                {PLANS.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.nameAr} — {plan.priceEGP} جنيه / {plan.days} يوم
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-slate-600">عدد الأكواد</span>
              <input
                type="text"
                inputMode="numeric"
                value={codeCount}
                onChange={(event) => setCodeCount(Number(event.target.value.replace(/\D/g, "")) || 1)}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-center"
              />
            </label>
            <label className="block text-sm">
              <span className="text-slate-600">المدة (يوم)</span>
              <input
                type="text"
                inputMode="numeric"
                value={codeDays}
                onChange={(event) => setCodeDays(Number(event.target.value.replace(/\D/g, "")) || 0)}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-center"
              />
            </label>
            <label className="block text-sm">
              <span className="text-slate-600">استخدامات لكل كود</span>
              <input
                type="text"
                inputMode="numeric"
                value={codeUses}
                onChange={(event) => setCodeUses(Number(event.target.value.replace(/\D/g, "")) || 1)}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-center"
              />
            </label>
          </div>
          <button
            onClick={async () => {
              setCodeMessage("");
              const result = await createCodes(codePlan, codeCount, codeDays, codeUses);
              if (!result.ok) {
                setCodeMessage(`لا أستطيع التوليد: ${result.reason ?? "خطأ"}`);
                return;
              }
              setGenerated(result.codes ?? []);
              setCodeMessage(`اتولّد ${result.codes?.length ?? 0} كود.`);
            }}
            className="mt-4 rounded-xl bg-[var(--green-deep)] px-4 py-2 text-sm font-semibold text-white"
          >
            ولّد أكواد
          </button>
          {codeMessage && <p className="mt-2 text-sm text-slate-600">{codeMessage}</p>}
          {codeRows.length > 0 && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="text-slate-500">
                  <tr>
                    <th className="p-2">الكود</th>
                    <th className="p-2">الباقة</th>
                    <th className="p-2">اتعمل</th>
                    <th className="p-2">الاستخدام</th>
                    <th className="p-2">من فعّله</th>
                  </tr>
                </thead>
                <tbody>
                  {codeRows.slice(0, 30).map((row) => (
                    <tr key={row.code} className="border-t border-slate-100">
                      <td dir="ltr" className="p-2 font-mono">{row.code}</td>
                      <td className="p-2">{planLabel(row.plan)}</td>
                      <td className="p-2 text-slate-500">{new Date(row.createdAt).toLocaleDateString("ar-EG-u-nu-latn")}</td>
                      <td className="p-2">
                        {row.usedCount}/{row.maxUses}
                      </td>
                      <td className="p-2 text-slate-600">
                        {row.redemptions.length === 0
                          ? "ليس بعد"
                          : row.redemptions
                              .map((r) => `${r.email ?? "—"} (${new Date(r.at).toLocaleDateString("ar-EG-u-nu-latn")})`)
                              .join("، ")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {generated.length > 0 && (
            <div className="mt-4 rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">انسخهم الآن — لن يُعرضوا مرة أخرى في هذه الصفحة.</p>
              <ul dir="ltr" className="mt-2 space-y-2 font-mono text-sm text-slate-800">
                {generated.map((code) => (
                  <li key={code} className="flex items-center justify-between gap-2">
                    <span>{code}</span>
                    <button
                      onClick={() => void copy(code, code)}
                      className="rounded-lg border border-slate-300 px-2 py-2 text-xs font-sans text-slate-700"
                    >
                      نسخ
                    </button>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => void copy(generated.join("\n"), "all")}
                className="mt-2 rounded-lg bg-[var(--green-deep)] px-4 py-2 text-xs font-semibold text-white"
              >
                انسخ الكل
              </button>
              {copied && (
                <p className="mt-2 text-xs text-emerald-700">
                  {copied === "all" ? "نُسخوا كلهم." : `اتنسخ ${copied}.`}
                </p>
              )}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">الزيارات — آخر 7 أيام</h2>
          <p className="mt-2 text-sm text-slate-500">
            {viewsTotal > 0 ? `${viewsTotal} زيارة` : "لا توجد زيارات مسجلة بعد."}
          </p>
          {views.length > 0 && (
            <ul className="mt-4 space-y-2 text-sm">
              {views.map((row) => (
                <li key={row.path} className="flex items-center justify-between gap-4">
                  <span className="truncate text-slate-700">
                    {row.path === "/" ? "الرئيسية" : row.path}
                  </span>
                  <span className="text-slate-500">{row.count}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">الصوت — اليوم</h2>
          <p className="mt-2 text-sm text-slate-500">
            {audioStats
              ? `${audioStats.ok} طلب للمزوّد، ${audioStats.cached} من الذاكرة المؤقتة، ${audioStats.quota} رفضوا بسبب الحصة، ${audioStats.fail} فشل.`
              : "لا توجد بيانات بعد."}
          </p>
          <p className="mt-2 text-xs text-slate-400">
            كل طلب للمزوّد يستهلك من حصة المفتاح، والذاكرة المؤقتة توفر الطلبات المتكررة.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="text-slate-600">المستوى</span>
              <select
                value={draft.level}
                onChange={(e) => setDraft((d) => ({ ...d, level: e.target.value as Level }))}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2"
              >
                {LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-slate-600">القسم</span>
              <select
                value={draft.section}
                onChange={(e) => setSection(e.target.value as SectionKey)}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2"
              >
                {SECTIONS.map((section) => (
                  <option key={section.key} value={section.key}>
                    {section.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-slate-600">الجزء</span>
              <input
                type="number"
                min={0}
                value={draft.part}
                onChange={(e) => setDraft((d) => ({ ...d, part: Number(e.target.value) }))}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2"
              />
            </label>
            <label className="block text-sm">
              <span className="text-slate-600">الترتيب</span>
              <input
                type="number"
                min={0}
                value={draft.position}
                onChange={(e) => setDraft((d) => ({ ...d, position: Number(e.target.value) }))}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="text-slate-600">العنوان</span>
              <input
                value={draft.title}
                onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                dir="ltr"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2"
              />
            </label>
          </div>

          <label className="mt-4 block text-sm">
            <span className="text-slate-600">المحتوى (JSON)</span>
            <textarea
              value={payloadText}
              onChange={(e) => setPayloadText(e.target.value)}
              dir="ltr"
              rows={16}
              spellCheck={false}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 font-mono text-xs leading-5"
            />
          </label>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={draft.published}
                onChange={(e) => setDraft((d) => ({ ...d, published: e.target.checked }))}
              />
              منشور (يظهر للناس)
            </label>
            <button
              onClick={save}
              disabled={busy}
              className="min-h-11 rounded-xl bg-[var(--green-deep)] px-4 py-2 text-white hover:bg-[var(--green-lift)] disabled:opacity-50"
            >
              {draft.id ? "حفظ التعديل" : "إضافة"}
            </button>
            {draft.id && (
              <button
                onClick={remove}
                disabled={busy}
                className="min-h-11 rounded-xl border border-rose-200 px-4 py-2 text-rose-700 hover:bg-rose-50 disabled:opacity-50"
              >
                مسح
              </button>
            )}
            {status && <span className="text-sm text-slate-600">{status}</span>}
          </div>
        </section>
        </div>
      </div>

      {tab === "support" ? (
        <section className="mt-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-slate-900">رسائل الدعم</h2>
            <span className="text-sm text-slate-500">
              {!supportLoaded
                ? "نحمّل…"
                : support.length === 0
                  ? "لا توجد رسائل بعد."
                  : `${support.length} رسالة، منها ${support.filter((row) => row.status === "new").length} جديدة`}
            </span>
          </div>

          {support.map((row) => {
            const digits = row.contact.replace(/[^0-9+]/g, "");
            const wa = digits.replace(/\D/g, "").length >= 9
              ? `https://wa.me/${digits.replace(/^\+/, "").replace(/^0/, "20")}`
              : null;
            const isMail = row.contact.includes("@");
            return (
              <article key={row.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{row.name}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(row.created_at).toLocaleString("ar-EG-u-nu-latn", { dateStyle: "short", timeStyle: "short" })}
                      {row.page ? ` · ${row.page}` : ""}
                      {row.email ? ` · ${row.email}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        row.status === "new"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {row.status === "new" ? "جديد" : "اترد عليه"}
                    </span>
                    <button
                      onClick={() => void toggleSupport(row)}
                      disabled={supportBusy === row.id}
                      className="min-h-9 rounded-lg border border-slate-300 px-3 py-1 text-xs text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                    >
                      {row.status === "new" ? "علّمه كـ اترد عليه" : "رجّعه جديد"}
                    </button>
                  </div>
                </div>

                <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-800">{row.body}</p>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                  <span className="text-slate-500">وسيلة التواصل:</span>
                  {isMail ? (
                    <a dir="ltr" className="font-mono text-[var(--green-deep)] underline" href={`mailto:${row.contact}`}>
                      {row.contact}
                    </a>
                  ) : wa ? (
                    <a dir="ltr" className="font-mono text-[var(--green-deep)] underline" href={wa} target="_blank" rel="noreferrer">
                      {row.contact}
                    </a>
                  ) : (
                    <span dir="ltr" className="font-mono text-slate-700">{row.contact}</span>
                  )}
                </div>

                {row.shot ? (
                  <details className="mt-3">
                    <summary className="cursor-pointer text-sm text-slate-600">صورة الشاشة المرفقة</summary>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={row.shot} alt={`صورة من ${row.name}`} className="mt-2 max-h-96 w-auto rounded-xl border border-slate-200" />
                  </details>
                ) : null}
              </article>
            );
          })}
        </section>
      ) : null}
    </main>
  );
}
