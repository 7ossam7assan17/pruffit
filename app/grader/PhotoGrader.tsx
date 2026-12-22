"use client";

import { useRef, useState } from "react";
import { consumeDeviceLimit } from "@/lib/limits";
import LimitNote from "@/app/components/LimitNote";
import GradeResultPanel, { type GradeResultData } from "./GradeResult";

const SAMPLE_PROMPTS: Record<string, string> = {
  B1: "Sie waren letzte Woche auf einer Geburtstagsparty von Ihrem Freund Lukas. Schreiben Sie eine E-Mail an eine andere Freundin (Sara): Beschreiben Sie die Party, erklären Sie, was Ihnen am besten gefallen hat, und schlagen Sie ein Treffen vor.",
  B2: "Schreiben Sie einen Forumsbeitrag zum Thema 'Homeoffice – Vor- und Nachteile'. Äußern Sie Ihre Meinung, nennen Sie Gründe für die steigende Beliebtheit und machen Sie Vorschläge für eine gute Work-Life-Balance.",
};

export default function PhotoGrader() {
  const [level, setLevel] = useState<"A1" | "A2" | "B1" | "B2">("B1");
  const [taskPrompt, setTaskPrompt] = useState(SAMPLE_PROMPTS.B1);
  const [preview, setPreview] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [limitNote, setLimitNote] = useState("");
  const [result, setResult] = useState<GradeResultData | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  function pickImage(event: React.ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0];
    setError("");
    setResult(null);

    if (!picked) {
      setFile(null);
      setPreview("");
      return;
    }

    if (picked.size > 4 * 1024 * 1024) {
      setError("الصورة كبيرة جدًا (أكثر من ٤ ميجا). صوّرها بجودة أقل وحاول مرة أخرى.");
      setFile(null);
      setPreview("");
      return;
    }

    setFile(picked);
    setPreview(URL.createObjectURL(picked));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    if (!file) {
      setError("اختار صورة لكتابتك الأول.");
      return;
    }
    const gate = await consumeDeviceLimit("schreiben");
    if (!gate.allowed) {
      setLimitNote(gate.message ?? "");
      return;
    }
    setLimitNote("");

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const form = new FormData();
      form.append("image", file, file.name || "handwriting.jpg");
      form.append("level", level);
      form.append("taskPrompt", taskPrompt);

      const response = await fetch("/api/grade-photo", { method: "POST", body: form });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "حدثت مشكلة أثناء التصحيح. حاول مرة أخرى.");

      setResult(data as GradeResultData);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "لا يوجد اتصال. تأكد من الشبكة وحاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-5xl mx-auto px-4 mt-10">
      <div className="grid lg:grid-cols-12 gap-6">
        <form
          onSubmit={submit}
          className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 space-y-4 h-fit"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">صحح خط يدك</h2>
            <select
              value={level}
              onChange={(event) => {
                const next = event.target.value as "A1" | "A2" | "B1" | "B2";
                setLevel(next);
                if (SAMPLE_PROMPTS[next]) setTaskPrompt(SAMPLE_PROMPTS[next]);
              }}
              className="border border-slate-300 rounded-lg px-4 py-2 text-sm font-semibold bg-slate-50"
            >
              <option value="A1">المستوى A1</option>
              <option value="A2">المستوى A2</option>
              <option value="B1">المستوى B1</option>
              <option value="B2">المستوى B2</option>
            </select>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            صوّر الورقة التي كتبت عليها بالألمانية، ونحن نقرأ الخط ونصححه بنفس معايير جوته الأربعة.
          </p>

          <div>
            <label className="block text-sm font-semibold mb-2">نص السؤال (Aufgabe):</label>
            <textarea
              dir="ltr"
              rows={3}
              value={taskPrompt}
              onChange={(event) => setTaskPrompt(event.target.value)}
              className="w-full border border-slate-300 rounded-xl p-4 text-sm focus:ring-2 focus:ring-[var(--green)] outline-none"
              placeholder="اكتب سؤال الامتحان بالألمانية..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">صورة الكتابة:</label>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={pickImage}
              className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-[var(--green-deep)] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[var(--green-deep)]"
            />
            {preview && (
              <div className="mt-4 rounded-xl border border-slate-200 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="معاينة الصورة" className="w-full max-h-72 object-contain bg-slate-50" />
              </div>
            )}
          </div>

          {limitNote ? <LimitNote text={limitNote} /> : null}
          {error && <p className="text-sm text-red-600 bg-red-50 p-4 rounded-lg">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--green-deep)] hover:bg-[var(--green-lift)] disabled:bg-[var(--line)] text-white font-semibold py-4 rounded-xl transition"
          >
            {loading ? "نقرأ الخط ونصحح..." : "قيّم الصورة"}
          </button>
        </form>

        <div className="lg:col-span-6">
          {!result && (
            <div className="bg-white p-8 rounded-2xl border border-dashed border-slate-300 text-center text-slate-500">
              ارفع صورة كتابتك، وستجد هنا النص الذي قُرئ والدرجة والأخطاء.
            </div>
          )}
          {result && (
            <GradeResultPanel result={result} level={level} sourceText={result.transcript_de || ""} source="foto" />
          )}
        </div>
      </div>
    </section>
  );
}
