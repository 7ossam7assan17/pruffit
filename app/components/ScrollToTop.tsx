"use client";

// A new page starts at its first line. Browsers keep the old scroll position
// when the new page is opened from a long one, so a topic would open in the
// middle; the only case that keeps its place is going back to a page the reader
// was already on, which is what popstate means.

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function ScrollToTop() {
  const pathname = usePathname();
  const zurueck = useRef(false);
  const erster = useRef(true);

  useEffect(() => {
    function merken() {
      zurueck.current = true;
    }
    window.addEventListener("popstate", merken);
    return () => window.removeEventListener("popstate", merken);
  }, []);

  useEffect(() => {
    if (erster.current) {
      erster.current = false;
      return;
    }
    if (zurueck.current) {
      // Back or forward: the browser restores the old place itself.
      zurueck.current = false;
      return;
    }
    // A link that names a section still lands on that section.
    const hash = window.location.hash;
    if (hash.length > 1) {
      const ziel = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (ziel) {
        ziel.scrollIntoView({ block: "start", behavior: "auto" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}
