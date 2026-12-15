"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import AuthStatus from "@/app/components/AuthStatus";
import { NAV_GROUPS } from "@/lib/nav";

// The site header. Below 1025px everything lives behind one menu button; on a
// wide screen the bar carries five items and the rest sit in three menus, so the
// logo never gets squeezed and nothing wraps onto a second line.
const GROUPS = NAV_GROUPS.filter((group) => group.key !== "account");
const ACCOUNT = NAV_GROUPS.find((group) => group.key === "account")?.links ?? [];

export default function SiteHeader({
  quietBrand = false,
  dark = false,
}: {
  quietBrand?: boolean;
  dark?: boolean;
} = {}) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  // A menu that stays open after a tap somewhere else feels broken, so any tap
  // outside the header closes both menus.
  useEffect(() => {
    if (!openGroup && !mobileOpen) return;
    function onPointerDown(event: MouseEvent | TouchEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [openGroup, mobileOpen]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-30 backdrop-blur ${
        dark ? "border-b border-white/10 bg-[#0a1220]/70" : "border-b border-slate-200 bg-white/90"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link
          href="/"
          className={`shrink-0 whitespace-nowrap font-bold ${
            dark
              ? "text-sm tracking-[0.28em] text-white"
              : quietBrand
                ? "text-sm text-slate-400"
                : "text-xl text-blue-600"
          }`}
        >
          PrüfFit
        </Link>

        {/* Wide screen: five items, three of them menus. */}
        <nav className="hidden min-[1025px]:flex items-center gap-1 text-sm font-medium text-slate-600">
          {GROUPS.map((group) => (
            <div key={group.key} className="relative">
              <button
                type="button"
                aria-expanded={openGroup === group.key}
                onClick={() => setOpenGroup(openGroup === group.key ? null : group.key)}
                className="whitespace-nowrap rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-blue-600"
              >
                {group.label} ▾
              </button>
              {openGroup === group.key && (
                <div className="absolute right-0 top-full z-40 mt-1 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpenGroup(null)}
                      className="block whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/fortschritt" className="whitespace-nowrap rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-blue-600">
            تقدمي
          </Link>
        </nav>

        <div className="mr-auto flex shrink-0 items-center gap-2">
          <div className="hidden min-[1025px]:block">
            <AuthStatus />
          </div>
          <Link
            href="/grader"
            className="hidden whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 min-[1025px]:block"
          >
            جرب التصحيح مجاناً
          </Link>
          <button
            type="button"
            aria-label="القائمة"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-base leading-none text-slate-700 min-[1025px]:hidden"
          >
            {mobileOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {/* Below 1025px: one panel, grouped, every destination kept. */}
      {mobileOpen && (
        <nav className="border-t border-slate-200 bg-white min-[1025px]:hidden">
          <div className="mx-auto max-w-6xl px-4 py-3">
            {[...GROUPS.map((g) => ({ title: g.label, links: g.links })), { title: "حسابي", links: ACCOUNT }].map(
              (section) => (
                <div key={section.title} className="mb-3 last:mb-1">
                  <p className="mb-1 text-[11px] font-bold text-slate-400">{section.title}</p>
                  <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm text-slate-700">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1 hover:text-blue-600"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            )}
            <div className="flex items-center gap-2 pt-1">
              <Link
                href="/grader"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
              >
                جرب التصحيح مجاناً
              </Link>
              <AuthStatus />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
