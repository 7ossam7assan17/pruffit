import type { Metadata } from "next";

import { lektionBySlug } from "@/lib/kurs";

import IntelligenzClient from "./IntelligenzClient";

export const metadata: Metadata = {
  title: "كيف تفكر المنصة — معاينة",
  description: "معاينة الشكل: نموذج إتقان لكل مهارة، خطة يوم مولّدة منه بسبب مكتوب لكل عنصر، وحلقة درس ← حوار ← تمارين.",
};

// The lesson the loop is shown on. B1 is the level most students here sit, and
// this chapter carries words, a dialogue and a full exercise set.
const LEKTION = "b1-01-arbeit-und-beruf";

export default function IntelligenzPage() {
  const lektion = lektionBySlug(LEKTION);
  const worte = (lektion?.kern ?? []).slice(0, 6);
  const dialog = lektion?.dialoge?.[0]?.zeilen ?? [];
  const fragen = lektion?.fragen?.length ?? 0;

  return (
    <main dir="rtl" className="mx-auto w-full max-w-3xl px-4 py-6">
      <h1 className="text-lg font-bold text-[var(--ink)]">كيف تفكر المنصة</h1>
      <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
        معاينة حقيقية: النسب من نموذج الإتقان المحسوب من إجاباتك، والخطة مولّدة منه، والحلقة هي درس واحد بكلماته وحواره
        وتمارينه.
      </p>
      <IntelligenzClient
        lesson={{
          slug: LEKTION,
          titelAr: lektion?.titelAr ?? "درس",
          worte,
          dialog: dialog.slice(0, 3).map((zeile) => ({ de: zeile.de, ar: zeile.ar })),
          fragen,
        }}
      />
    </main>
  );
}
