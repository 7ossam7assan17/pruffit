import type { Metadata } from "next";
import Link from "next/link";

import PageIntro from "@/app/components/PageIntro";
import { KURS_LEKTIONEN } from "@/lib/kurs";

import KursStufen from "./KursStufen";
import { type KursZeile } from "./KursList";

export const metadata: Metadata = {
  title: "مسار المبتدئين — ألماني من الصفر A1 و A2",
  description:
    "مسار دروس متسلسل للألماني من الصفر: عشرين درس A1 وعشرين درس A2، كل درس هدف وشرح عربي وكلمات بصوتها وقاعدة وتمرين قصير.",
};

function zeilen(prefix: string): KursZeile[] {
  return KURS_LEKTIONEN.filter((lektion) => lektion.id.startsWith(prefix)).map((lektion) => ({
    id: lektion.id,
    slug: lektion.slug,
    nummer: lektion.nummer,
    titelAr: lektion.titelAr,
    titelDe: lektion.titelDe,
    level: prefix === "a1" ? ("A1" as const) : ("A2" as const),
  }));
}

export default function KursPage() {
  return (
    <main dir="rtl" className="mx-auto w-full max-w-3xl px-4 py-10">
      <PageIntro
        kicker="KURS"
        title="مسار المبتدئين"
        lead="من الصفر، درس ورا درس. كل دروس المستوى مفتوحة، وامتحان آخر المستوى هو اللي بيفتح اللي بعده."
      />

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4">
        <p className="text-sm leading-7 text-slate-700">
          الدرس فيه: هدف بسطر، حوار بصوتين، شرح بالعربي، جدول تصريف، كلمات الدرس بصوتها، وتمرين عشرة
          أسئلة بمزيج جديد كل محاولة. التمرين هو اللي بيعتبر الدرس خلص.
        </p>
        <Link href="/grammatik" className="mt-2 inline-block text-sm font-semibold text-blue-700 underline">
          خريطة الجرامر — القواعد كاملة
        </Link>
      </div>

      <KursStufen proLevel={{ A1: zeilen("a1"), A2: zeilen("a2"), B1: zeilen("b1"), B2: zeilen("b2") }} />

      <p className="mt-8 rounded-xl border border-dashed border-slate-300 p-4 text-xs leading-6 text-slate-500">
        A1 فيه {KURS_LEKTIONEN.length} درس منشور. عدّي امتحان المستوى (٦٠٪) والمستوى اللي بعده بيفتح، وتقدر ترجع لأي مستوى عدّيته في أي وقت.
      </p>
    </main>
  );
}
