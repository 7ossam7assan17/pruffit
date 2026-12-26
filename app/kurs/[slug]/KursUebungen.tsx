"use client";

// The four banks a lesson practises with are built once, on the server, and
// handed down through this provider: every drill on the page reads the same
// questions instead of carrying its own copy, so a chapter of two hundred words
// does not travel to the phone five times over.

import { createContext, useContext } from "react";

import type { KursFrageMitKey } from "@/lib/kurs";

import KursQuiz from "./KursQuiz";

export interface KursUebungsBank {
  /** The lesson's own questions, written for it by hand. */
  lektion: KursFrageMitKey[];
  /** Half of the words, kept for the closing exercise. */
  wortschatz: KursFrageMitKey[];
  grammatik: KursFrageMitKey[];
  konjugation: KursFrageMitKey[];
  /** The other half, practised in the step where the part is taught, plus the
   *  dialogue, which the closing exercise never asks about. */
  wortschatzTeil: KursFrageMitKey[];
  grammatikTeil: KursFrageMitKey[];
  konjugationTeil: KursFrageMitKey[];
  dialog: KursFrageMitKey[];
}

const LEER: KursUebungsBank = {
  lektion: [],
  wortschatz: [],
  grammatik: [],
  konjugation: [],
  wortschatzTeil: [],
  grammatikTeil: [],
  konjugationTeil: [],
  dialog: [],
};

const BankContext = createContext<KursUebungsBank>(LEER);

export function KursUebungenProvider({ bank, children }: { bank: KursUebungsBank; children: React.ReactNode }) {
  return <BankContext.Provider value={bank}>{children}</BankContext.Provider>;
}

export interface KursUebungTeil {
  teil: keyof KursUebungsBank;
  /** Empty for a drill that practises one part only. */
  titel: string;
  anzahl: number;
}

/** One drill: either a single part of the lesson, or a fixed share of several. */
export default function TeilUebung({
  id,
  mix,
  titel,
  hinweis,
  fortschritt,
  naechsterSlug,
  naechsterTitel,
}: {
  id: string;
  mix: KursUebungTeil[];
  titel?: string;
  hinweis?: string;
  fortschritt?: string;
  naechsterSlug?: string;
  naechsterTitel?: string;
}) {
  const bank = useContext(BankContext);
  const teile = mix.map((teil) => ({
    id: teil.teil,
    titel: teil.titel,
    bank: bank[teil.teil],
    anzahl: teil.anzahl,
  }));
  // Every question of the lesson, both sets together, so the card can say how
  // much of the lesson is still ahead.
  const gesamt = Object.values(bank).reduce((summe, fragen) => summe + fragen.length, 0);
  return (
    <KursQuiz
      lektionId={id}
      teile={teile}
      gesamt={gesamt}
      titel={titel}
      hinweis={hinweis}
      fortschritt={fortschritt}
      naechsterSlug={naechsterSlug}
      naechsterTitel={naechsterTitel}
    />
  );
}
