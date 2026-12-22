"use client";

import PageHeader from "@/app/components/PageHeader";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AuthStatus from "@/app/components/AuthStatus";
import { syncCardsQuietly } from "@/lib/cards-sync";
import {
  CARD_INTERVALS_DAYS,
  allCards,
  clearCards,
  dueCards,
  reviewCard,
  type CorrectionCard,
} from "@/lib/cards";

export default function KartenClient() {
  const [cards, setCards] = useState<CorrectionCard[]>([]);
  const [queue, setQueue] = useState<CorrectionCard[]>([]);
  const [index, setIndex] = useState(0);
  const [attempt, setAttempt] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    function load() {
      setCards(allCards());
      setQueue(dueCards());
      setReady(true);
    }

    load();
    // Signed in? Pull the account deck and push anything local it is missing.
    void syncCardsQuietly().then(() => {
      if (active) load();
    });

    return () => {
      active = false;
    };
  }, []);

  const current = queue[index];
  const total = cards.length;
  const due = useMemo(() => queue.length, [queue]);

  function reveal() {
    setRevealed(true);
  }

  function rate(rating: "easy" | "hard") {
    if (!current) return;
    reviewCard(current.id, rating);
    void syncCardsQuietly();

    const nextIndex = index + 1;
    if (nextIndex >= queue.length) {
      setFinished(true);
      setCards(allCards());
    } else {
      setIndex(nextIndex);
    }
    setAttempt("");
    setRevealed(false);
  }

  function restart() {
    const dueNow = dueCards();
    setQueue(dueNow);
    setIndex(0);
    setAttempt("");
    setRevealed(false);
    setFinished(false);
    setCards(allCards());
  }

  return (
    <main dir="rtl" className="bg-slate-50 text-slate-900">
      <PageHeader
        title="بطاقاتي"
        side={<AuthStatus />}
        crumbs={[
          { href: "/", label: "الرئيسية" },
          { href: "/mein-plan", label: "خطتي" },
          { label: "بطاقاتي" },
        ]}
      />

      <div className="max-w-3xl mx-auto px-4 mt-8 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <p className="text-sm text-slate-600 leading-relaxed">
            كل خطأ بيتصحح في أي مصحح على الموقع بيتحفظ هنا لوحده. راجع البطاقات المستحقة، اكتب الجملة الصحيحة، وبعدها قيّم نفسك: سهلة ولا صعبة.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <span className="text-sm bg-slate-100 rounded-xl px-4 py-2">
              إجمالي البطاقات: <strong>{total}</strong>
            </span>
            <span className="text-sm bg-[var(--icon-bg)] text-[var(--green)] rounded-xl px-4 py-2">
              مستحقة اليوم: <strong>{due}</strong>
            </span>
          </div>
        </div>

        {ready && total === 0 && (
          <div className="bg-white p-8 rounded-2xl border border-dashed border-slate-300 text-center text-slate-500">
            <p className="text-base font-bold text-slate-800">لا توجد بطاقات محفوظة بعد</p>
            <p className="mt-2 text-slate-600">لا توجد بطاقات بعد. صحح موضوعًا في <Link href="/grader" className="text-[var(--green)] underline">مصحح Schreiben</Link> أو سجّل كلامك في <Link href="/sprechen" className="text-[var(--green)] underline">محاكي المحادثة</Link>، وهتلاقي الأخطاء هنا.</p>
            <p className="mt-4 rounded-xl bg-[var(--icon-bg)] p-4 text-sm text-[var(--green)]">
              لديك اليوم مجانًا: ٣ تصحيحات كتابة + قراءة من غير حد + نصين استماع.
            </p>
            <Link
              href="/lesen"
              className="min-h-11 mt-4 inline-block rounded-xl bg-[var(--green-deep)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--green-lift)]"
            >
              ابدأ من هنا — تدريب قراءة
            </Link>
            <Link
              href="/preise"
              className="min-h-11 mt-4 inline-block rounded-xl border border-[var(--green)] px-4 py-2 text-sm font-semibold text-[var(--green)] hover:bg-[var(--icon-bg)]"
            >
              شوف الباقات
            </Link>
          </div>
        )}

        {ready && total > 0 && due === 0 && !finished && (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
            <p className="text-slate-700 font-semibold mb-2">لا توجد بطاقات مستحقة اليوم.</p>
            <p className="text-sm text-slate-500">أقرب مراجعة قادمة غدًا أو بعد بضعة أيام حسب تقييمك.</p>
            <button
              type="button"
              onClick={restart}
              className="mt-4 text-sm font-semibold text-[var(--green)] hover:underline"
            >
              تحديث
            </button>
          </div>
        )}

        {ready && current && !finished && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>بطاقة {index + 1} من {queue.length}</span>
              <span>مراجعات سابقة: {current.reviews}</span>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-700 mb-2">الجملة التي كانت خطأ:</h2>
              <p dir="ltr" className="p-4 rounded-xl bg-red-50 border border-red-100 text-slate-800 text-sm">
                {current.wrong}
              </p>
            </div>

            {!revealed && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    اكتب الجملة الصحيحة:
                  </label>
                  <textarea
                    dir="ltr"
                    rows={3}
                    value={attempt}
                    onChange={(event) => setAttempt(event.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-4 text-sm focus:ring-2 focus:ring-[var(--green)] outline-none"
                    placeholder="Schreib die richtige Version…"
                  />
                </div>
                <button
                  type="button"
                  onClick={reveal}
                  className="w-full bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white font-semibold py-4 rounded-xl transition"
                >
                  شوف الإجابة
                </button>
              </>
            )}

            {revealed && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-sm font-semibold text-slate-700 mb-2">الجملة الصحيحة:</h2>
                  <p dir="ltr" className="p-4 rounded-xl bg-[var(--icon-bg)] border border-emerald-100 text-slate-800 text-sm">
                    {current.right}
                  </p>
                </div>

                {attempt.trim() && (
                  <p className="text-xs text-slate-500">
                    إجابتك: <span dir="ltr" className="text-slate-700">{attempt.trim()}</span>
                  </p>
                )}

                {current.note && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 leading-relaxed">
                    <strong>الشرح:</strong> {current.note}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={() => rate("easy")}
                    className="flex-1 bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white font-semibold py-4 rounded-xl transition"
                  >
                    سهلة
                  </button>
                  <button
                    type="button"
                    onClick={() => rate("hard")}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-4 rounded-xl transition"
                  >
                    صعبة
                  </button>
                </div>
                <p className="text-xs text-slate-500 text-center">
                  سهلة بترجّع البطاقة بعد {CARD_INTERVALS_DAYS[Math.min(current.intervalIndex, CARD_INTERVALS_DAYS.length - 1)]} يوم، وصعبةة بترجّعها بكرة.
                </p>
              </div>
            )}
          </div>
        )}

        {finished && (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-4">
            <p className="text-lg font-bold text-emerald-700">خلصت بطاقات النهاردة 🎉</p>
            <p className="text-sm text-slate-600">
              إجمالي البطاقات عندك: {allCards().length}. ارجع بكرة تلاقي اللي مستحق.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center pt-2">
              <button
                type="button"
                onClick={restart}
                className="min-h-11 min-h-11 min-h-11 px-4 py-2 rounded-xl border border-slate-300 font-semibold hover:bg-slate-50 text-sm"
              >
                تحديث
              </button>
              <Link
                href="/grader"
                className="min-h-11 min-h-11 min-h-11 px-4 py-2 rounded-xl bg-[var(--green-deep)] text-white font-semibold text-sm hover:bg-[var(--green-lift)]"
              >
                صحح موضوع جديد
              </Link>
            </div>
          </div>
        )}

        {ready && total > 0 && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-sm text-slate-700">كل البطاقات</h2>
              <button
                type="button"
                onClick={() => {
                  clearCards();
                  setCards([]);
                  setQueue([]);
                  setFinished(false);
                }}
                className="text-xs text-red-600 hover:underline"
              >
                امسح الكل
              </button>
            </div>
            <ul className="space-y-2">
              {cards.slice(0, 20).map((card) => (
                <li key={card.id} className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 flex items-center justify-between gap-4">
                  <span dir="ltr" className="text-slate-700 truncate">{card.wrong}</span>
                  <span className="text-slate-400 shrink-0">
                    {card.dueAt <= Date.now() ? "مستحقة" : new Date(card.dueAt).toLocaleDateString("ar-EG-u-nu-latn")}
                  </span>
                </li>
              ))}
            </ul>
            {cards.length > 20 && (
              <p className="text-xs text-slate-500 mt-2">وباقي {cards.length - 20} بطاقة كمان.</p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
