"use client";

import AudioButton from "@/app/components/AudioButton";
import type { KursAbschnitt } from "@/lib/kurs";

// بطاقة الحرف بتنطق حاجتين مختلفتين: اسم الحرف (أو صوت المجموعة) لوحده،
// والكلمة كاملة لوحدها. الاتنين مقاطع مسجّلة زي باقي المنصة.
function buchstabeTon(de: string): string {
  const links = de.split("→")[0] ?? "";
  return links.split("/")[0].trim();
}

function wortTon(de: string): string {
  const rechts = de.split("→")[1] ?? "";
  return rechts.split("(")[0].trim();
}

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

export default function KursErklaerung({ abschnitte }: { abschnitte: KursAbschnitt[] }) {
  // كل أمثلة القاعدة تظهر بترتيبها، مش عيّنة عشوائية: الطالب لازم يشوف الحرف
  // أو الشكل اللي بيدور عليه، والاختيار العشوائي كان بيخفيه عنه.

  return (
    <div className="space-y-3">
      {abschnitte.map((abschnitt, index) => {
        const beispiele = abschnitt.beispiele;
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
                    {beispiel.lautAr ? (
                      <span className="flex shrink-0 items-center gap-1.5">
                        <AudioButton text={buchstabeTon(beispiel.de)} label="الحرف" />
                        <AudioButton text={wortTon(beispiel.de)} label="الكلمة" />
                      </span>
                    ) : (
                      <AudioButton text={beispiel.de} label="اسمع" compact />
                    )}
                  </div>
                  {beispiel.lautAr ? (
                    <p className="mt-1 text-sm leading-7 text-slate-800">
                      <span className="font-bold">نطق الحرف:</span> {beispiel.lautAr}
                    </p>
                  ) : null}
                  {beispiel.wortAr ? (
                    <p className="mt-0.5 text-sm leading-7 text-slate-800">
                      <span className="font-bold">نطق الكلمة:</span>{" "}
                      {beispiel.de.split("→")[1]?.split("(")[0]?.trim() || ""} = {beispiel.wortAr}
                    </p>
                  ) : null}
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
