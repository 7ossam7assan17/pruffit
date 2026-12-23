"use client";

import PageIntro from "@/app/components/PageIntro";
import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

import { FAMILIEN, chipById, judgeOrder, rolleAr, type Chip } from "@/lib/satzbau";
import { zieheVariante } from "@/lib/rotation";

const ROLLE_COLOR: Record<string, { bg: string; text: string; border: string }> = {
  subjekt: { bg: "#e0f2fe", text: "#075985", border: "#0ea5e9" },
  verb: { bg: "#e0e7ff", text: "#3730a3", border: "#6366f1" },
  objekt: { bg: "#fef3c7", text: "#92400e", border: "#f59e0b" },
  pp: { bg: "#dcfce7", text: "#166534", border: "#10b981" },
  zeit: { bg: "#ede9fe", text: "#5b21b6", border: "#8b5cf6" },
  art: { bg: "#fce7f3", text: "#9d174d", border: "#ec4899" },
};

function colorOf(chip: Chip | null) {
  return ROLLE_COLOR[chip?.rolle ?? "subjekt"] ?? ROLLE_COLOR.subjekt;
}

interface DragState {
  chipId: string;
  from: number | null; // slot index it came from, null when it came from the tray
  originX: number;
  originY: number;
}

export default function SatzbauClient() {
  const [familieId, setFamilieId] = useState(FAMILIEN[0].id);
  const familie = useMemo(() => FAMILIEN.find((item) => item.id === familieId) ?? FAMILIEN[0], [familieId]);
  const [varianteId, setVarianteId] = useState<string | null>(null);
  const scenario = useMemo(
    () => (varianteId ? familie.varianten.find((item) => item.id === varianteId) ?? null : null),
    [familie, varianteId],
  );
  const [placed, setPlaced] = useState<(string | null)[]>([]);
  const [drag, setDrag] = useState<DragState | null>(null);
  const [hoverSlot, setHoverSlot] = useState<number | null>(null);
  const [reject, setReject] = useState<string>("");
  const ghostRef = useRef<HTMLDivElement | null>(null);
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const frameRef = useRef<number | null>(null);

  // every visit (and every "جملة أخرى") draws a sentence that has not been seen yet
  function neueJmla(fid: string) {
    const gewaehlt = FAMILIEN.find((item) => item.id === fid) ?? FAMILIEN[0];
    setVarianteId(zieheVariante(gewaehlt.id, gewaehlt.varianten.map((item) => item.id)));
  }

  useEffect(() => {
    neueJmla(familieId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [familieId]);

  useEffect(() => {
    if (!scenario) return;
    setPlaced(Array(scenario.slots.length).fill(null));
    setDrag(null);
    setHoverSlot(null);
  }, [varianteId, scenario]);

  const verdict = useMemo(
    () => (scenario ? judgeOrder(scenario, placed) : { ok: false, notes: [] as string[] }),
    [scenario, placed],
  );

  if (!scenario) {
    return (
      <main dir="rtl" className="min-h-screen bg-slate-50 px-4 pt-16 text-center text-sm text-slate-500">
        نجهّز جملة جديدة…
      </main>
    );
  }

  const tray = scenario.chips.filter((chip) => !placed.includes(chip.id));
  const placedChips = placed.map((id) => chipById(scenario, id));
  const filled = placedChips.filter(Boolean).length;
  const complete = filled === scenario.slots.length;

  function startDrag(event: React.PointerEvent, chip: Chip, from: number | null) {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    startRef.current = { x: event.clientX, y: event.clientY };
    setDrag({
      chipId: chip.id,
      from,
      originX: rect.left,
      originY: rect.top,
    });
    setHoverSlot(null);
  }

  // The ghost follows the finger through the element itself, once per frame:
  // no React state per move, so the drag stays smooth on a phone.
  function moveDrag(event: React.PointerEvent) {
    if (!drag) return;
    const start = startRef.current;
    const ghost = ghostRef.current;
    if (start && ghost) {
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        ghost.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
    }
    const target = document.elementFromPoint(event.clientX, event.clientY);
    const slot = target?.closest("[data-slot]") as HTMLElement | null;
    const next = slot ? Number(slot.dataset.slot) : null;
    setHoverSlot((current) => (current === next ? current : next));
  }

  function endDrag(event: React.PointerEvent) {
    if (!drag || !scenario) return;
    const target = document.elementFromPoint(event.clientX, event.clientY);
    const slotEl = target?.closest("[data-slot]") as HTMLElement | null;
    const slotIndex = slotEl ? Number(slotEl.dataset.slot) : null;

    const chip = chipById(scenario, drag.chipId);
    const targetSlot = slotIndex !== null ? scenario.slots[slotIndex] : null;
    // A part only lands in a slot that matches what it is: "nach Berlin" is a
    // place, so it cannot sit in the time slot and produce a wrong warning.
    if (chip && chip.korrekt === false) {
      setReject(chip.ablehnungAr ?? `«${chip.text}» ليست صحيحة في هذه الجملة.`);
      setDrag(null);
      setHoverSlot(null);
      window.setTimeout(() => setReject(""), 6000);
      return;
    }
    if (chip && targetSlot?.rolle && targetSlot.rolle !== chip.rolle) {
      setReject(`«${chip.text}» جزء ${chip.etikettAr ?? rolleAr(chip.rolle)} — هذه الخانة ${targetSlot.labelAr}.`);
      setDrag(null);
      setHoverSlot(null);
      window.setTimeout(() => setReject(""), 3000);
      return;
    }
    setReject("");

    setPlaced((current) => {
      const next = [...current];
      if (slotIndex !== null) {
        const occupant = next[slotIndex];
        if (drag.from === null) {
          next[slotIndex] = drag.chipId;
        } else {
          // moving inside the sentence: swap the two slots
          next[slotIndex] = drag.chipId;
          next[drag.from] = occupant ?? null;
        }
      } else if (drag.from !== null) {
        next[drag.from] = null;
      }
      return next;
    });

    setDrag(null);
    setHoverSlot(null);
  }

  const draggedChip = drag ? chipById(scenario, drag.chipId) : null;
  const draggedColor = colorOf(draggedChip);

  const sentence = placedChips
    .map((chip) => chip?.text ?? "")
    .filter(Boolean)
    .join(" ");

  const ppChip = placedChips.find((chip) => chip?.rolle === "pp") ?? null;

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16" style={{ touchAction: "pan-y" }}>
      <header className="relative border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <Link href="/" className="shrink-0 text-lg font-bold text-[var(--green)]">PrüFit</Link>
          <div className="hidden min-[1025px]:flex items-center gap-4 text-xs font-medium text-slate-600">
            <Link href="/grammatik" className="hover:text-[var(--green)]">خريطة القواعد</Link>
            <Link href="/fortschritt" className="hover:text-[var(--green)]">تقدمي</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 pt-6">
        <PageIntro
          kicker="SATZBAU"
          title="خريطة الجملة الحية"
          lead="اسحب أجزاء الجملة وانظر كيف يُضبط الترتيب."
        />

        <div className="mt-4 flex flex-wrap gap-2">
          {FAMILIEN.map((item) => (
            <button
              key={item.id}
              onClick={() => setFamilieId(item.id)}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                item.id === familieId
                  ? "border-[var(--green)] bg-[var(--green-deep)] text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              {item.titelAr}
            </button>
          ))}
        </div>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-slate-900">{familie.titelAr}</p>
              <p dir="ltr" className="text-xs text-slate-500">{familie.titelDe}</p>
            </div>
            <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600">
              <span dir="ltr">{filled}/{scenario.slots.length}</span>
            </span>
          </div>
          <p className="mt-2 text-sm leading-7 text-slate-700">{familie.kurzAr}</p>
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
            <p className="text-xs text-slate-500">كل مرة تفتح فيها الصفحة تأتيك جملة من بنك القاعدة هذا، مختلفة عن التي قبلها حتى ينتهي البنك.</p>
            <button
              type="button"
              onClick={() => neueJmla(familieId)}
              className="shrink-0 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800"
            >
              جملة أخرى
            </button>
          </div>
        </section>

        {/* the sentence, rebuilt on every drop */}
        <section className="mt-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-slate-500">الجملة الآن</p>
          <p dir="ltr" className="min-h-[42px] text-right text-lg font-semibold leading-relaxed text-slate-900">
            {sentence || <span className="text-sm font-normal text-slate-400">… ما زالت فارغة</span>}
          </p>
          {complete && (
            <p
              className={`mt-2 rounded-xl px-4 py-2 text-sm ${
                verdict.ok
                  ? "bg-[var(--icon-bg)] text-[var(--green)]"
                  : "bg-amber-50 text-amber-900"
              }`}
            >
              {verdict.ok ? `الترتيب والمعنى صحيحان: ${scenario.satz}` : verdict.notes[0]}
            </p>
          )}
        </section>

        {/* the slots: real drop targets, they take a finger */}
        <section className="mt-4">
          <div className={`grid grid-cols-2 gap-2 ${scenario.slots.length > 4 ? "sm:grid-cols-5" : "sm:grid-cols-4"}`}>
            {scenario.slots.map((slot, index) => {
              const chip = placedChips[index];
              const color = colorOf(chip);
              const isHover = hoverSlot === index;
              return (
                <div
                  key={slot.id}
                  data-slot={index}
                  className={`flex min-h-[64px] flex-col items-center justify-center rounded-2xl border-2 border-dashed px-2 py-2 text-center transition ${
                    isHover ? "border-[var(--green)] bg-[var(--icon-bg)]" : "border-slate-300 bg-white"
                  }`}
                >
                  <span className="mb-2 text-xs font-bold text-slate-500">
                    {slot.labelAr}
                    {slot.labelDe && <span dir="ltr" className="mr-2 font-normal text-slate-400">{slot.labelDe}</span>}
                  </span>
                  {chip ? (
                    <button
                      onPointerDown={(event) => startDrag(event, chip, index)}
                      onPointerMove={moveDrag}
                      onPointerUp={endDrag}
                      onPointerCancel={endDrag}
                      className="w-full touch-none select-none rounded-xl px-2 py-2 text-center text-sm font-bold"
                      style={{ background: color.bg, color: color.text, border: `1.5px solid ${color.border}` }}
                    >
                      <span dir="ltr">{chip.text}</span>
                      <span className="mt-2 block text-xs font-normal text-slate-500">{chip.etikettAr ?? rolleAr(chip.rolle)}</span>
                    </button>
                  ) : (
                    <span className="text-xs text-slate-300">ضع الجزء هنا</span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {reject && (
          <p className="mt-2 rounded-xl bg-rose-50 px-4 py-2 text-sm text-rose-900">{reject}</p>
        )}

        {/* the tray */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="mb-2 text-xs font-semibold text-slate-500">الأجزاء — اسحبها لفوق</p>
          <div className="flex flex-wrap gap-2">
            {tray.length === 0 && <span className="text-xs text-slate-400">وُضعت كل الأجزاء.</span>}
            {tray.map((chip) => {
              const color = colorOf(chip);
              return (
                <button
                  key={chip.id}
                  onPointerDown={(event) => startDrag(event, chip, null)}
                  onPointerMove={moveDrag}
                  onPointerUp={endDrag}
                  onPointerCancel={endDrag}
                  className="touch-none select-none rounded-xl px-4 py-2 text-sm font-bold shadow-sm"
                  style={{ background: color.bg, color: color.text, border: `1.5px solid ${color.border}` }}
                >
                  <span dir="ltr">{chip.text}</span>
                  <span className="mt-2 block text-xs font-normal text-slate-500">{chip.etikettAr ?? rolleAr(chip.rolle)}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* why the case is what it is */}
        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="mb-2 text-xs font-semibold text-slate-500">لماذا كُتبت الجملة هكذا؟</p>
          {familie.id === "wechsel" || familie.id === "wechsel-dat" ? (
            ppChip ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span
                    className="rounded-full px-4 py-2 text-xs font-bold"
                    style={{ background: colorOf(ppChip).bg, color: colorOf(ppChip).text }}
                    dir="ltr"
                  >
                    {ppChip.fall}
                  </span>
                  <span className="text-sm text-slate-700" dir="ltr">{ppChip.text}</span>
                </div>
                <p className="text-sm leading-7 text-slate-700">
                  {scenario.hinweise[ppChip.id] ?? ppChip.grundAr}
                </p>
              </div>
            ) : (
              <p className="text-sm text-slate-500">ضع جزء المكان (an die Wand أو an der Wand) وانظر كيف تتغير الحالة.</p>
            )
          ) : (
            <div className="space-y-2">
              {complete ? (
                <p className="text-sm leading-7 text-slate-700">
                  الترتيب المحايد: <span dir="ltr" className="font-semibold">{scenario.satz}</span>
                </p>
              ) : (
                <p className="text-sm leading-7 text-slate-700">
                  واصل كل الخانات، وبعدها يظهر الترتيب المحايد لهذه الجملة.
                </p>
              )}
              {verdict.notes.length > 0 ? (
                <ul className="space-y-2 text-sm text-amber-900">
                  {verdict.notes.map((note) => (
                    <li key={note} className="rounded-lg bg-amber-50 px-4 py-2">{note}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[var(--green)]">
                  الفعل في المكان الثاني، وبعده الزمن ثم الطريقة ثم المكان — هذا الترتيب المحايد.
                </p>
              )}
            </div>
          )}
        </section>

        <p className="mt-4 text-xs text-slate-500">
          السحب شغال بالإصبع على الهاتف وبالماوس على الكمبيوتر. إذا وُضع الجزء خطأً، فاسحبه مرة أخرى أو أعده إلى الخانة.
        </p>
      </div>

      {/* the finger ghost */}
      {drag && draggedChip && (
        <div
          ref={ghostRef}
          className="pointer-events-none fixed z-50 rounded-xl px-4 py-2 text-sm font-bold shadow-lg"
          style={{
            left: drag.originX,
            top: drag.originY,
            transform: "translate3d(0, 0, 0)",
            willChange: "transform",
            background: draggedColor.bg,
            color: draggedColor.text,
            border: `1.5px solid ${draggedColor.border}`,
            opacity: 0.95,
          }}
        >
          <span dir="ltr">{draggedChip.text}</span>
        </div>
      )}
    </main>
  );
}
