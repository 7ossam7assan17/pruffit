// Checks the banner rotation: the picture is a pure function of the clock, it
// changes every three hours, all visitors inside one window see the same one,
// and the three files really exist at the size the layout reserves.
// Run with: node scripts/test-hero-rotation.mjs

import { readFileSync, existsSync } from "node:fs";
import { HERO_SLIDES, HERO_ROTATION_MS, heroSlideIndex, heroSlideAt } from "../lib/hero-rotation.ts";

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
const start = 0; // Unix epoch, a slot boundary

pruefe("في الأول الصورة رقم ١", heroSlideIndex(start) === 0);
pruefe("بعد ٣ ساعات تبقى الصورة رقم ٢", heroSlideIndex(start + 3 * H) === 1);
pruefe("بعد ٦ ساعات تبقى الصورة رقم ٣", heroSlideIndex(start + 6 * H) === 2);
pruefe("بعد ٩ ساعات ترجع للأولى", heroSlideIndex(start + 9 * H) === 0);
pruefe("نفس الفترة = نفس الصورة", heroSlideIndex(start + 3 * H + 1) === 1 && heroSlideIndex(start + 3 * H + 2 * H + 59 * 60 * 1000) === 1);
pruefe("التبديل بيحصل بالظبط على الحد", heroSlideIndex(start + 3 * H - 1) === 0 && heroSlideIndex(start + 3 * H) === 1);
pruefe("مدة الدورة ٣ ساعات", HERO_ROTATION_MS === 3 * H);

// Every visitor inside one window must land on the same picture, whatever the
// second: sample the whole window minute by minute.
let stabil = true;
const base = 12 * 3 * H;
for (let m = 0; m < 180; m += 1) {
  if (heroSlideIndex(base + m * 60 * 1000) !== heroSlideIndex(base)) stabil = false;
}
pruefe("كل دقيقة في نفس النافذة بتدي نفس الصورة", stabil);

// A full cycle must show the three pictures and then repeat.
const seen = [];
for (let i = 0; i < 6; i += 1) seen.push(heroSlideIndex(base + i * 3 * H));
pruefe("الدورة الكاملة بتعرض التلاتة بالترتيب", seen.join(",") === "0,1,2,0,1,2", seen.join(","));
pruefe("الصورة اللي بترجع من الدالة موجودة في القايمة", HERO_SLIDES.includes(heroSlideAt(base + 3 * H)));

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
pruefe("الجملة بتتبدل مع الصورة", heroSlideAt(base + 3 * H).caption === erwartet[1] && heroSlideAt(base + 6 * H).caption === erwartet[2] && heroSlideAt(base + 9 * H).caption === erwartet[0]);

console.log(fehler === 0 ? "\nكل فحوص البانر عدّت" : `\n${fehler} فحص فشل`);
process.exit(fehler === 0 ? 0 : 1);
