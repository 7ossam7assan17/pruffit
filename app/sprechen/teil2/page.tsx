import type { Metadata } from "next";
import Teil2Client from "./Teil2Client";

export const metadata: Metadata = {
  title: "gemeinsam planen — Teil 1 الرسمي في Goethe B1",
  description:
    "تدرّب على الجزء الرسمي الأول في Sprechen لـGoethe B1 (etwas gemeinsam planen): خطّط مع شريك ذكاء اصطناعي بالألماني بصوتك، أربع جولات، وتقييم على معايير جوته الأربعة بالعربي.",
};

export default function SprechenTeil2Page() {
  return <Teil2Client />;
}
