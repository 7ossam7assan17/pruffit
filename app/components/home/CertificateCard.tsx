import Link from "next/link";

import Icon from "./Icons";

// A cream card with a gold hairline and a drawn seal: it should read as a
// certificate, not as a disabled button. Nothing here copies the Goethe mark.

export default function CertificateCard({ unlocked = false }: { unlocked?: boolean }) {
  return (
    <Link
      href="/zertifikat"
      className="hd-cert group block p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-normal tracking-[0.28em] text-[var(--gold-ink)]">PRÜFFIT</p>
          <h3 className="mt-2 text-2xl font-bold text-[var(--ink)]">شهادة PrüfFit</h3>
          <p className="mt-2 text-sm font-normal text-[var(--muted)]">
            جاهزية امتحان جوته <span dir="ltr">B1</span>
          </p>
        </div>

        <span className="relative flex h-16 w-16 shrink-0 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-[var(--gold)]/50" />
          <span className="absolute inset-[8px] rounded-full border border-dashed border-[var(--gold)]/35" />
          <Icon name="seal" className="h-7 w-7 text-[var(--gold-ink)]" strokeWidth={1.1} />
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-[var(--line)] pt-4 text-xs font-normal text-[var(--muted)]">
        <span>الاسم</span>
        <span className="text-left text-[var(--ink)]">—</span>
        <span>التاريخ</span>
        <span className="text-left text-[var(--ink)]">يوم ما تعدّي</span>
        <span>درجة PrüfFit</span>
        <span className="text-left text-[var(--ink)]">60 من 100 أو أكتر</span>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm font-normal text-[var(--muted)]">
          بتتفتح عند 60 في الأجزاء الأربعة
        </p>
        <span className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] px-2 py-2 text-xs font-normal text-[var(--muted)]">
          <Icon name="lock" className="h-3.5 w-3.5" strokeWidth={1.4} />
          {unlocked ? "مفتوحة" : "مقفولة"}
        </span>
      </div>
    </Link>
  );
}
