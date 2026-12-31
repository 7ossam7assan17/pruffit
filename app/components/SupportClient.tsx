"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import PageHeader from "@/app/components/PageHeader";
import { ChevronLeft } from "@/app/components/home/MenuIcon";
import { supabase } from "@/lib/supabase";
import { SUPPORT_WHATSAPP, SUPPORT_WHATSAPP_LABEL, sendSupport } from "@/lib/support";

// Support: two ways to reach a human, on one page. WhatsApp for a quick
// question, and a form that lands in the database for anything that needs the
// details, with an optional screenshot.

async function shrink(file: File): Promise<string | null> {
  const url = URL.createObjectURL(file);
  try {
    const image = await new Promise<HTMLImageElement | null>((resolve) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => resolve(null);
      element.src = url;
    });
    if (!image) return null;
    const width = image.naturalWidth || 1100;
    const height = image.naturalHeight || 800;
    const scale = Math.min(1, 1100 / width);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    let quality = 0.72;
    let data = canvas.toDataURL("image/jpeg", quality);
    while (data.length > 1400000 && quality > 0.34) {
      quality -= 0.12;
      data = canvas.toDataURL("image/jpeg", quality);
    }
    return data.length <= 1900000 ? data : null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function SupportClient() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [body, setBody] = useState("");
  const [shot, setShot] = useState<string | null>(null);
  const [shotName, setShotName] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [note, setNote] = useState("");
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const sb = supabase();
    if (!sb) return;
    void sb.auth.getSession().then(({ data }) => {
      const mail = data.session?.user.email ?? null;
      setEmail(mail);
      if (mail) setContact((current) => (current ? current : mail));
    });
  }, []);

  async function pickShot(file: File | null) {
    setNote("");
    if (!file) {
      setShot(null);
      setShotName("");
      return;
    }
    if (!file.type.startsWith("image/")) {
      setNote("الملف لازم يكون صورة.");
      return;
    }
    const data = await shrink(file);
    if (!data) {
      setNote("الصورة كبيرة جدًا. جرّب صورة أصغر.");
      return;
    }
    setShot(data);
    setShotName(file.name);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2) {
      setNote("اكتب اسمك.");
      return;
    }
    if (contact.trim().length < 5) {
      setNote("اكتب إيميلك أو رقم واتساب حتى نرد عليك.");
      return;
    }
    if (body.trim().length < 5) {
      setNote("اكتب المشكلة في سطر أو أكثر.");
      return;
    }
    setBusy(true);
    setNote("");
    const result = await sendSupport({ name, contact, body, shot, email });
    setBusy(false);
    if (!result.ok) {
      if (result.reason && result.reason.includes("support_rate_limited")) {
        setNote("وصلتنا رسائل كثيرة من هذا الجهاز اليوم. جرّب بعد قليل، أو راسلنا على واتساب.");
      } else {
        setNote("تعذّر الإرسال الآن. جرّب مرة أخرى، أو راسلنا على واتساب من الزر أعلى الصفحة.");
      }
      return;
    }
    setDone(true);
  }

  return (
    <main dir="rtl" className="app-home">
      <div className="app-shell">
        <PageHeader
          title="الدعم"
          crumbs={[{ href: "/", label: "الرئيسية" }, { label: "الدعم" }]}
        />

        <section className="app-section">
          <div className="app-card app-pad">
            <p className="app-row-label">واتساب مباشر</p>
            <p className="app-row-sub">أسرع طريق: اكتب على واتساب ووصّل صورتك أو سؤالك في نفس المحادثة.</p>
            <a
              href={`https://wa.me/${SUPPORT_WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
              className="app-wa"
            >
              <span>راسلنا على واتساب</span>
              <span dir="ltr" className="app-wa-num">
                {SUPPORT_WHATSAPP_LABEL}
              </span>
            </a>
            <p className="app-hint">الرقم نفسه: 0102 780 6877 من داخل مصر.</p>
          </div>
        </section>

        {done ? (
          <section className="app-section">
            <div className="app-card app-pad">
              <p className="app-ok-title">وصلنا، هنرد عليك في أقرب وقت.</p>
              <p className="app-row-sub">
                وصلتنا رسالتك باسمك ووسيلة التواصل التي كتبتها. لا تحتاج إلى إعادة الإرسال.
              </p>
              <div className="app-inline">
                <Link href="/" className="app-mini-btn">
                  الرئيسية
                </Link>
                <button
                  type="button"
                  className="app-mini-btn app-mini-ghost"
                  onClick={() => {
                    setDone(false);
                    setBody("");
                    setShot(null);
                    setShotName("");
                    setNote("");
                  }}
                >
                  رسالة أخرى
                </button>
              </div>
            </div>
          </section>
        ) : (
          <section className="app-section">
            <h2 className="app-section-title">أو ابعت رسالة من هنا</h2>
            <form className="app-card app-pad" onSubmit={submit}>
              <label className="app-field">
                <span>الاسم</span>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="اسمك كما تحب أن نناديك به"
                  maxLength={80}
                />
              </label>
              <label className="app-field">
                <span>وسيلة التواصل (إيميل أو واتساب)</span>
                <input
                  value={contact}
                  onChange={(event) => setContact(event.target.value)}
                  placeholder="name@example.com أو 01xxxxxxxxx"
                  dir="ltr"
                  maxLength={120}
                />
              </label>
              <label className="app-field">
                <span>المشكلة</span>
                <textarea
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  placeholder="اكتب ما حدث، وفي أي صفحة، وماذا كنت تتوقع."
                  maxLength={4000}
                />
              </label>
              <div className="app-field">
                <span>صورة الشاشة (اختياري)</span>
                <div className="app-file-row">
                  <label htmlFor="support-shot" className="app-mini-btn">
                    اختيار صورة
                  </label>
                  <input
                    id="support-shot"
                    type="file"
                    accept="image/*"
                    onChange={(event) => void pickShot(event.target.files?.[0] ?? null)}
                    className="app-file-hidden"
                  />
                  <span className="app-row-sub">{shot ? "الصورة جاهزة للإرسال" : "لم تختر صورة بعد"}</span>
                </div>
              </div>
              {shot ? (
                <div className="app-shot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shot} alt="صورة الشاشة المرفقة" />
                  <div className="app-shot-bar">
                    <span className="app-row-sub" dir="ltr">
                      {shotName}
                    </span>
                    <button type="button" className="app-mini-btn app-mini-ghost" onClick={() => void pickShot(null)}>
                      إزالة
                    </button>
                  </div>
                </div>
              ) : null}
              {note ? <p className="app-note">{note}</p> : null}
              <button type="submit" className="app-send" disabled={busy}>
                {busy ? "نرسل…" : "ابعت الرسالة"}
              </button>
              <p className="app-hint">
                نستخدم الاسم ووسيلة التواصل للرد على مشكلتك فقط، ولا ننشر شيئًا منها.
              </p>
            </form>
          </section>
        )}

        <section className="app-section">
          <div className="app-card">
            <Link href="/konto" className="app-row">
              <span className="app-row-text">
                <span className="app-row-label">حسابي</span>
                <span className="app-row-sub">بيانات الحساب والاشتراك</span>
              </span>
              <span className="app-row-chevron">
                <ChevronLeft />
              </span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
