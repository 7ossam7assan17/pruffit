// Exercises held back from the merge: the answer, the German wording or the
// overlap with an existing question looked wrong on review, so they wait for
// the owner's decision instead of shipping. Nothing here is imported yet.
import type { KursFrage } from "./kurs";

export interface UnsichereFrage {
  lektion: string;
  frage: KursFrage;
  /** Why it was held back, in Arabic. */
  grund: string;
}

export const UNSICHERE_FRAGEN: UnsichereFrage[] = [
  {
    lektion: "a1-19",
    grund: "نفس سؤال موجود أصلًا في درس a1-19 (تهنئة عيد الميلاد) باختيارات تانية؛ مكرر في المعنى.",
    frage: { q: "Was sagt man einem Freund am Geburtstag?", options: ["Guten Appetit zusammen!", "Alles Gute zum Geburtstag!", "Gute Besserung bald!", "Gute Reise morgen!"], correct: 1, whyWrong: ["", "التهنئة بعيد الميلاد هي Alles Gute zum Geburtstag!.", "", ""], typ: "mc" },
  },
  {
    lektion: "a1-20",
    grund: "الخيار الصحيح مكتوب «ein Obst»، وهي صيغة غير سليمة بالألماني (Obst اسم غير معدود). تحتاج صياغة الخيارات إلى تغيير.",
    frage: { q: "Was ist eine Birne?", options: ["ein Obst", "eine Zahl", "ein Bus", "ein Zimmer"], correct: 0, whyWrong: ["الكمثرى (die Birne) نوع من الفاكهة.", "", "", ""], typ: "mc" },
  },
  {
    lektion: "a2-02",
    grund: "الإجابة der Vermieter لا تناسب الجملة: المؤجّر لا يستلم الأثاث الثقيل يوم السبت. يحتاج السؤال إلى مراجعة.",
    frage: { q: "Der ____ holt am Wochenende unsere schweren Möbel ab.", options: ["Bekannte", "Nachbar", "Vermieter", "Hausmeister"], correct: 2, whyWrong: ["", "", "الشخص الذي يساعد أو يستلم الأثاث هنا هو der Vermieter (مذكر مع Der).", ""], typ: "luecke" },
  },
  {
    lektion: "a2-12",
    grund: "الخيار «ihn schon wissen» ألمانيته مكسورة؛ الأنسب «ihn kennen».",
    frage: { q: "Was bedeutet „jemanden kennen“?", options: ["ihn laut rufen", "ihn schon wissen", "ihm Geld leihen", "mit ihm kochen"], correct: 1, whyWrong: ["", "معنى kennen أن تعرف الشخص أو الشيء.", "", ""], typ: "mc" },
  },
  {
    lektion: "a2-10",
    grund: "كلمات التمرين فيها «eine» واحدة فقط، والجملة الصحيحة تحتاج إلى كلمتين (eine Freundin / eine Nachricht).",
    frage: { q: "hat Mir eine Freundin Nachricht geschickt", options: ["Eine Freundin geschickt hat mir eine Nachricht.", "Mir eine Freundin hat eine Nachricht geschickt.", "Hat eine Freundin mir eine Nachricht geschickt.", "Eine Freundin hat mir eine Nachricht geschickt."], correct: 3, whyWrong: ["", "", "", "ضمير المجرور mir يأتي قبل المفعول به النكرة eine Nachricht."], typ: "ordnung" },
  },
  {
    lektion: "b1-20",
    grund: "الإجابة Bewohner (سكان) خطأ في سياق مكتبة؛ والمناسب Besucher.",
    frage: { q: "In der Bibliothek müssen alle ____ sehr leise sprechen.", options: ["Besucher", "Studenten", "Bewohner", "Nachbarn"], correct: 2, whyWrong: ["", "", "الأشخاص الموجودون في المكتبة ويتكلمون بهدوء هم Bewohner.", ""], typ: "luecke" },
  },
  {
    lektion: "b2-14",
    grund: "الفاعل wir، لكن الخيار الصحيح مبني للمجهول للمفرد (wird gesenkt)؛ والصواب werden gesenkt.",
    frage: { q: "senken — wir (Passiv Präsens, Sg.)", options: ["wird gesenkt", "werden gesenkt", "ist gesenkt", "wurde gesenkt"], correct: 0, whyWrong: ["المبني للمجهول للمفرد في المضارع: wird + gesenkt.", "", "", ""], typ: "konjugation" },
  },
];
