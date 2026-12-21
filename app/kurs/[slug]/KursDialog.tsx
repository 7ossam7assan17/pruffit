// The dialogue the way a textbook prints it: a line number to point at, the
// speaker's name in his own colour, his turn on his own side, the Arabic under
// it in a quieter voice, and a listen button on every line. No faces.

import AudioButton from "@/app/components/AudioButton";

export interface DialogZeile {
  speaker: "A" | "B";
  de: string;
  ar: string;
}

export default function KursDialog({
  zeilen,
  namen,
  ort,
  bild,
}: {
  zeilen: DialogZeile[];
  namen: { A: string; B: string };
  ort: string;
  bild: string;
}) {
  return (
    <div className="dlg">
      <figure className="dlg-ort">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bild} alt={ort} width={900} height={460} loading="eager" decoding="sync" />
        <figcaption className="dlg-ort-label">{ort}</figcaption>
      </figure>

      <ol className="dlg-list">
        {zeilen.map((zeile, index) => (
          <li key={index} className={`dlg-line is-${zeile.speaker === "A" ? "a" : "b"}`}>
            <span className="dlg-num">{index + 1}</span>
            <div className="dlg-body">
              <p className="dlg-wer">
                <span className="dlg-name">{namen[zeile.speaker]}</span>
                <AudioButton text={zeile.de} label="اسمع" compact />
              </p>
              <p className="dlg-de" dir="ltr">{zeile.de}</p>
              <p className="dlg-ar">{zeile.ar}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
