// The home banner cycles through three photos. The choice is a pure function of
// the clock, so every visitor inside the same three-hour window sees the same
// picture: no randomness, no per-user state, no client JavaScript.
export type HeroSlide = { src: string; alt: string };

export const HERO_SLIDES: HeroSlide[] = [
  { src: "/hero-absolvent.webp", alt: "خريجة بلبس جامعي تحتفل في حرم الجامعة وقت الغروب" },
  { src: "/hero-reise.webp", alt: "مسافر يتطلع إلى طائرة من نافذة صالة المطار وقت الغروب" },
  { src: "/hero-pass.webp", alt: "يدان تحملان جواز سفر وبطاقة صعود أمام شارع ألماني تقليدي" },
];

// Three hours, counted from the Unix epoch, so the switch happens at the same
// moment for everyone regardless of the visitor's time zone.
export const HERO_ROTATION_MS = 3 * 60 * 60 * 1000;

export function heroSlideIndex(now: number): number {
  const slot = Math.floor(now / HERO_ROTATION_MS);
  return ((slot % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
}

export function heroSlideAt(now: number): HeroSlide {
  return HERO_SLIDES[heroSlideIndex(now)];
}
