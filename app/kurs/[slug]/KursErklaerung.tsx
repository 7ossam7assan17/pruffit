"use client";

import { useEffect, useState } from "react";

import AudioButton from "@/app/components/AudioButton";
import type { KursAbschnitt } from "@/lib/kurs";
import { zieheAus } from "@/lib/rotation";

function mitBdi(text: string) {
  return text.split(/([A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß,./\- ]*[A-Za-zÄÖÜäöüß.])/g).map((teil, index) =>
    /[A-Za-zÄÖÜäöüß]/.test(teil) ? (
      <bdi key={index} dir="ltr">
        {teil}
      </bdi>
    ) : (
      <span key={index}>{teil}</span>
    ),
  );
}

export default function KursErklaerung({
  lektionId,
  abschnitte,
  proAbschnitt = 2,
}: {
  lektionId: string;
  abschnitte: KursAbschnitt[];
  proAbschnitt?: number;
}) {
  const [auswahl, setAuswahl] = useState<Record<number, string[]>>({});

  // the examples under each rule change on every visit, out of the rule's own bank
  useEffect(() => {
    const naechste: Record<number, string[]> = {};
    abschnitte.forEach((abschnitt, index) => {
      const gezogen = zieheAus(
        `bsp-${lektionId}-${index}`,
        abschnitt.beispiele,
        (beispiel) => beispiel.de,
        proAbschnitt,
      );
      naechste[index] = gezogen.map((beispiel) => beispiel.de);
    });
    setAuswahl(naechste);
  }, [lektionId, abschnitte, proAbschnitt]);

  return (
    <div className="space-y-3">
      {abschnitte.map((abschnitt, index) => {
        const gewaehlt = auswahl[index];
        const beispiele = gewaehlt
          ? abschnitt.beispiele.filter((beispiel) => gewaehlt.includes(beispiel.de))
          : abschnitt.beispiele.slice(0, proAbschnitt);
        return (
          <article key={index} className="rounded-xl border border-slate-200 bg-white p-3.5">
            <h3 className="text-[15px] font-bold leading-7 text-slate-900">
              <span className="text-slate-400">{index + 1}. </span>
              {mitBdi(abschnitt.punktAr)}
            </h3>
            <ul className="mt-2 space-y-2">
              {beispiele.map((beispiel) => (
                <li key={beispiel.de} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p dir="ltr" className="text-right text-[15px] leading-7 text-slate-900">
                      {beispiel.de}
                    </p>
                    <AudioButton text={beispiel.de} label="اسمع" compact />
                  </div>
                  <p className="mt-1 text-sm leading-7 text-slate-600">{beispiel.ar}</p>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
