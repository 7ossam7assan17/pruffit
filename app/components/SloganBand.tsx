// Hossam's slogan, set as one block so the homepage hero and the Sprechen page
// use exactly the same treatment. Wording is fixed; do not rewrite it.
const S1 = "بص، لوحدك مفيش حد بيسمعك.";
const S2 = "احنا هنسمعك، ونصلح لك، ونعلمك، ونفهمك.";
const S3 = "يعني مش لجان.";
const S4 = "فكر كده، سجّل، وقول.";

export default function SloganBand({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`rounded-3xl bg-blue-600 text-center shadow-sm ${
        compact ? "px-5 py-6 md:px-8 md:py-7" : "px-6 py-9 md:px-12 md:py-12"
      }`}
    >
      <p
        className={`font-bold text-blue-50 leading-snug ${
          compact ? "text-sm md:text-base" : "text-lg md:text-xl"
        }`}
      >
        {S1}
      </p>
      <p
        className={`font-extrabold text-white leading-tight mt-2 ${
          compact ? "text-base md:text-xl" : "text-xl md:text-3xl"
        }`}
      >
        {S2}
      </p>
      <p
        className={`font-semibold text-blue-100 mt-2 ${
          compact ? "text-xs md:text-sm" : "text-sm md:text-base"
        }`}
      >
        {S3} {S4}
      </p>
    </div>
  );
}
