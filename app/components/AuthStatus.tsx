"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { syncCardsQuietly } from "@/lib/cards-sync";
import { PremiumBadge } from "@/app/components/PlanState";

export default function AuthStatus() {
  const [email, setEmail] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [author, setAuthor] = useState(false);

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
      if (data.session) {
        void sb
          .rpc("is_author")
          .then(({ data: flag }) => {
            if (active) setAuthor(flag === true);
          });
      }
    });

    const { data: subscription } = sb.auth.onAuthStateChange((event, session) => {
      setEmail(session?.user.email ?? null);
      if (event === "SIGNED_IN") {
        void syncCardsQuietly();
        void sb.rpc("is_author").then(({ data: flag }) => setAuthor(flag === true));
      }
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
        <PremiumBadge />
        {author && (
          <Link href="/panel" className="text-xs font-semibold text-[var(--green)] hover:underline">
            اللوحة
          </Link>
        )}
        <button
          type="button"
          onClick={signOut}
          className="text-xs font-semibold text-slate-600 hover:text-[var(--green)]"
        >
          خروج
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 text-xs font-semibold">
      <Link href="/login" className="flex min-h-11 items-center px-2 text-slate-600 hover:text-[var(--green)]">دخول</Link>
      <Link href="/signup" className="flex min-h-11 items-center px-2 text-[var(--green)] hover:text-[var(--green)]">حساب جديد</Link>
    </div>
  );
}
