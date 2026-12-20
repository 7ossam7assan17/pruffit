"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import BottomNav from "@/app/components/home/BottomNav";

// Every page carries the same two ways out: the bar at the bottom for the four
// main doors, and one clear way back for everything else. A page that is not the
// home screen always shows the back chip, so a student who landed deep in the
// grammar map is never stuck there.

export default function AppChrome() {
  const path = usePathname() ?? "/";
  const router = useRouter();
  const isHome = path === "/";

  return (
    <>
      {isHome ? null : (
        <button
          type="button"
          className="back-chip"
          onClick={() => {
            if (window.history.length > 1) router.back();
            else router.push("/");
          }}
          aria-label="رجوع"
        >
          <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
          رجوع
        </button>
      )}
      <BottomNav />
      <noscript>
        <Link href="/" className="back-chip">
          الرئيسية
        </Link>
      </noscript>
    </>
  );
}
