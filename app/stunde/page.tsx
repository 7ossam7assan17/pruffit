import StundeClient from "@/app/components/StundeClient";
import { hissePool } from "@/lib/hisse";

// A single guided session: Frau Layl explains, asks, corrects, and the next
// question follows on the same screen.
export const metadata = {
  title: "حصة النهاردة — PrüFit",
  description: "حصة واحدة متسلسلة: شرح قصير، سؤال، تصحيح فوري، والسؤال اللي بعده.",
};

export default function StundePage() {
  const pool = hissePool();
  return (
    <main className="mx-auto max-w-md px-4 pb-28 pt-4">
      <h1 className="text-base font-extrabold text-[var(--ink)]">حصة النهاردة</h1>
      <div className="mt-4">
        <StundeClient pool={pool} />
      </div>
    </main>
  );
}
