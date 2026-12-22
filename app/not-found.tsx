import Link from "next/link";
import Mark from "@/app/components/Mark";

export const metadata = { title: "الصفحة غير موجودة" };

export default function NotFound() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center card-soft">
        <Mark className="w-12 mx-auto mb-4" />
        <h1 className="text-lg font-bold mb-2">هذه الصفحة غير موجودة</h1>
        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          قد يكون الرابط قديمًا أو فيه خطأ. ارجع إلى الصفحة الرئيسية واختر القسم الذي تريده.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 justify-center">
          <Link href="/" className="min-h-11 bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white font-semibold px-6 py-2 rounded-xl transition">
            الرئيسية
          </Link>
          <Link href="/mein-plan" className="min-h-11 bg-white border border-slate-300 hover:bg-slate-50 font-semibold px-6 py-2 rounded-xl transition">
            خطتي
          </Link>
        </div>
      </div>
    </main>
  );
}
