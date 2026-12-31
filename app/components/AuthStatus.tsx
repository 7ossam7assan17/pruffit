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
      <div className="flex min-w-0 items-center gap-2">
        {/* The address is long and the row already carries six items, so the
            header shows the name before the @ and keeps the whole address in
            the tooltip instead of cutting it in the middle. */}
        <span className="min-w-0 max-w-[9rem] truncate text-xs text-slate-600" title={email} dir="ltr">
          {email.split("@")[0]}
        </span>
        <span className="shrink-0"><PremiumBadge /></span>
        {author && (
          <Link href="/panel" className="shrink-0 text-xs font-semibold text-[var(--green)] hover:underline">
            اللوحة
          </Link>
        )}
        <button
          type="button"
          onClick={signOut}
          className="shrink-0 text-xs font-semibold text-slate-600 hover:text-[var(--green)]"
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
