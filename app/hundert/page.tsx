import type { Metadata } from "next";
import Link from "next/link";

import PageHeader from "@/app/components/PageHeader";
import { HUNDERT_BLOECKE, HUNDERT_TAGE, artLabel } from "@/lib/hundert";

export const metadata: Metadata = {
  title: "تأسيس ألماني في ١٠٠ يوم — خطة يومية من الصفر",
  description:
    "خطة مئة يوم للألماني من الصفر: أربعة أيام درس ثم يوم مراجعة، وبعد الدروس ثلاثون يومًا تدريب على أقسام الامتحان. كل يوم مربوط بدرس أو صفحة تدريب حقيقية.",
  alternates: { canonical: "/hundert" },
};

const ART_FARBE: Record<string, string> = {
  lektion: "bg-[var(--green)]/10 text-[var(--green-deep)]",
  wiederholung: "bg-[var(--gold)]/15 text-[var(--gold)]",
  pruefung: "bg-[var(--green-deep)] text-white",
  schreiben: "bg-black/5 text-[var(--ink)]",
  sprechen: "bg-black/5 text-[var(--ink)]",
  lesen: "bg-black/5 text-[var(--ink)]",
  hoeren: "bg-black/5 text-[var(--ink)]",
};

export default function HundertPage() {
  const lektionen = HUNDERT_TAGE.filter((tag) => tag.art === "lektion").length;
  const wiederholungen = HUNDERT_TAGE.filter((tag) => tag.art === "wiederholung").length;
  const pruefungen = HUNDERT_TAGE.filter((tag) => tag.art === "pruefung").length;

  return (
    <main>
      <PageHeader
        title="تأسيس ألماني في ١٠٠ يوم"
        crumbs={[{ href: "/", label: "الرئيسية" }, { label: "١٠٠ يوم" }]}
      />
      <div className="mx-auto w-full max-w-5xl px-4 pb-12 pt-4">
        <section className="mb-6 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
          <p className="text-sm leading-8 text-[var(--ink-soft)]">
            الخطة تمشي بالترتيب من أول درس إلى آخر درس، وأربعة أيام درس يتبعها يوم مراجعة يجمعها. بعد الدروس
            تبدأ ثلاثون يومًا على أقسام الامتحان نفسها بترتيبها. اليوم الواحد من عشرين إلى ثلاثين دقيقة.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { zahl: HUNDERT_TAGE.length, label: "يومًا" },
              { zahl: lektionen, label: "يوم درس" },
              { zahl: wiederholungen, label: "يوم مراجعة" },
              { zahl: pruefungen, label: "امتحان كامل" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-[var(--paper)] px-3 py-2 text-center">
                <div className="text-xl font-extrabold text-[var(--green-deep)]">{item.zahl}</div>
                <div className="text-[11px] text-[var(--muted)]">{item.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <Link href="/mein-plan" className="rounded-full bg-[var(--green-deep)] px-4 py-2 font-bold text-white">
              افتح خطتي
            </Link>
            <Link href="/kurs" className="rounded-full border border-[var(--line)] px-4 py-2 font-bold text-[var(--ink)]">
              كل الدروس
            </Link>
          </div>
        </section>

        {HUNDERT_BLOECKE.map((block, index) => (
          <section key={index} className="mb-6">
            <h2 className="mb-2 text-sm font-extrabold text-[var(--ink)]">
              اليوم {block[0]?.tag} – {block[block.length - 1]?.tag}
            </h2>
            <ul className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)]">
              {block.map((tag) => (
                <li key={tag.tag} className="border-b border-[var(--line)] last:border-0">
                  <Link href={tag.href} className="flex items-center gap-3 px-4 py-3 transition hover:bg-[var(--paper)]">
                    <span className="w-8 shrink-0 text-center text-sm font-extrabold text-[var(--muted)]">{tag.tag}</span>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${ART_FARBE[tag.art] ?? "bg-black/5"}`}>
                      {artLabel(tag.art)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-[var(--ink)]">{tag.titel}</span>
                      <span className="block truncate text-[11px] text-[var(--muted)]">{tag.notiz}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
