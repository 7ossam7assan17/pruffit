import type { Metadata } from "next";
import Link from "next/link";

import PageIntro from "@/app/components/PageIntro";
import { KURS_LEKTIONEN } from "@/lib/kurs";

import KursList, { type KursZeile } from "./KursList";

export const metadata: Metadata = {
  title: "مسار المبتدئين — ألماني من الصفر A1 و A2",
  description:
    "مسار دروس متسلسل للألماني من الصفر: عشرين درس A1 وعشرين درس A2، كل درس هدف وشرح عربي وكلمات بصوتها وقاعدة وتمرين قصير.",
};

const ZEILEN: KursZeile[] = KURS_LEKTIONEN.map((lektion) => ({
  id: lektion.id,
  slug: lektion.slug,
  nummer: lektion.nummer,
  titelAr: lektion.titelAr,
  titelDe: lektion.titelDe,
  zielAr: lektion.zielAr,
  level: lektion.level,
}));

export default function KursPage() {
  return (
    <main dir="rtl" className="mx-auto w-full max-w-3xl px-4 py-10">
      <PageIntro
        kicker="KURS"
        title="مسار المبتدئين"
        lead="من الصفر، درس ورا درس. كل درس بيبني على اللي قبله، والدرس الجاي بيفتح لما تخلص اللي قبله."
      />

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4">
        <p className="text-sm leading-7 text-slate-700">
          الدرس فيه: هدف بسطر، شرح بالعربي، كلمات جديدة بصوتها، القاعدة بتاعة الدرس، جمل محادثة، وتمرين
          خمس أسئلة في الآخر. التمرين هو اللي بيعتبر الدرس خلص.
        </p>
        <Link href="/grammatik" className="mt-2 inline-block text-sm font-semibold text-blue-700 underline">
          خريطة الجرامر — القواعد كاملة
        </Link>
      </div>

      <KursList lektionen={ZEILEN} />

      <p className="mt-8 rounded-xl border border-dashed border-slate-300 p-4 text-xs leading-6 text-slate-500">
        A1 فيه 20 درس، والمنشور منهم دلوقتي {KURS_LEKTIONEN.length}. الباقي بينزل بالترتيب، وبعده A2.
      </p>
    </main>
  );
}
