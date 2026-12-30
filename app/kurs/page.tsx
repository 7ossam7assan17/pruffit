import type { Metadata } from "next";
import Link from "next/link";

import PageIntro from "@/app/components/PageIntro";
import { KURS_CHAPTERS } from "@/lib/kurs-chapters";

import KursStufen from "./KursStufen";
import { type KursZeile } from "./KursList";

export const metadata: Metadata = {
  title: "مسار المبتدئين — ألماني من الصفر A1–B2",
  description:
    "مسار دروس متسلسل للألماني من الصفر: ١٢ درسًا في A1، ١٢ في A2، ١٢ في B1، و١٠ في B2. كل درس هدف وشرح عربي وكلمات بصوتها وقاعدة وتمرين قصير.",
};

function zahl(prefix: string): number {
  return KURS_CHAPTERS.filter((lektion) => lektion.id.startsWith(prefix)).length;
}

function zeilen(prefix: string): KursZeile[] {
  return KURS_CHAPTERS.filter((lektion) => lektion.id.startsWith(prefix)).map((lektion) => ({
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
        lead="من الصفر، درس بعد درس، وامتحان آخر كل مستوى يفتح الذي بعده."
      />

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4">
        <p className="text-sm leading-7 text-slate-700">
          الدرس فيه: هدف بسطر، حوار بصوتين، شرح بالعربية، جدول تصريف، كلمات الدرس بصوتها، وتمرين عشرة
          أسئلة بمزيج جديد كل محاولة. التمرين هو الذي يعتبر الدرس منتهيًا.
        </p>
        <Link href="/grammatik" className="mt-2 inline-block text-sm font-semibold text-[var(--green)] underline">
          خريطة القواعد — القواعد كاملة
        </Link>
      </div>

      <KursStufen proLevel={{ A1: zeilen("a1"), A2: zeilen("a2"), B1: zeilen("b1"), B2: zeilen("b2"), C1: [] }} />

      <p className="mt-8 rounded-xl border border-dashed border-slate-300 p-4 text-xs leading-6 text-slate-500">
        A1 فيه {zahl("a1")} درس منشور. اجتز امتحان المستوى (٦٠٪) ليُفتح المستوى التالي، ويمكنك العودة إلى أي مستوى اجتزته في أي وقت.
      </p>
    </main>
  );
}
