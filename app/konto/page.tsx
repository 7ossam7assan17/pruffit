"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import PageHeader from "@/app/components/PageHeader";
import { ChevronLeft } from "@/app/components/home/MenuIcon";
import ThemeToggle from "@/app/components/ThemeToggle";
import { usePlanState } from "@/app/components/PlanState";
import { supabase } from "@/lib/supabase";

// حسابي: who you are signed in as, what your subscription covers, and the one
// setting that changes how the whole platform looks.

export default function KontoPage() {
  const plan = usePlanState();
  const [email, setEmail] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sb = supabase();
    if (!sb) {
      setReady(true);
      return;
    }
    void sb.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user.email ?? null);
      setReady(true);
    });
  }, []);

  async function signOut() {
    const sb = supabase();
    if (!sb) return;
    await sb.auth.signOut();
    setEmail(null);
  }

  const expires = plan.expiresAt ? new Date(plan.expiresAt).toLocaleDateString("ar-EG-u-nu-latn") : null;

  return (
    <main dir="rtl" className="app-home">
      <div className="app-shell">
        <PageHeader
          title="حسابي"
          crumbs={[{ href: "/", label: "الرئيسية" }, { label: "حسابي" }]}
        />

        <section className="app-section">
          <div className="app-card app-pad">
            {!ready ? (
              <p className="app-row-sub">بنجيب بيانات حسابك…</p>
            ) : email ? (
              <>
                <p className="app-row-label" dir="ltr">
                  {email}
                </p>
                <p className="app-row-sub">
                  {plan.paid ? `الباقة الكاملة${expires ? ` لحد ${expires}` : ""}` : "الحساب المجاني"}
                </p>
              </>
            ) : (
              <>
                <p className="app-row-label">انت مش مسجل دخول</p>
                <p className="app-row-sub">سجّل عشان خطتك وستريكك يفضلوا معاك على أي جهاز.</p>
                <div className="app-inline">
                  <Link href="/login" className="app-mini-btn">
                    تسجيل الدخول
                  </Link>
                  <Link href="/signup" className="app-mini-btn app-mini-ghost">
                    حساب جديد
                  </Link>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="app-section">
          <h2 className="app-section-title">شكل المنصة</h2>
          <div className="app-card app-pad">
            <ThemeToggle />
            <p className="app-row-sub mt-2">الوضع الغامق بيشتغل على كل الصفحات، والاختيار بيتحفظ في حسابك.</p>
          </div>
        </section>

        <section className="app-section">
          <h2 className="app-section-title">الاشتراك</h2>
          <div className="app-card">
            <Link href="/einloesen" className="app-row">
              <span className="app-row-text">
                <span className="app-row-label">فعّل كود</span>
                <span className="app-row-sub">كود التفعيل بيفتح الباقة الكاملة</span>
              </span>
              <span className="app-row-chevron">
                <ChevronLeft />
              </span>
            </Link>
            <Link href="/preise" className="app-row">
              <span className="app-row-text">
                <span className="app-row-label">الباقات والأسعار</span>
                <span className="app-row-sub">449 جنيه لـ3 شهور، وأول 100 حساب بـ299</span>
              </span>
              <span className="app-row-chevron">
                <ChevronLeft />
              </span>
            </Link>
            {email ? (
              <button type="button" onClick={() => void signOut()} className="app-row app-row-button">
                <span className="app-row-text">
                  <span className="app-row-label">تسجيل الخروج</span>
                  <span className="app-row-sub">الخطة والستريك بيفضلوا محفوظين في حسابك</span>
                </span>
              </button>
            ) : null}
          </div>
        </section>
      </div>

    </main>
  );
}
