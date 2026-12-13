import type { Metadata } from "next";
import Teil2Client from "./Teil2Client";

export const metadata: Metadata = {
  title: "Sprechen Teil 2 — gemeinsam planen (Goethe B1)",
  description:
    "تدرّب على Sprechen Teil 2 من امتحان جوته B1: خطّط مع شريك ذكاء اصطناعي بالألماني بصوتك، أربع جولات، وتقييم على معايير جوته الأربعة بالعربي.",
};

export default function SprechenTeil2Page() {
  return <Teil2Client />;
}
