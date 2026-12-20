// Checks the three promises the rotation makes:
//   1. two attempts in a row are not the same set,
//   2. the draw is stable inside one attempt (same seed, same order),
//   3. a fresh round starts only when the pool is used up, and it keeps the
//      previous set out.
// Run with: npm run test:rotation

import { mischen, zieheAus } from "../lib/rotation.ts";

const speicher = new Map();
globalThis.window = {
  localStorage: {
    getItem: (key) => (speicher.has(key) ? speicher.get(key) : null),
    setItem: (key, value) => speicher.set(key, String(value)),
    removeItem: (key) => speicher.delete(key),
  },
};

let fehler = 0;
function pruefe(name, bedingung, detail = "") {
  if (bedingung) {
    console.log(`PASS  ${name}`);
  } else {
    fehler += 1;
    console.log(`FAIL  ${name}${detail ? " — " + detail : ""}`);
  }
}

const pool = Array.from({ length: 20 }, (_, i) => ({ id: `q${i}` }));
const key = (item) => item.id;

// 1 — two attempts in a row are a different mix
const erste = zieheAus("test-quiz", pool, key, 10);
const zweite = zieheAus("test-quiz", pool, key, 10);
const setA = new Set(erste.map(key));
const setB = new Set(zweite.map(key));
const gleich = setA.size === setB.size && [...setA].every((id) => setB.has(id));
pruefe("المحاولة التانية مش نفس الأسئلة العشرة", !gleich);
pruefe("المحاولة التانية بتجيب أسئلة جديدة من البنك", [...setB].some((id) => !setA.has(id)));
pruefe("العدد 10 في المحاولتين", erste.length === 10 && zweite.length === 10);

// 2 — the draw is stable inside one attempt
const a = mischen(pool, "papier-42").map(key);
const b = mischen(pool, "papier-42").map(key);
pruefe("نفس المحاولة = نفس الترتيب", JSON.stringify(a) === JSON.stringify(b));
const c = mischen(pool, "papier-43").map(key);
pruefe("محاولة تانية = ترتيب مختلف", JSON.stringify(a) !== JSON.stringify(c));

// 3 — the pool runs out, then a new round starts and keeps the last set out
speicher.clear();
const klein = Array.from({ length: 6 }, (_, i) => ({ id: `k${i}` }));
const runde1 = zieheAus("test-klein", klein, key, 3).map(key);
const runde2 = zieheAus("test-klein", klein, key, 3).map(key);
const alle = new Set([...runde1, ...runde2]);
pruefe("الدورة الأولى بتغطي البنك كله قبل التكرار", alle.size === 6, `شوهد ${alle.size} من 6`);
const runde3 = zieheAus("test-klein", klein, key, 3).map(key);
pruefe("بداية دورة جديدة مش نفس المجموعة اللي قبلها", JSON.stringify([...runde3].sort()) !== JSON.stringify([...runde2].sort()));
pruefe("الدورة الجديدة من نفس البنك", runde3.every((id) => klein.some((item) => item.id === id)));

console.log(fehler === 0 ? "كل الفحوص عدّت" : `${fehler} فحص فشل`);
process.exit(fehler === 0 ? 0 : 1);
