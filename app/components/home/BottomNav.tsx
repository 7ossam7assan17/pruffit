"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import MenuIcon from "@/app/components/home/MenuIcon";
import type { MenuIconName } from "@/lib/nav";

// The bar that stays at the bottom on a phone: the five doors a student opens
// all day, in the order he meets them. It sits on every page, so nobody has to
// go back to the top to move.
const ITEMS: { href: string; label: string; icon: MenuIconName; match: string[] }[] = [
  { href: "/", label: "الرئيسية", icon: "book-open", match: ["/"] },
  { href: "/kurs", label: "الدروس", icon: "notebook-tabs", match: ["/kurs"] },
  { href: "/mein-plan", label: "خطتي", icon: "map", match: ["/mein-plan"] },
  { href: "/werkzeuge", label: "الأدوات", icon: "notebook-tabs", match: ["/werkzeuge", "/grammatik", "/woerterbuch", "/fehlerheft", "/sprechen", "/satzbau"] },
  { href: "/konto", label: "حسابي", icon: "user", match: ["/konto"] },
  { href: "/support", label: "الدعم", icon: "life-buoy", match: ["/support"] },
];

export default function BottomNav() {
  const path = usePathname() ?? "/";

  return (
    <nav className="app-nav" aria-label="التنقل السريع">
      {ITEMS.map((item) => {
        const active = item.match.includes(path) || (item.href !== "/" && path.startsWith(`${item.href}/`));
        return (
          <Link key={item.href} href={item.href} className={`app-nav-item${active ? " is-active" : ""}`}>
            <MenuIcon name={item.icon} className="h-[19px] w-[19px]" />
            <span>{item.label}</span>
            <span className="app-nav-bar" aria-hidden="true" />
          </Link>
        );
      })}
    </nav>
  );
}
