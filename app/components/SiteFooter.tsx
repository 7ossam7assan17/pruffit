import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer dir="rtl" className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-slate-500">
        <div className="min-w-0">
          <p>PrüfFit — منصة تدريب مستقلة، مش تابعة لمعهد جوته.</p>
          <p className="mt-1 text-xs leading-6">بنها، محافظة القليوبية، مصر</p>
          <p className="mt-1 text-xs leading-6">
            للتواصل:{" "}
            <a dir="ltr" href="mailto:hossam.h.abdullah@gmail.com" className="hover:text-slate-800 hover:underline">
              hossam.h.abdullah@gmail.com
            </a>{" "}
            ·{" "}
            <a dir="ltr" href="tel:+201027806877" className="hover:text-slate-800 hover:underline">
              01027806877
            </a>
          </p>
        </div>
        <nav className="flex flex-wrap gap-4">
          <Link href="/terms" className="inline-block py-2 hover:text-slate-800 hover:underline">
            شروط الاستخدام
          </Link>
          <Link href="/privacy" className="inline-block py-2 hover:text-slate-800 hover:underline">
            الخصوصية
          </Link>
          <Link href="/refund" className="inline-block py-2 hover:text-slate-800 hover:underline">
            الاسترجاع والاستبدال
          </Link>
        </nav>
      </div>
    </footer>
  );
}
