import type { Metadata } from "next";
import Link from "next/link";

import { KIND_LABEL, search } from "@/lib/search";

export const metadata: Metadata = {
  title: "بحث",
  description: "ابحث في دروس المنصة وكلماتها وقواعدها ونصوص القراءة والاستماع.",
  robots: { index: false, follow: true },
};

export default async function SuchePage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const hits = query.length >= 2 ? search(query) : [];

  return (
    <main dir="rtl" className="app-home">
      <div className="app-shell">
        <header className="app-brand">
          <div className="app-brand-wrap">
            <Link href="/" className="app-brand-name" dir="ltr">
              Prü<span>Fit</span>
            </Link>
            <span className="app-brand-rule" aria-hidden="true" />
          </div>
        </header>

        <h1 className="sr-only">بحث</h1>

        <form action="/suche" role="search" className="app-search">
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="ابحث عن درس أو كلمة أو قاعدة"
            aria-label="ابحث عن درس أو كلمة أو قاعدة"
            autoFocus
          />
        </form>

        {query.length < 2 ? (
          <p className="app-hint">اكتب حرفين على الأقل، بالعربية أو بالألماني.</p>
        ) : hits.length === 0 ? (
          <p className="app-hint">لا نتيجة لـ«{query}». جرّب كلمة أقصر.</p>
        ) : (
          <section className="app-section">
            <h2 className="app-section-title">{hits.length} نتيجة</h2>
            <div className="app-card">
              {hits.map((hit) => (
                <Link key={`${hit.kind}-${hit.href}-${hit.title}`} href={hit.href} className="app-row">
                  <span className="app-row-text">
                    <span className="app-row-label">{hit.title}</span>
                    <span className="app-row-sub">
                      {KIND_LABEL[hit.kind]} · {hit.sub}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
