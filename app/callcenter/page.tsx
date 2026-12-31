import type { Metadata } from "next";

import AudioButton from "@/app/components/AudioButton";
import PageHeader from "@/app/components/PageHeader";
import { CALL_ABSCHNITTE, CALL_ANZAHL, CALL_DIALOGE } from "@/lib/callcenter";

export const metadata: Metadata = {
  title: "ألماني للكول سنتر — جمل ومكالمات جاهزة بالصوت",
  description:
    "ألماني لشغل الكول سنتر: جمل البداية والتحقق من البيانات وفهم المشكلة والمواعيد والإنهاء، ومكالمتان كاملتان بالترجمة العربية والصوت.",
  alternates: { canonical: "/callcenter" },
};

export default function CallcenterPage() {
  return (
    <main>
      <PageHeader
        title="ألماني للكول سنتر"
        crumbs={[{ href: "/", label: "الرئيسية" }, { label: "الكول سنتر" }]}
      />
      <div className="mx-auto w-full max-w-5xl px-4 pb-12 pt-4">
        <section className="mb-6 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
          <p className="text-sm leading-8 text-[var(--ink-soft)]">
            الجمل مرتّبة بترتيب المكالمة نفسها: تفتح، تتحقق من بيانات العميل، تفهم المشكلة، تعطي حلًا وموعدًا،
            ثم تنهي. كل جملة بصوتها الألماني، وتحتها معناها بالعربية، وبعد الجمل مكالمتان كاملتان.
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            {CALL_ANZAHL} جملة في {CALL_ABSCHNITTE.length} أقسام · {CALL_DIALOGE.length} مكالمة كاملة
          </p>
        </section>

        {CALL_ABSCHNITTE.map((abschnitt) => (
          <section key={abschnitt.id} className="mb-6">
            <h2 className="mb-1 text-base font-extrabold text-[var(--ink)]">
              {abschnitt.titel} <span className="text-xs font-normal text-[var(--muted)]" dir="ltr">{abschnitt.titelDe}</span>
            </h2>
            <p className="mb-3 text-xs leading-7 text-[var(--muted)]">{abschnitt.intro}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {abschnitt.phrasen.map((phrase) => (
                <li key={phrase.de} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
                  <p dir="ltr" className="text-right text-[15px] font-bold leading-7 text-[var(--ink)]">
                    {phrase.de}
                  </p>
                  <p className="mt-1 text-[13px] leading-7 text-[var(--ink-soft)]">{phrase.ar}</p>
                  {phrase.hinweis ? <p className="mt-1 text-[11px] leading-6 text-[var(--muted)]">{phrase.hinweis}</p> : null}
                  <div className="mt-2">
                    <AudioButton text={phrase.de} label="اسمع الجملة" compact />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="mb-4">
          <h2 className="mb-3 text-base font-extrabold text-[var(--ink)]">مكالمات كاملة</h2>
          {CALL_DIALOGE.map((dialog) => (
            <article key={dialog.id} className="mb-4 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)]">
              <header className="border-b border-[var(--line)] bg-[var(--paper)] px-4 py-3">
                <h3 className="text-sm font-extrabold text-[var(--ink)]">{dialog.titel}</h3>
                <p className="mt-0.5 text-[11px] text-[var(--muted)]">{dialog.situation}</p>
              </header>
              <ul>
                {dialog.zeilen.map((zeile, index) => (
                  <li key={index} className="border-b border-[var(--line)] px-4 py-3 last:border-0">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 shrink-0 rounded-full bg-black/5 px-2 py-0.5 text-[10px] font-bold text-[var(--muted)]">
                        {zeile.speaker === "Agent" ? "الوكيل" : "العميل"}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span dir="ltr" className="block text-right text-sm font-bold leading-7 text-[var(--ink)]">
                          {zeile.de}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] leading-7 text-[var(--ink-soft)]">{zeile.ar}</span>
                      </span>
                      <AudioButton text={zeile.de} label="اسمع" compact />
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
