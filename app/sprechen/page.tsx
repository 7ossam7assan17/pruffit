import type { Metadata } from "next";
import Link from "next/link";
import SprechenClient from "./SprechenClient";

export const metadata: Metadata = {
  title: "تمرين تقديم نفسك (Sich vorstellen) — تسخين قبل Sprechen",
  description:
    "تمرين تسخين لتقديم نفسك بالألماني بصوتك مع تقييم فوري بالعربي. التقديم القصير موجود في إجراء امتحان Goethe B1 في أول Sprechen لكنه مش محتسب في الدرجة؛ الجزء الرسمي الأول هو التخطيط المشترك (gemeinsam planen)، وده موجود في صفحة التخطيط وفي ممتحن Sprechen.",
};

export default function SprechenPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-3xl px-4 pt-6">
        <Link
          href="/sprechen/aufgaben"
          className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"
        >
          <span>مهام Sprechen بنفس صيغة الامتحان — Teil 1 و Teil 2 لكل مستوى</span>
          <span aria-hidden>←</span>
        </Link>
      </div>
      <SprechenClient />
    </>
  );
}
