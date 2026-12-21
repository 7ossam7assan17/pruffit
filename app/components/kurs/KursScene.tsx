// The situation a chapter's dialogue happens in: the two speakers from the
// chapter, in the brand's own room, with the line the chapter opens with. The
// figures are Fluent 3D, so the dialogue and the word cards share one look.

import { bildVon } from "@/lib/kurs-personen";

export default function KursScene({
  a,
  b,
  satz,
}: {
  a: string;
  b: string;
  satz: string;
}) {
  return (
    <div className="kurs-scene" aria-hidden="true">
      <div className="kurs-scene-wand" />
      <div className="kurs-scene-blase">
        <span dir="ltr">{satz}</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="kurs-scene-figur is-a" src={bildVon(a)} alt="" loading="lazy" decoding="async" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="kurs-scene-figur is-b" src={bildVon(b)} alt="" loading="lazy" decoding="async" />
      <div className="kurs-scene-tisch" />
    </div>
  );
}
