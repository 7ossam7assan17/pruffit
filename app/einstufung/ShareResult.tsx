"use client";

import { useCallback, useRef, useState } from "react";

const SITE = "pruffit.vercel.app";

interface Props {
  level: string;
  levelAr: string;
  correct: number;
  total: number;
}

// The share card is drawn on the phone itself, so it uses the same Arabic font
// the page already loaded and needs no server image route.
export default function ShareResult({ level, levelAr, correct, total }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [note, setNote] = useState<string | null>(null);

  const shareUrl = useCallback(() => {
    if (typeof window === "undefined") return `https://${SITE}/einstufung`;
    return `${window.location.origin}/einstufung/ergebnis?level=${level}&c=${correct}&t=${total}`;
  }, [level, correct, total]);

  const draw = useCallback(async () => {
    const canvas = canvasRef.current ?? document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    try {
      await document.fonts.ready;
    } catch {
      // font loading is best effort; the fallback still draws Arabic
    }

    const gradient = ctx.createLinearGradient(0, 0, 1080, 1350);
    gradient.addColorStop(0, "#0f6b5c");
    gradient.addColorStop(1, "#14806e");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1080, 1350);

    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath();
    ctx.arc(900, 180, 260, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = "right";
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 64px Cairo, system-ui, sans-serif";
    ctx.fillText("PrüFit", 980, 150);

    ctx.font = "bold 52px Cairo, system-ui, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillText("اختبار تحديد المستوى", 980, 240);

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 320px Cairo, system-ui, sans-serif";
    ctx.fillText(level, 540, 660);

    ctx.font = "bold 64px Cairo, system-ui, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillText(levelAr, 540, 760);

    ctx.font = "bold 70px Cairo, system-ui, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(`${correct} من ${total} صحيحة`, 540, 930);

    ctx.font = "44px Cairo, system-ui, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.fillText("جرّبه مجانًا دون تسجيل", 540, 1080);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 56px Cairo, system-ui, sans-serif";
    ctx.fillText(SITE, 540, 1240);

    return canvas;
  }, [level, levelAr, correct, total]);

  const shareImage = useCallback(async () => {
    const canvas = await draw();
    if (!canvas) {
      setNote("لا أستطيع تجهيز الصورة على هذا المتصفح.");
      return;
    }
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) {
      setNote("لا أستطيع تجهيز الصورة على هذا المتصفح.");
      return;
    }
    const file = new File([blob], `pruffit-${level}.png`, { type: "image/png" });
    const nav = navigator as Navigator & { canShare?: (data: { files?: File[] }) => boolean };
    if (nav.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text: `مستواي في اختبار تحديد المستوى ${level} — جرّبه على ${SITE}` });
        return;
      } catch {
        // the user cancelled or sharing failed: fall through to a download
      }
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `pruffit-${level}.png`;
    link.click();
    URL.revokeObjectURL(url);
    setNote("تم تنزيل الصورة — يمكنك إرسالها في واتساب أو تليجرام.");
  }, [draw, level]);

  const copyLink = useCallback(async () => {
    const url = shareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setNote("نُسخ الرابط.");
    } catch {
      setNote(url);
    }
  }, [shareUrl]);

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`مستواي في اختبار تحديد المستوى ${level} على PrüFit: ${shareUrl()}`)}`;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
      <h2 className="font-bold mb-2">شارك نتيجتك</h2>
      <p className="text-xs text-slate-500 mb-4">
        صورة فيها مستواك واسم الموقع، أو رابط يفتح النتيجة نفسها.
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={shareImage}
          className="min-h-11 text-xs font-semibold bg-[var(--green-deep)] hover:bg-slate-800 text-white min-h-11 min-h-11 px-4 py-2 rounded-lg transition"
        >
          شاركها كصورة
        </button>
        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="min-h-11 text-xs font-semibold bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white min-h-11 min-h-11 px-4 py-2 rounded-lg transition"
        >
          واتساب
        </a>
        <button
          type="button"
          onClick={copyLink}
          className="min-h-11 text-xs font-semibold bg-white border border-slate-300 hover:bg-slate-50 min-h-11 min-h-11 px-4 py-2 rounded-lg transition"
        >
          انسخ لينك النتيجة
        </button>
      </div>
      {note && <p className="text-xs text-slate-500 mt-2 break-all">{note}</p>}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
