"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";

// One row per page view: the path, a random session label that lives only in
// this tab, and the time. No name, no device, no address. The author's own
// screens are not counted.

function sessionLabel(): string {
  try {
    const key = "pruffit.pv";
    const existing = window.sessionStorage.getItem(key);
    if (existing) return existing;
    const fresh = Math.random().toString(36).slice(2, 10);
    window.sessionStorage.setItem(key, fresh);
    return fresh;
  } catch {
    return "anon";
  }
}

export default function PageviewBeacon() {
  const pathname = usePathname();

  useEffect(() => {
    const sb = supabase();
    if (!sb || !pathname) return;
    if (pathname.startsWith("/panel")) return;
    void sb
      .from("pageviews")
      .insert({ path: pathname.slice(0, 120), session: sessionLabel() })
      .then(() => {
        // counting a visit must never get in the way of the page
      });
  }, [pathname]);

  return null;
}
