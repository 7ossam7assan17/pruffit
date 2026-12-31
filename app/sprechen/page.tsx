import type { Metadata } from "next";
import Link from "next/link";
import SprechenClient from "./SprechenClient";
import SubTabs from "@/app/components/SubTabs";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  alternates: { canonical: "/sprechen" },
  title: "تمرين تقديم نفسك (Sich vorstellen) — تسخين قبل Sprechen",
  description:
    "تمرين تسخين لتقديم نفسك بالألمانية بصوتك مع تقييم فوري بالعربية. التقديم القصير موجود في إجراء امتحان Goethe B1 في أول Sprechen لكنه غير محتسب في الدرجة؛ الجزء الرسمي الأول هو التخطيط المشترك (gemeinsam planen)، وهذا موجود في صفحة التخطيط وفي ممتحن Sprechen.",
};

export default function SprechenPage() {
  return (
    <>
      <PageHeader
        title="محاكي المحادثة"
        crumbs={[
          { href: "/", label: "الرئيسية" },
          { href: "/kurs", label: "الدروس" },
          { label: "محاكي المحادثة" },
        ]}
      />
      <div className="mx-auto w-full max-w-5xl px-4 pt-4">
        <SubTabs tabs={[{ href: "/sprechen", label: "محاكي المحادثة" }, { href: "/gespraech", label: "دروس المحادثة" }, { href: "/pruefer", label: "ممتحن Sprechen" }]} />
      </div>
      <div className="mx-auto w-full max-w-3xl px-4 pt-6">
        <Link
          href="/sprechen/training"
          className="mb-3 flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--icon-bg)] px-4 py-3 text-sm font-semibold text-[var(--green)]"
        >
          <span className="min-w-0 flex-1 leading-6">أتحدث واتصحّح في نفس اللحظة: العبارات التي قالها الممتحن، والسرعة، والوقت</span>
          <span className="shrink-0 rounded-lg bg-[var(--green-deep)] px-3 py-1.5 text-xs font-bold text-white">جرّب</span>
        </Link>
        <Link
          href="/sprechen/aufgaben"
          className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--icon-bg)] px-4 py-3 text-sm font-semibold text-[var(--green)]"
        >
          <span className="min-w-0 flex-1 leading-6">مهام المحادثة بنفس صيغة الامتحان: الجزء الأول والجزء الثاني لكل مستوى</span>
          <span className="shrink-0 rounded-lg bg-[var(--green-deep)] px-3 py-1.5 text-xs font-bold text-white">افتح المهام</span>
        </Link>
      </div>
      <SprechenClient />
    </>
  );
}
