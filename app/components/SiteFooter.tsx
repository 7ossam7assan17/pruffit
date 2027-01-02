import Link from "next/link";

// The contact lines sit in one column: a single row with a separator wrapped
// badly on a phone and left a lone dot on the page.
export default function SiteFooter() {
  return (
    <footer dir="rtl" className="mt-10 border-t border-[var(--line)] bg-[var(--card)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-5 text-[var(--ink-soft)]">
        <p className="text-[13px]">PrüFit — منصة تدريب مستقلة، غير تابعة لمعهد جوته.</p>
        <div className="footer-contact flex flex-col items-start gap-1 text-xs leading-5">
          <span>بنها، محافظة القليوبية، مصر</span>
          <a dir="ltr" href="mailto:hossam.h.abdullah@gmail.com" className="hover:underline">
            hossam.h.abdullah@gmail.com
          </a>
          <a dir="ltr" href="tel:+201027806877" className="hover:underline">
            01027806877
          </a>
        </div>
        <nav className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
          <Link href="/about" className="hover:underline">
            عن المنصة
          </Link>
          <Link href="/terms" className="hover:underline">
            شروط الاستخدام
          </Link>
          <Link href="/privacy" className="hover:underline">
            الخصوصية
          </Link>
          <Link href="/refund" className="hover:underline">
            الاسترجاع والاستبدال
          </Link>
        </nav>
      </div>
    </footer>
  );
}
