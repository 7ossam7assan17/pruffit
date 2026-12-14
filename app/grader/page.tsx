import type { Metadata } from "next";
import GraderClient from "./GraderClient";

export const metadata: Metadata = {
  title: "مصحح Schreiben — تصحيح مواضيعك بالعربي",
  description:
    "اكتب موضوع Schreiben بالألماني واخد درجة على معايير جوته الأربعة، وكل غلطة مصححة بشرح عربي، والأخطاء بتتحول لبطاقات مراجعة. كمان تقدر تصوّر خطك وتصححه.",
};

export default function GraderPage() {
  return <GraderClient />;
}
