// Checks the new exercise batch before it reaches a lesson: every question hangs
// on a lesson that exists, every one has four options and a valid answer, no
// question repeats another (inside the batch or in the lesson it joins), and the
// Arabic explanation is there.
// Run with: node scripts/check-neue-fragen.mjs

import { NEUE_FRAGEN } from "../lib/kurs-neue-fragen.ts";
import { UNSICHERE_FRAGEN } from "../lib/kurs-neue-fragen-unsicher.ts";
import { KURS_TYP_LABEL as QUIZ_LABEL, KURS_TYP_LABEL_MEHRZAHL as EXAM_LABEL } from "../lib/kurs-typ-label.ts";
import { KURS_A1 } from "../lib/kurs-a1-data.ts";
import { KURS_A2 } from "../lib/kurs-a2-data.ts";
import { KURS_B1 } from "../lib/kurs-b1-data.ts";
import { KURS_B2 } from "../lib/kurs-b2-data.ts";

let fehler = 0;
const pruefe = (name, ok, detail = "") => {
  if (ok) console.log(`PASS  ${name}`);
  else {
    fehler += 1;
    console.log(`FAIL  ${name}${detail ? " — " + detail : ""}`);
  }
};

const lektionen = [...KURS_A1, ...KURS_A2, ...KURS_B1, ...KURS_B2];
const nachId = new Map(lektionen.map((l) => [l.id, l]));
const erlaubteTypen = new Set(["wort", "regel", "dialog", "verb", "luecke", "mc", "ordnung", "konjugation"]);

const ids = Object.keys(NEUE_FRAGEN);
const alle = ids.flatMap((id) => NEUE_FRAGEN[id]);
const zurueckgehalten = UNSICHERE_FRAGEN.map((u) => u.frage);

pruefe("كل درس في الدفعة موجود في المنصة", ids.every((id) => nachId.has(id)), ids.filter((id) => !nachId.has(id)).join(", "));
pruefe("عدد الأسئلة المدمجة ٥٩٣", alle.length === 593, String(alle.length));
pruefe("الأسئلة اللي اترجعت ٧", zurueckgehalten.length === 7, String(zurueckgehalten.length));
pruefe("المجموع ٦٠٠", alle.length + zurueckgehalten.length === 600, String(alle.length + zurueckgehalten.length));

pruefe("كل سؤال ليه ٤ اختيارات", alle.every((f) => Array.isArray(f.options) && f.options.length === 4));
pruefe("كل الاختيارات مليانة", alle.every((f) => f.options.every((o) => typeof o === "string" && o.trim().length > 0)));
pruefe("الإجابة الصح جوه الحدود", alle.every((f) => Number.isInteger(f.correct) && f.correct >= 0 && f.correct < 4));
pruefe("كل نوع معروف للواجهة", alle.every((f) => erlaubteTypen.has(f.typ)), [...new Set(alle.filter((f) => !erlaubteTypen.has(f.typ)).map((f) => f.typ))].join(", "));
pruefe("الشرح العربي موجود في مكانه", alle.every((f) => typeof f.whyWrong?.[f.correct] === "string" && f.whyWrong[f.correct].trim().length > 5));
pruefe("whyWrong بنفس طول الاختيارات", alle.every((f) => f.whyWrong.length === 4));

const text = (f) => f.q.trim().toLowerCase();
const imBatch = new Set();
let doppelt = [];
for (const f of alle) {
  if (imBatch.has(text(f))) doppelt.push(f.q);
  imBatch.add(text(f));
}
pruefe("مفيش سؤال متكرر جوه الدفعة", doppelt.length === 0, doppelt.slice(0, 3).join(" | "));

const alt = new Set(lektionen.flatMap((l) => l.fragen.map((f) => f.q.trim().toLowerCase())));
const kollision = alle.filter((f) => alt.has(text(f)));
pruefe("مفيش سؤال مكرر مع أسئلة الدروس الحالية", kollision.length === 0, kollision.slice(0, 3).map((f) => f.q).join(" | "));

const proTyp = {};
for (const f of alle) proTyp[f.typ] = (proTyp[f.typ] ?? 0) + 1;
pruefe("التوزيع زي الملف الأصلي", proTyp.luecke === 238 && proTyp.mc === 177 && proTyp.ordnung === 89 && proTyp.konjugation === 89, JSON.stringify(proTyp));

// Every type the data can carry must have a label in both screens, so no
// question ever shows an empty badge.
const typen = [...erlaubteTypen];
pruefe("كل نوع ليه اسم في شاشة التمرين", typen.every((t) => typeof QUIZ_LABEL[t] === "string" && QUIZ_LABEL[t].trim().length > 1), typen.filter((t) => !QUIZ_LABEL[t]).join(", "));
pruefe("كل نوع ليه اسم في شاشة الامتحان", typen.every((t) => typeof EXAM_LABEL[t] === "string" && EXAM_LABEL[t].trim().length > 1), typen.filter((t) => !EXAM_LABEL[t]).join(", "));

console.log(fehler === 0 ? "\nكل فحوص الدفعة الجديدة عدّت" : `\n${fehler} فحص فشل`);
process.exit(fehler === 0 ? 0 : 1);
