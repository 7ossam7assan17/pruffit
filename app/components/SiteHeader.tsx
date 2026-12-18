import Link from "next/link";

import AuthStatus from "@/app/components/AuthStatus";
import { NAV_GROUPS } from "@/lib/nav";

// The site header. Below 1025px everything lives behind one menu button; on a
// wide screen the bar carries five items and the rest sit in three menus, so the
// logo never gets squeezed and nothing wraps onto a second line.
//
// No JavaScript on the click path: every menu is a <details>/<summary> pair, so
// the browser opens and closes it itself. That keeps the first tap fast on a
// cold page, before React has hydrated anything. The small inline script below
// only closes a menu when the visitor taps outside it.
const GROUPS = NAV_GROUPS.filter((group) => group.key !== "account");
const ACCOUNT = NAV_GROUPS.find((group) => group.key === "account")?.links ?? [];

const MENU_SCRIPT = `(function(){
  var menus = document.querySelectorAll("details[data-menu]");
  function closeOthers(current){ for (var i=0;i<menus.length;i++){ if (menus[i]!==current) menus[i].open=false; } }
  for (var i=0;i<menus.length;i++){
    menus[i].addEventListener("toggle", function(){ if (this.open) closeOthers(this); });
  }
  document.addEventListener("pointerdown", function(e){
    for (var i=0;i<menus.length;i++){
      var d = menus[i];
      if (d.open && !d.contains(e.target)) d.open = false;
    }
  }, { passive: true });
})();`;

export default function SiteHeader({
  quietBrand = false,
  dark = false,
}: {
  quietBrand?: boolean;
  dark?: boolean;
} = {}) {
  return (
    <header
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
                : "text-lg text-[#1f5c4a]"
          }`}
        >
          PrüfFit
        </Link>

        {/* Wide screen: five items, three of them menus. */}
        <nav className="hidden min-[1025px]:flex items-center gap-2 text-sm font-medium text-slate-600">
          {GROUPS.map((group) => (
            <details key={group.key} className="relative" data-menu>
              <summary className="flex min-h-11 cursor-pointer items-center whitespace-nowrap rounded-lg px-4 py-2 hover:bg-slate-100 hover:text-[#1f5c4a]">
                {group.label} <span aria-hidden="true" className="ms-2">▾</span>
              </summary>
              <div className="absolute right-0 top-full z-40 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                {group.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block min-h-11 whitespace-nowrap rounded-lg px-4 py-2 text-sm leading-[1.6] text-slate-700 hover:bg-slate-50 hover:text-[#1f5c4a]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </details>
          ))}
          <Link
            href="/fortschritt"
            className="flex min-h-11 items-center whitespace-nowrap rounded-lg px-4 py-2 hover:bg-slate-100 hover:text-[#1f5c4a]"
          >
            تقدمي
          </Link>
        </nav>

        <div className="mr-auto flex shrink-0 items-center gap-2">
          <div className="hidden min-[1025px]:block">
            <AuthStatus />
          </div>
          <Link
            href="/grader"
            className="hidden min-h-11 items-center whitespace-nowrap rounded-lg bg-[#1f5c4a] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#184a3b] min-[1025px]:flex"
          >
            جرب التصحيح مجاناً
          </Link>

          {/* Below 1025px: one panel, grouped, every destination kept. */}
          <details className="min-[1025px]:hidden" data-menu>
            <summary
              aria-label="القائمة"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-base leading-none text-slate-700"
            >
              <span aria-hidden="true" className="menu-open">☰</span>
              <span aria-hidden="true" className="menu-close">×</span>
            </summary>
            <nav className="absolute inset-x-0 top-full z-30 border-t border-slate-200 bg-white shadow-sm">
              <div className="mx-auto max-w-6xl px-4 py-4">
                {[...GROUPS.map((g) => ({ title: g.label, links: g.links })), { title: "حسابي", links: ACCOUNT }].map(
                  (section) => (
                    <div key={section.title} className="mb-4 last:mb-0">
                      <p className="mb-2 text-xs font-bold text-slate-500">{section.title}</p>
                      <ul className="grid grid-cols-2 gap-x-4 gap-y-0 text-sm leading-[1.6] text-slate-700">
                        {section.links.map((link) => (
                          <li key={link.href}>
                            <Link href={link.href} className="flex min-h-11 w-full items-center hover:text-[#1f5c4a]">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ),
                )}
                <div className="flex items-center gap-2 pt-2">
                  <Link
                    href="/grader"
                    className="flex min-h-11 items-center rounded-lg bg-[#1f5c4a] px-4 py-2 text-sm font-semibold text-white"
                  >
                    جرب التصحيح مجاناً
                  </Link>
                  <AuthStatus />
                </div>
              </div>
            </nav>
          </details>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: MENU_SCRIPT }} />
    </header>
  );
}
