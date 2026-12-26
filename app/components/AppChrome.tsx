"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import BottomNav from "@/app/components/home/BottomNav";

// Every page carries the same two ways out: a strip at the top with one clear
// way back, and the bar at the bottom for the four main doors. The strip is in
// the flow of the page, not floating over it, so it never covers a page's own
// header on a phone.
export default function AppChrome() {
  const path = usePathname() ?? "/";
  const router = useRouter();
  const isHome = path === "/";
  // A lesson page carries its own sticky bar with the way back, so the
  // global strip would only repeat it.
  const isLesson = /^\/kurs\/[^/]+$/.test(path);
  // A page that brings its own header (back, title, one side element) does not
  // get the plain strip as well.
  const hasOwnHeader = /^\/(lesen|hoeren|karten|mein-plan|fortschritt|woerterbuch|fehlerheft|sprechen|konto|schreiben|grammatik|kurs\/stufe)(\/|$)/.test(path);

  // The strip is in the flow, but a page's own sticky header has to know it is
  // there, or it parks on top of it while scrolling.
  useEffect(() => {
    document.body.dataset.back = isHome || isLesson || hasOwnHeader ? "off" : "on";
    return () => {
      document.body.dataset.back = "off";
    };
  }, [isHome, isLesson, hasOwnHeader]);

  return (
    <>
      {/* أول حاجة في ترتيب الـTab: لينك بيوصل لصاحب الصفحة على المحتوى نفسه،
          ومخفي لحد ما الكيبورد يوصله. */}
      <a
        href="#main"
        className="skip-link"
        onClick={(event) => {
          const main = document.querySelector("main");
          if (!main) return;
          event.preventDefault();
          main.setAttribute("tabindex", "-1");
          main.focus();
          main.scrollIntoView({ block: "start" });
        }}
      >
        تخطَّ إلى المحتوى
      </a>
      {isHome || isLesson || hasOwnHeader ? null : (
        <div className="back-strip">
          <button
            type="button"
            className="back-chip"
            onClick={() => {
              if (window.history.length > 1) router.back();
              else router.push("/");
            }}
          >
            <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
            رجوع
          </button>
          <noscript>
            <Link href="/" className="back-chip">
              الرئيسية
            </Link>
          </noscript>
        </div>
      )}
      <BottomNav />
    </>
  );
}
