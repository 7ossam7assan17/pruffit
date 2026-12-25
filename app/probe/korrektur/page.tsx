import KorrekturClient from "@/app/components/KorrekturClient";

// The main practice loop: he is the examiner first, then his own text is marked
// by the same criteria and he sees the gap between his judgement and the mark.
export default function KorrekturPage() {
  return (
    <main className="mx-auto max-w-md px-4 pb-24 pt-4">
      <KorrekturClient />
    </main>
  );
}
