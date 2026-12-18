import Link from "next/link";

import { NAV_GROUPS } from "@/lib/nav";

// The menu button used by every page header below 1025px. It carries the same
// grouped destinations as the wide bar, so nothing disappears on a phone.
// It is a <details>/<summary> pair, so opening it costs no JavaScript.
export default function MobileMenu() {
  return (
    <details className="min-[1025px]:hidden" data-menu>
      <summary
        aria-label="القائمة"
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-base leading-none text-slate-700"
      >
        <span aria-hidden="true" className="menu-open">☰</span>
        <span aria-hidden="true" className="menu-close">×</span>
      </summary>
      <nav className="absolute inset-x-0 top-full z-30 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto max-w-5xl px-4 py-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.key} className="mb-4 last:mb-0">
              <p className="mb-2 text-xs font-bold text-slate-500">{group.label}</p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-0 text-sm leading-[1.6] text-slate-700">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="flex min-h-11 w-full items-center hover:text-[#1f5c4a]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>
    </details>
  );
}
