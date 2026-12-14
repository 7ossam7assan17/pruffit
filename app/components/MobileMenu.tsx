"use client";

import { useState } from "react";
import Link from "next/link";

// On the narrowest phones the header links do not fit on one line, so they move
// behind this button. Nothing is removed: the panel carries the same
// destinations the wide header shows, plus the rest of the site.
const LINKS: { href: string; label: string }[] = [
  { href: "/lesen", label: "محاكي القراءة" },
  { href: "/hoeren", label: "محاكي الاستماع" },
  { href: "/grader", label: "مصحح Schreiben" },
  { href: "/sprechen", label: "محاكي المحادثة" },
  { href: "/pruefung", label: "امتحان كامل بالوقت" },
  { href: "/modellsatz", label: "تدريب بالوقت" },
  { href: "/fortschritt", label: "تقدمي" },
  { href: "/wortbilder", label: "بطاقات الكلمات بالصور" },
  { href: "/karten", label: "بطاقاتي" },
  { href: "/plan", label: "خطة الأسبوع" },
  { href: "/fehler", label: "خريطة الأخطاء" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-[361px]:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label="القائمة"
        onClick={() => setOpen((value) => !value)}
        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-base leading-none text-slate-700"
      >
        {open ? "×" : "☰"}
      </button>
      {open && (
        <nav className="absolute inset-x-0 top-full z-30 border-b border-slate-200 bg-white shadow-sm">
          <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-x-3 gap-y-1 px-4 py-2 text-[11px] font-medium text-slate-700">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)} className="block py-1 hover:text-blue-600">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
