// The home banner cycles through three photos. The choice is a pure function of
// the clock, so every visitor inside the same three-hour window sees the same
// picture: no randomness, no per-user state, no client JavaScript.
export type HeroSlide = { src: string; alt: string; caption: string };

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/hero-absolvent.webp",
    alt: "خريجة بلبس جامعي تحتفل في حرم الجامعة وقت الغروب",
    caption: "هدفك في الآخر: شهادة نجاح",
  },
  {
    src: "/hero-reise.webp",
    alt: "مسافر يتطلع إلى طائرة من نافذة صالة المطار وقت الغروب",
    caption: "الألمانية تفتح لك باب السفر",
  },
  {
    src: "/hero-pass.webp",
    alt: "يدان تحملان جواز سفر وبطاقة صعود أمام شارع ألماني تقليدي",
    caption: "من أول خطوة حتى الشهادة",
  },
];

// Three hours on the Cairo clock: the picture changes at 12, 3, 6 and 9, morning
// and night, whatever the visitor's own time zone is. Everyone sees the same one.
export const HERO_ROTATION_MS = 3 * 60 * 60 * 1000;

const CAIRO = "Africa/Cairo";

// How far Cairo is ahead of UTC at that moment. Egypt moves to summer time in
// April and back in October, so the offset is read from the calendar rather than
// assumed to be two hours.
export function cairoOffsetMs(now: number): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: CAIRO,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(now));
  const field = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const wallClock = Date.UTC(
    field("year"),
    field("month") - 1,
    field("day"),
    field("hour"),
    field("minute"),
    field("second"),
  );
  return wallClock - Math.floor(now / 1000) * 1000;
}

export function heroSlideIndex(now: number): number {
  const slot = Math.floor((now + cairoOffsetMs(now)) / HERO_ROTATION_MS);
  return ((slot % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
}

export function heroSlideAt(now: number): HeroSlide {
  return HERO_SLIDES[heroSlideIndex(now)];
}
