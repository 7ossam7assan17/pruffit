import type { Metadata } from "next";

import PageHeader from "@/app/components/PageHeader";
import { SAETZE, SAETZE_THEMEN } from "@/lib/saetze";
import SaetzeClient from "./SaetzeClient";

export const metadata: Metadata = {
  title: "مكتبة الجمل الألمانية — بالترجمة والصوت",
  description:
    "جمل ألمانية شائعة جاهزة للاستخدام، بترجمتها العربية وصوتها، مقسّمة على مواقف الحياة اليومية والعمل، وقابلة للبحث والحفظ.",
  alternates: { canonical: "/saetze" },
};

export default function SaetzePage() {
  return (
    <main>
      <PageHeader
        title="مكتبة الجمل"
        crumbs={[{ href: "/", label: "الرئيسية" }, { label: "الجمل" }]}
      />
      <div className="mx-auto w-full max-w-5xl px-4 pb-12 pt-4">
        <section className="mb-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
          <p className="text-sm leading-8 text-[var(--ink-soft)]">
            جمل كاملة تستخدمها كما هي، مرتّبة على مواقف: التحيات، البيت، العمل، السفر، الصحة، الهاتف. ابحث
            بالألماني أو بالعربي، اسمع الجملة، واحفظ ما تحتاجه في قائمتك.
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">{SAETZE.length} جملة الآن، والدفعات القادمة تُضاف إلى نفس المكتبة.</p>
        </section>
        <SaetzeClient saetze={SAETZE} themen={SAETZE_THEMEN} />
      </div>
    </main>
  );
}
