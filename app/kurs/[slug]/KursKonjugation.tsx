"use client";

import { useEffect, useState } from "react";

import type { KursKonjugation } from "@/lib/kurs";
import { zieheAus } from "@/lib/rotation";

const PERSONEN = ["ich", "du", "er", "wir", "ihr", "sie"] as const;

function gruppiere(verb: KursKonjugation) {
  const gruppen: { personen: string[]; form: string }[] = [];
  for (const person of PERSONEN) {
    const form = verb[person];
    const letzte = gruppen[gruppen.length - 1];
    if (letzte && letzte.form === form) letzte.personen.push(person);
    else gruppen.push({ personen: [person], form });
  }
  return { verb: verb.verb, gruppen };
}

export default function KursKonjugation({
  lektionId,
  eigene,
  pool,
  anzahl = 4,
}: {
  lektionId: string;
  eigene: KursKonjugation[];
  pool: KursKonjugation[];
  anzahl?: number;
}) {
  const [liste, setListe] = useState<KursKonjugation[] | null>(null);

  // the verbs on show change on every visit: the lesson's own first, then the
  // rest of the level's verbs, drawn so nothing repeats between two visits
  useEffect(() => {
    const rest = pool.filter((verb) => !eigene.some((eigen) => eigen.verb === verb.verb));
    const nachschub = zieheAus(`konj-${lektionId}`, rest, (verb) => verb.verb, Math.max(0, anzahl - eigene.length));
    setListe([...eigene, ...nachschub].slice(0, Math.max(anzahl, eigene.length)));
  }, [lektionId, eigene, pool, anzahl]);

  if (!liste) {
    return <p className="text-sm text-slate-500">بنجهّز الأفعال…</p>;
  }

  return (
    <div className="space-y-3">
      {liste.map((verb) => {
        const { gruppen } = gruppiere(verb);
        return (
          <div key={verb.verb} className="overflow-hidden rounded-xl border border-slate-200">
            <p dir="ltr" className="bg-slate-100 px-3 py-2 text-right text-sm font-bold text-slate-900">
              {verb.verb}
            </p>
            <table className="w-full text-sm">
              <tbody>
                {gruppen.map((gruppe) => (
                  <tr key={gruppe.personen.join("-")} className="border-t border-slate-100">
                    <th scope="row" dir="ltr" className="w-1/2 px-3 py-2 text-left font-medium text-slate-500">
                      {gruppe.personen.join(" / ")}
                    </th>
                    <td dir="ltr" className="px-3 py-2 text-left font-semibold text-slate-900">
                      {gruppe.form}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
