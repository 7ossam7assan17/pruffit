"use client";

import { useState } from "react";
import Link from "next/link";

import { NAV_GROUPS } from "@/lib/nav";

// The menu button used by every page header below 1025px. It carries the same
// grouped destinations as the wide bar, so nothing disappears on a phone.
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-[1025px]:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label="القائمة"
        onClick={() => setOpen((value) => !value)}
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-base leading-none text-slate-700"
      >
        {open ? "×" : "☰"}
      </button>
      {open && (
        <nav className="absolute inset-x-0 top-full z-30 border-b border-slate-200 bg-white shadow-sm">
          <div className="mx-auto max-w-5xl px-4 py-3">
            {NAV_GROUPS.map((group) => (
              <div key={group.key} className="mb-3 last:mb-0">
                <p className="mb-1 text-[11px] font-bold text-slate-400">{group.label}</p>
                <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm text-slate-700">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} onClick={() => setOpen(false)} className="block py-1 hover:text-blue-600">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
