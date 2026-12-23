export default function LimitNote({ text }: { text: string }) {
  return (
    <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
      <p>{text}</p>
      <a href="/preise" className="mt-2 inline-flex font-semibold text-amber-900 underline">
        اطّلع على الاشتراك
      </a>
    </div>
  );
}
