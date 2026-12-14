export default function Loading() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-4">
        <div className="h-6 w-40 rounded-lg bg-slate-200 animate-pulse" />
        <div className="h-28 rounded-2xl bg-slate-200 animate-pulse" />
        <div className="h-40 rounded-2xl bg-slate-200 animate-pulse" />
        <p className="text-xs text-slate-400 text-center">بنجهز الصفحة…</p>
      </div>
    </main>
  );
}
