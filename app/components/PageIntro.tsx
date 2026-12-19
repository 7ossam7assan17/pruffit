// Every page opens the same way: what it is, in one line, then the content.
// One spacing scale for the whole platform: 4 / 8 / 12 / 16 / 24 / 32.
export default function PageIntro({
  kicker,
  title,
  lead,
}: {
  kicker?: string;
  title: string;
  lead: string;
}) {
  return (
    <header className="mb-6">
      {kicker ? (
        <p className="text-xs font-normal tracking-[0.16em] text-slate-500">{kicker}</p>
      ) : null}
      <h1 className="mt-2 text-xl font-bold leading-8 text-slate-900">{title}</h1>
      <p className="mt-2 max-w-[46ch] text-sm leading-7 text-slate-600">{lead}</p>
    </header>
  );
}
