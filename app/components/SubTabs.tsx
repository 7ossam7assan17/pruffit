"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Two pages that belong to one subject sit behind one tab strip, so the menu can
// carry a single row for both without hiding either of them.
export default function SubTabs({ tabs }: { tabs: { href: string; label: string }[] }) {
  const path = usePathname() ?? "/";
  return (
    <nav className="sub-tabs" aria-label="أقسام الصفحة">
      {tabs.map((tab) => (
        <Link key={tab.href} href={tab.href} className={`sub-tab${path === tab.href ? " is-on" : ""}`}>
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
