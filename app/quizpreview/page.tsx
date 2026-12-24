import KursQuiz from "@/app/kurs/[slug]/KursQuiz";
import type { KursFrageMitKey } from "@/lib/kurs";

const bank: KursFrageMitKey[] = [
  {
    key: "p2",
    q: "Welcher Artikel? — «Flasche»",
    qAr: "أي أداة تعريف تناسب «Flasche»؟",
    options: ["den", "die", "der", "das"],
    correct: 1,
    whyWrong: ["", "", "", ""],
    erklaerung: {
      regel: "Flasche مؤنث لأن الكلمات المنتهية بـ-e مؤنثة غالبًا، مثل die Tasche و die Lampe.",
      beispiel: "Die Flasche steht auf dem Tisch.",
      beispielAr: "الزجاجة على الطاولة.",
      falsch: "den وder وdas لا تصلح مع كلمة مؤنث.",
    },
    typ: "wort",
  },
];

export default function Page() {
  return <KursQuiz lektionId="preview" bank={bank} anzahl={1} />;
}
