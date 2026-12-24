import StundeClient from "@/app/components/StundeClient";
import { KURS_LEKTIONEN } from "@/lib/kurs";

// A preview of the session screen: one A1 lesson, real words and real questions.
export const metadata = {
  title: "حصة فراو ليل — PrüFit",
  description: "حصة واحدة متسلسلة: شرح قصير، سؤال، تصحيح فوري، والسؤال اللي بعده.",
};

export default function StundePage() {
  const lektion = KURS_LEKTIONEN.find((l) => l.id === "a1-05") ?? KURS_LEKTIONEN[0];
  const regel = lektion.abschnitte?.[0];

  const stunde = {
    titel: lektion.titelAr,
    erklaerung: {
      text:
        "النهاردة هنتعلم إزاي نسأل عن السعر في المحل وإزاي ندفع. الجملة اللي تحت هي اللي هتستخدمها، وهتلاقي كلمات الحصة تحتها مباشرة.",
      beispielDe: regel?.beispiele?.[0]?.de,
      beispielAr: regel?.beispiele?.[0]?.ar,
    },
    woerter: [
      { de: "die Flasche", ar: "الزجاجة" },
      { de: "das Geld", ar: "المال" },
      { de: "das Geschäft", ar: "المحل" },
    ],
    fragen: (lektion.fragen ?? []).slice(0, 3).map((frage) => ({
      q: frage.q,
      options: frage.options,
      optionsAr: frage.optionsAr,
      correct: frage.correct,
      whyWrong: frage.whyWrong,
    })),
  };

  return (
    <main className="mx-auto max-w-md px-4 pb-28 pt-4">
      <div className="flex items-center justify-between">
        <p className="text-base font-extrabold text-[var(--ink)]">حصة النهاردة</p>
        <span className="rounded-full bg-[var(--icon-bg)] px-3 py-1.5 text-xs font-bold text-[var(--green)]">A1 · فراو ليل</span>
      </div>
      <div className="mt-4">
        <StundeClient stunde={stunde} />
      </div>
    </main>
  );
}
