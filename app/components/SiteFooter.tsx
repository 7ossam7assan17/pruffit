import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer dir="rtl" className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-slate-500">
        <p>PrüfFit — منصة تدريب مستقلة، مش تابعة لمعهد جوته.</p>
        <nav className="flex gap-4">
          <Link href="/terms" className="inline-block py-2 hover:text-slate-800 hover:underline">
            شروط الاستخدام
          </Link>
          <Link href="/privacy" className="inline-block py-2 hover:text-slate-800 hover:underline">
            الخصوصية
          </Link>
        </nav>
      </div>
    </footer>
  );
}
