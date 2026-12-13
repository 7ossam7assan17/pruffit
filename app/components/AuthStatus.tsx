"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { syncCardsQuietly } from "@/lib/cards-sync";

export default function AuthStatus() {
  const [email, setEmail] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sb = supabase();
    if (!sb) {
      setReady(true);
      return;
    }

    let active = true;

    sb.auth.getSession().then(({ data }) => {
      if (!active) return;
      setEmail(data.session?.user.email ?? null);
      setReady(true);
    });

    const { data: subscription } = sb.auth.onAuthStateChange((event, session) => {
      setEmail(session?.user.email ?? null);
      if (event === "SIGNED_IN") void syncCardsQuietly();
    });

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  async function signOut() {
    const sb = supabase();
    if (!sb) return;
    await sb.auth.signOut();
    setEmail(null);
  }

  if (!ready) return <span className="text-xs text-slate-400">…</span>;

  if (email) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-600 max-w-[10rem] truncate" title={email}>
          {email}
        </span>
        <button
          type="button"
          onClick={signOut}
          className="text-xs font-semibold text-slate-600 hover:text-blue-600"
        >
          خروج
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 text-xs font-semibold">
      <Link href="/login" className="text-slate-600 hover:text-blue-600">دخول</Link>
      <Link href="/signup" className="text-blue-600 hover:text-blue-700">حساب جديد</Link>
    </div>
  );
}
