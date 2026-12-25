import LeseClient from "@/app/components/LeseClient";
import { vollstaendig } from "@/lib/profil";
import { leseLektion, uebungDativ } from "@/lib/personalisieren";
import { notFound } from "next/navigation";

// A lesson that exists only for this one student: the text and the exercise are
// built from the profile, the grammar underneath is the canonical course grammar.
export default function LesePage() {
  // Local preview only: without the flag this route is not part of the site.
  if (process.env.PRUEFIT_PROBE !== "1") notFound();
  const profil = vollstaendig({
    name: "Hossam",
    stadt: "Benha",
    strasse: "El-Gomhoria-Straße",
    beruf: "als Techniker",
    familie: "seine Familie",
    routine: "um sechs Uhr",
    abend: "kocht er etwas Kleines",
    essen: "Reis mit Gemüse",
    liebe: "Musik",
    hasst: "lange Wartezeiten",
    verkehr: "mit dem Bus",
    sprache: "Arabisch und ein bisschen Deutsch",
    wochenende: "bei seiner Familie",
    ziel: "das Goethe-Zertifikat B1",
  });
  const lektion = leseLektion(profil, "B1");
  const uebung = uebungDativ(profil);
  return (
    <main className="mx-auto max-w-md px-4 pb-24 pt-4">
      <LeseClient lektion={lektion} uebung={uebung} />
    </main>
  );
}
