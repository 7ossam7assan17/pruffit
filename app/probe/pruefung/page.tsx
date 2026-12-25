import WochenClient from "@/app/components/WochenClient";
import { baueWochenpruefung } from "@/lib/wochenpruefung";

// Free weekly exam: no signup, 25 questions, 20 minutes, rank at the end.
export default function WochenpruefungPage() {
  const pruefung = baueWochenpruefung();
  return (
    <main className="mx-auto max-w-md px-4 pb-28 pt-4">
      <WochenClient pruefung={pruefung} />
    </main>
  );
}
