"use client";

import MobileMenu from "@/app/components/MobileMenu";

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
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="font-bold text-blue-600 text-lg shrink-0">PrüfFit</Link>
            <div className="flex items-center gap-4">
            <AuthStatus />
            <span className="text-xs font-medium bg-amber-50 text-amber-700 min-h-11 min-h-11 px-4 py-2 rounded-full">
            بطاقاتي — للمراجعة
            </span>
            </div>
          </div>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-4 gap-y-2 min-w-0 pb-2 text-xs [&_a]:text-xs sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <Link href="/grader" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              مصحح Schreiben
            </Link>
            <Link href="/fortschritt" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              تقدمي
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 mt-8 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h1 className="text-lg font-bold mb-2">بطاقاتي</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            كل خطأ بيتصحح في أي مصحح على الموقع بيتحفظ هنا لوحده. راجع البطاقات المستحقة، اكتب الجملة الصح، وبعدها قيّم نفسك: سهلة ولا صعبة.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <span className="text-sm bg-slate-100 rounded-xl px-4 py-2">
              إجمالي البطاقات: <strong>{total}</strong>
            </span>
            <span className="text-sm bg-blue-50 text-blue-700 rounded-xl px-4 py-2">
              مستحقة النهاردة: <strong>{due}</strong>
            </span>
          </div>
        </div>

        {ready && total === 0 && (
          <div className="bg-white p-8 rounded-2xl border border-dashed border-slate-300 text-center text-slate-500">
            <p className="text-slate-600">لسه مفيش بطاقات. صحح موضوع في <Link href="/grader" className="text-blue-600 underline">مصحح Schreiben</Link> أو سجّل كلامك في <Link href="/sprechen" className="text-blue-600 underline">محاكي المحادثة</Link>، وهتلاقي الأخطاء هنا.</p>
            <p className="mt-4 rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
              عندك النهاردة مجانًا: ٣ تصحيحات كتابة + قراءة من غير حد + نصين استماع.
            </p>
            <Link
              href="/preise"
              className="min-h-11 mt-4 inline-block rounded-xl border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
            >
              شوف الباقات
            </Link>
          </div>
        )}

        {ready && total > 0 && due === 0 && !finished && (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
            <p className="text-slate-700 font-semibold mb-2">مفيش بطاقات مستحقة النهاردة.</p>
            <p className="text-sm text-slate-500">أقرب مراجعة جاية بكرة أو بعد كام يوم حسب تقييمك.</p>
            <button
              type="button"
              onClick={restart}
              className="mt-4 text-sm font-semibold text-blue-600 hover:underline"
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
              <h2 className="text-sm font-semibold text-slate-700 mb-2">الجملة اللي كانت غلط:</h2>
              <p dir="ltr" className="p-4 rounded-xl bg-red-50 border border-red-100 text-slate-800 text-sm">
                {current.wrong}
              </p>
            </div>

            {!revealed && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    اكتب الجملة الصح:
                  </label>
                  <textarea
                    dir="ltr"
                    rows={3}
                    value={attempt}
                    onChange={(event) => setAttempt(event.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Schreib die richtige Version…"
                  />
                </div>
                <button
                  type="button"
                  onClick={reveal}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition"
                >
                  شوف الإجابة
                </button>
              </>
            )}

            {revealed && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-sm font-semibold text-slate-700 mb-2">الجملة الصح:</h2>
                  <p dir="ltr" className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-slate-800 text-sm">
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
                    className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-4 rounded-xl transition"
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
                  سهلة بترجّع البطاقة بعد {CARD_INTERVALS_DAYS[Math.min(current.intervalIndex, CARD_INTERVALS_DAYS.length - 1)]} يوم، وصعبة بترجّعها بكرة.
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
                className="min-h-11 min-h-11 min-h-11 px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700"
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
