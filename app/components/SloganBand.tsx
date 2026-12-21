// The line under the hero title, set once so the homepage and the Sprechen page
// use the same treatment. Wording is fixed by the project owner; do not rewrite.
const SUB = "اتدرب على الألماني بشرح عربي، وكل غلطة بتتصحح قدامك — قبل ما تدخل جوته.";

export default function SloganBand({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`rounded-3xl bg-[var(--green-deep)] text-center shadow-sm ${
        compact ? "px-6 py-6 md:px-8 md:py-8" : "px-6 py-8 md:px-12 md:py-10"
      }`}
    >
      <p
        className={`font-bold text-white leading-relaxed ${
          compact ? "text-sm md:text-base" : "text-base md:text-lg"
        }`}
      >
        {SUB}
      </p>
    </div>
  );
}
