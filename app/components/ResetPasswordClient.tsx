"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

// Landing page for a password recovery link. Supabase sends the tokens either
// in the URL fragment (implicit flow) or as a `code` (PKCE), and it sends an
// error instead when the link has expired or was already used. All three cases
// are handled here, and the page never pretends a link is good when it is not.

type Phase = "checking" | "ready" | "saving" | "expired" | "done" | "error";

export default function ResetPasswordClient() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("checking");
  const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  useEffect(() => {
    const client = supabase();
    if (!client) {
      setPhase("error");
      setMessage("الحسابات غير مهيأة على الموقع الآن.");
      return;
    }
    const auth = client.auth;

    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash.startsWith("#") ? window.location.hash.slice(1) : "";
    const hashParams = new URLSearchParams(hash);
    const errorCode = params.get("error_code") ?? hashParams.get("error_code");
    const errorText = params.get("error_description") ?? hashParams.get("error_description");
    const code = params.get("code");

    if (errorCode || errorText) {
      setPhase("expired");
      setMessage(
        errorCode === "otp_expired"
          ? "هذا الرابط انتهت صلاحيته أو استُخدم من قبل. اطلب رابطًا جديدًا."
          : "الرابط غير صالح. اطلب رابطًا جديدًا.",
      );
      return;
    }

    async function prepare() {
      if (code) {
        const { error } = await auth.exchangeCodeForSession(code);
        if (error) {
          setPhase("expired");
          setMessage("هذا الرابط انتهت صلاحيته أو استُخدم من قبل. اطلب رابطًا جديدًا.");
          return;
        }
      }

      // The implicit flow puts the tokens in the fragment; the client picks
      // them up on load, so wait a moment for the session before deciding.
      const { data } = await auth.getSession();
      if (data.session) {
        setPhase("ready");
        return;
      }

      // No session and no error: give the fragment parsing one more chance.
      await new Promise((resolve) => setTimeout(resolve, 1200));
      const retry = await auth.getSession();
      if (retry.data.session) {
        setPhase("ready");
        return;
      }
      setPhase("expired");
      setMessage("الرابط غير صالح أو انتهت صلاحيته. اطلب رابطًا جديدًا من صفحة تسجيل الدخول.");
    }

    void prepare();
  }, []);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const sb = supabase();
    if (!sb) return;
    if (password.length < 6) {
      setMessage("كلمة السر لازم تكون ٦ حروف على الأقل.");
      return;
    }
    if (password !== confirm) {
      setMessage("الخانتان غير متطابقتين.");
      return;
    }
    setPhase("saving");
    setMessage("");
    const { error } = await sb.auth.updateUser({ password });
    if (error) {
      setPhase("ready");
      setMessage(`لا أستطيع حفظ كلمة السر: ${error.message}`);
      return;
    }
    setPhase("done");
    setMessage("تغيّرت كلمة السر. نأخذك إلى لوحة التأليف…");
    setTimeout(() => {
      router.push("/panel");
    }, 1200);
  }

  return (
    <main dir="rtl" className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-bold text-slate-900">كلمة سر جديدة</h1>

      {phase === "checking" && <p className="mt-4 text-slate-600">نتأكد من الرابط…</p>}

      {(phase === "expired" || phase === "error") && (
        <div className="mt-4 space-y-4">
          <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">{message}</p>
          <Link href="/login" className="min-h-11 inline-flex rounded-xl bg-[var(--green-deep)] px-4 py-2 text-white">
            رجوع لتسجيل الدخول
          </Link>
        </div>
      )}

      {(phase === "ready" || phase === "saving" || phase === "done") && (
        <form onSubmit={save} className="mt-4 space-y-4">
          <label className="block text-sm">
            <span className="text-slate-700">كلمة السر الجديدة</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={phase !== "ready"}
              autoComplete="new-password"
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-2"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-700">تأكيد كلمة السر</span>
            <input
              type="password"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
              disabled={phase !== "ready"}
              autoComplete="new-password"
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-2"
            />
          </label>
          {message && (
            <p className={`text-sm ${phase === "done" ? "text-emerald-700" : "text-rose-700"}`}>{message}</p>
          )}
          <button
            type="submit"
            disabled={phase !== "ready"}
            className="w-full rounded-xl bg-[var(--green-deep)] py-4 font-semibold text-white disabled:opacity-60"
          >
            {phase === "saving" ? "نحفظ…" : "احفظ كلمة السر"}
          </button>
        </form>
      )}
    </main>
  );
}
