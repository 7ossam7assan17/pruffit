// Hossam's slogan, set as one block so the homepage hero and the Sprechen page
// use exactly the same treatment. Wording is fixed; do not rewrite it.
const MAIN = "كل غلطة بتتصحح قبل الامتحان، مش بعده.";
const SUB = "امتحن نفسك، واعرف غلطك، وصلّحه — قبل ما تدخل جوته.";

export default function SloganBand({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`rounded-3xl bg-blue-600 text-center shadow-sm ${
        compact ? "px-5 py-6 md:px-8 md:py-7" : "px-6 py-9 md:px-12 md:py-12"
      }`}
    >
      <p
        className={`font-extrabold text-white leading-tight ${
          compact ? "text-lg md:text-xl" : "text-2xl md:text-3xl"
        }`}
      >
        {MAIN}
      </p>
      <p
        className={`font-semibold text-blue-100 mt-2 leading-snug ${
          compact ? "text-xs md:text-sm" : "text-sm md:text-base"
        }`}
      >
        {SUB}
      </p>
    </div>
  );
}
