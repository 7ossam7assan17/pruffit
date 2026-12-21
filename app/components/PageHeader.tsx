import Link from "next/link";
import type { ReactNode } from "react";

import BackChip from "@/app/components/BackChip";

// One header for every inner page: the way back, the page name, and at most one
// thing on the other side. It sticks to the top so the page name is still there
// when the student scrolls a long text, and it never cuts a title: the name
// takes a second line instead of three dots.
export type Crumb = { href?: string; label: string };

export default function PageHeader({
  title,
  side,
  crumbs,
  backLabel,
}: {
  title: string;
  side?: ReactNode;
  crumbs?: Crumb[];
  backLabel?: string;
}) {
  return (
    <div className="page-head">
      <div className="page-head-bar">
        <BackChip label={backLabel} />
        <h1 className="page-head-title">{title}</h1>
        {side ? <div className="page-head-side">{side}</div> : null}
      </div>
      {crumbs && crumbs.length > 0 ? (
        <nav className="page-crumbs" aria-label="مسار الصفحة">
          {crumbs.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`}>
              {index > 0 ? <span className="page-crumbs-sep" aria-hidden="true">›</span> : null}
              {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span>{crumb.label}</span>}
            </span>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
