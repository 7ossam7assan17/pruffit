"use client";

import { useEffect, useState } from "react";

import AudioButton from "@/app/components/AudioButton";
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
  bedeutungen = {},
}: {
  lektionId: string;
  eigene: KursKonjugation[];
  pool: KursKonjugation[];
  anzahl?: number;
  bedeutungen?: Record<string, string>;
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
            <div className="flex items-center justify-between gap-2 bg-slate-100 px-3 py-2">
              <span className="min-w-0 flex-1 text-right">
                <bdi dir="ltr" className="block text-sm font-bold text-slate-900">
                  {verb.verb}
                </bdi>
                {bedeutungen[verb.verb] ? (
                  <span className="mt-0.5 block text-xs font-normal text-slate-600">{bedeutungen[verb.verb]}</span>
                ) : null}
              </span>
              <AudioButton text={verb.verb} label="اسمع الفعل" compact />
            </div>
            <table className="w-full text-sm">
              <tbody>
                {gruppen.map((gruppe) => (
                  <tr key={gruppe.personen.join("-")} className="border-t border-slate-100">
                    <th scope="row" dir="ltr" className="w-1/2 px-3 py-2 text-left font-medium text-slate-500">
                      {gruppe.personen.join(" / ")}
                    </th>
                    <td className="px-2 py-2">
                      <div className="flex items-center justify-between gap-2">
                        <bdi dir="ltr" className="text-left font-semibold text-slate-900">
                          {gruppe.form}
                        </bdi>
                        <AudioButton text={gruppe.form} label="اسمع الصيغة" compact />
                      </div>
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
