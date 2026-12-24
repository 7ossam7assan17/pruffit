import KursQuiz from "@/app/kurs/[slug]/KursQuiz";
import { lektionBySlug } from "@/lib/kurs";
import { zusatzFragen } from "@/lib/kurs-zusatz-fragen";

export default function Page() {
  const lektion = lektionBySlug("a1-05-einkaufen");
  if (!lektion) return <p>missing</p>;
  const woerter = [{ wort: "Flasche", artikel: "die", plural: "Flaschen", arabisch: "زجاجة", beispiel: "Die Flasche steht auf dem Tisch.", beispielAr: "الزجاجة على الطاولة." }];
  const artikel = zusatzFragen(lektion, woerter).filter((frage) => frage.typ === "wort").slice(0, 1);
  const bank = artikel.map((frage, index) => ({ ...frage, key: `p${index}` }));
  return <KursQuiz lektionId="preview" bank={bank} anzahl={1} />;
}
