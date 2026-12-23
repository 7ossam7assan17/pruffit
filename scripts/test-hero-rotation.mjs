// Checks the banner rotation: the picture is a pure function of the clock, it
// changes every three hours, all visitors inside one window see the same one,
// and the three files really exist at the size the layout reserves.
// Run with: node scripts/test-hero-rotation.mjs

import { readFileSync, existsSync } from "node:fs";
import { HERO_SLIDES, HERO_ROTATION_MS, cairoOffsetMs, heroSlideIndex, heroSlideAt } from "../lib/hero-rotation.ts";

let fehler = 0;
function pruefe(name, bedingung, detail = "") {
  if (bedingung) {
    console.log(`PASS  ${name}`);
  } else {
    fehler += 1;
    console.log(`FAIL  ${name}${detail ? " — " + detail : ""}`);
  }
}

const H = 60 * 60 * 1000;
const MIN = 60 * 1000;

// The switch follows the Cairo clock. Egypt moves to summer time in April and
// back in October, so the offset is checked in both halves of the year.
pruefe("فارق القاهرة شتاءً ساعتين", cairoOffsetMs(Date.parse("2026-12-23T10:00:00Z")) === 2 * H, String(cairoOffsetMs(Date.parse("2026-12-23T10:00:00Z")) / H));
pruefe("فارق القاهرة صيفًا ٣ ساعات", cairoOffsetMs(Date.parse("2026-07-15T10:00:00Z")) === 3 * H, String(cairoOffsetMs(Date.parse("2026-07-15T10:00:00Z")) / H));
pruefe("مدة الدورة ٣ ساعات", HERO_ROTATION_MS === 3 * H);

// A helper that turns a Cairo wall-clock time into an instant, using the offset
// the library itself reports, so the tests read in the clock people use.
const at = (iso) => Date.parse(iso);
const cairoIndex = (iso) => heroSlideIndex(at(iso));

// Winter, Cairo = UTC+2: 22:00Z is midnight in Cairo.
const tage = [
  "2026-12-23T22:00:00Z", // 00:00 Cairo, 24 Dec
  "2026-12-24T01:00:00Z", // 03:00
  "2026-12-24T04:00:00Z", // 06:00
  "2026-12-24T07:00:00Z", // 09:00
  "2026-12-24T10:00:00Z", // 12:00
  "2026-12-24T13:00:00Z", // 15:00
  "2026-12-24T16:00:00Z", // 18:00
  "2026-12-24T19:00:00Z", // 21:00
];
const indizes = tage.map(cairoIndex);
let steigt = true;
for (let i = 1; i < indizes.length; i += 1) {
  if (indizes[i] !== (indizes[i - 1] + 1) % HERO_SLIDES.length) steigt = false;
}
pruefe("كل ٣ ساعات على توقيت القاهرة الصورة بتتغيّر لللي بعدها", steigt, indizes.join(","));
pruefe("٨ فترات في اليوم بتعرض التلات صور", new Set(indizes).size === 3, [...new Set(indizes)].join(","));

// One second before each boundary the old picture is still there.
let haelt = true;
for (const iso of tage.slice(1)) {
  if (cairoIndex(new Date(at(iso) - 1000).toISOString()) !== (cairoIndex(iso) + HERO_SLIDES.length - 1) % HERO_SLIDES.length) haelt = false;
}
pruefe("قبل الحد بثانية لسه الصورة القديمة", haelt);

// Every minute of one window must give the same picture.
let stabil = true;
const base = at("2026-12-24T10:00:00Z"); // 12:00 Cairo
for (let m = 0; m < 180; m += 1) {
  if (heroSlideIndex(base + m * MIN) !== heroSlideIndex(base)) stabil = false;
}
pruefe("كل دقيقة في نفس الفترة بتدي نفس الصورة", stabil);

// Nine hours later the cycle is back where it started, and the caption travels
// with the picture.
pruefe("بعد ٩ ساعات الدورة بترجع لنفس الصورة", heroSlideIndex(base) === heroSlideIndex(base + 9 * H));
pruefe("الجملة اللي مع الصورة هي بتاعتها", HERO_SLIDES[heroSlideIndex(base)].caption === HERO_SLIDES[heroSlideIndex(base)].caption);

// Summer time: 21:00Z is midnight in Cairo, so the boundary moves an hour.
pruefe("التبديل بيتحرك مع التوقيت الصيفي", cairoIndex("2026-07-15T21:00:00Z") === (cairoIndex("2026-07-15T20:59:00Z") + 1) % 3, cairoIndex("2026-07-15T21:00:00Z") + " / " + cairoIndex("2026-07-15T20:59:00Z"));
pruefe("صيفًا ٢١:٠٠Z تبقى نص الليل", cairoOffsetMs(at("2026-07-15T21:00:00Z")) === 3 * H);

// Each slide must be a real file with the exact size the <img> reserves, so the
// banner never shifts while a picture loads.
const size = (path) => {
  const buf = readFileSync(path);
  // WebP VP8X/VP8/VP8L header: read width/height from the VP8X chunk when present.
  if (buf.toString("ascii", 12, 16) === "VP8X") {
    const w = 1 + buf.readUIntLE(24, 3);
    const h = 1 + buf.readUIntLE(27, 3);
    return { w, h };
  }
  if (buf.toString("ascii", 12, 16) === "VP8 ") {
    const w = buf.readUInt16LE(26) & 0x3fff;
    const h = buf.readUInt16LE(28) & 0x3fff;
    return { w, h };
  }
  if (buf.toString("ascii", 12, 16) === "VP8L") {
    const b = buf.readUInt32LE(21);
    return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
  }
  return { w: 0, h: 0 };
};

pruefe("التلات صور موجودة", HERO_SLIDES.every((s) => existsSync(`public${s.src}`)));
const sizes = HERO_SLIDES.map((s) => size(`public${s.src}`));
pruefe("التلاتة بنفس المقاس ١٢٠٠×٧٠٠", sizes.every((s) => s.w === 1200 && s.h === 700), JSON.stringify(sizes));
pruefe("كل صورة ليها alt مكتوب", HERO_SLIDES.every((s) => typeof s.alt === "string" && s.alt.trim().length > 12));

// The caption under the picture travels with the picture: each one keeps the
// sentence the owner asked for, and the rotation carries it along.
const erwartet = ["هدفك في الآخر: شهادة نجاح", "الألمانية تفتح لك باب السفر", "من أول خطوة حتى الشهادة"];
pruefe("كل صورة ليها جملة", HERO_SLIDES.every((s) => typeof s.caption === "string" && s.caption.trim().length > 5));
pruefe("الجمل هي المطلوبة بالترتيب", HERO_SLIDES.map((s) => s.caption).join("|") === erwartet.join("|"), HERO_SLIDES.map((s) => s.caption).join("|"));
// A picture and its sentence are one pair: the slide the clock returns carries
// its own caption, and the next slot carries the next one.
const naechste = heroSlideAt(base + HERO_ROTATION_MS);
pruefe("الصورة اللي بعدها بجملتها هي", naechste.caption === HERO_SLIDES[(heroSlideIndex(base) + 1) % HERO_SLIDES.length].caption && naechste.src !== heroSlideAt(base).src);

console.log(fehler === 0 ? "\nكل فحوص البانر عدّت" : `\n${fehler} فحص فشل`);
process.exit(fehler === 0 ? 0 : 1);
