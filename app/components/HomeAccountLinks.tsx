"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

// The home page is static, so the login link is decided here once the browser
// knows whether there is a session.
export default function HomeAccountLinks() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    const sb = supabase();
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => setSignedIn(Boolean(data.session)));
    const { data } = sb.auth.onAuthStateChange((_event, session) => setSignedIn(Boolean(session)));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <p className="app-links">
      <Link href="/preise">الباقات</Link>
      <span aria-hidden="true">·</span>
      {signedIn ? <Link href="/konto">حسابي</Link> : <Link href="/login">تسجيل الدخول</Link>}
      <span aria-hidden="true">·</span>
      <Link href="/einloesen">فعّل كود</Link>
    </p>
  );
}
