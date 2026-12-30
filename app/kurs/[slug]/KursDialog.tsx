"use client";

// The dialogue the way a textbook prints it: a line number to point at, the
// speaker's name in his own colour, his turn on his own side, and the Arabic
// under it in a quieter voice. The page is interactive on top of that: a tap on
// a line plays it, the Arabic waits until it is asked for, and a few words are
// left out for the learner to put back.

import { useMemo, useState } from "react";

import AudioButton from "@/app/components/AudioButton";
import KursDialogAudio from "./KursDialogAudio";
import { speakGerman, unlockAudio } from "@/lib/speech";

export interface DialogZeile {
  speaker: "A" | "B";
  de: string;
  ar: string;
}

interface Luecke {
  zeile: number;
  wort: string;
  optionen: string[];
}

// A small fixed hash, so the server and the browser cut the same holes and
// shuffle the same answers. Math.random would break the first render.
function streuung(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function woerter(satz: string) {
  return satz.split(/\s+/).map((wort) => wort.replace(/[.,!?;:]+$/, ""));
}

// Four lines of a dialogue become a gap exercise: the longest word of the line
// is taken out and two words of the same dialogue are offered beside it.
function baueLuecken(zeilen: DialogZeile[]): Luecke[] {
  const alle = zeilen.flatMap((zeile) => woerter(zeile.de)).filter((wort) => wort.length >= 4);
  const luecken: Luecke[] = [];
  const schritt = Math.max(1, Math.floor(zeilen.length / 4));
  for (let i = 1; i < zeilen.length && luecken.length < 4; i += schritt) {
    const kandidaten = woerter(zeilen[i].de)
      .filter((wort) => /^[A-Za-zÄÖÜäöüß]{6,}$/.test(wort))
      .sort((a, b) => b.length - a.length);
    const wort = kandidaten[0];
    if (!wort) continue;
    // The three options must be the same kind of word, or the answer is given
    // away by shape: a noun is filled by nouns, a verb by verbs.
    const istNomen = /^[A-ZÄÖÜ]/.test(wort);
    const funktionswort = /^(ein|eine|einen|einem|einer|der|die|das|den|dem|und|oder|in|im|am|an|auf|mit|zu|zum|zur|für|von|vom|ist|sind|war|hat|habe|nicht|auch|sehr|ich|du|er|sie|es|wir|ihr|Sie|mein|meine|dein|deine|Ihnen|Ihre|ihren|uns|mich|mir|dir|dich|man|hier|dort|dann|aber|noch|schon|bitte)$/i;
    const falsch = alle
      .filter(
        (w) =>
          w !== wort &&
          !zeilen[i].de.includes(w) &&
          Math.abs(w.length - wort.length) <= 3 &&
          /^[A-ZÄÖÜ]/.test(w) === istNomen &&
          !funktionswort.test(w),
      )
      .sort((a, b) => streuung(wort + a) - streuung(wort + b))
      .slice(0, 2);
    if (falsch.length < 2) continue;
    const optionen = [wort, ...falsch].sort((a, b) => streuung(wort + i + a) - streuung(wort + i + b));
    luecken.push({ zeile: i, wort, optionen });
  }
  return luecken;
}

export default function KursDialog({
  zeilen,
  namen,
  ort,
  bild,
  nummer,
  titel,
  audio,
}: {
  zeilen: DialogZeile[];
  namen: { A: string; B: string };
  ort: string;
  bild: string;
  nummer?: number;
  titel?: string;
  audio?: string | null;
}) {
  const luecken = useMemo(() => baueLuecken(zeilen), [zeilen]);
  const [offen, setOffen] = useState<number[]>([]);
  const [geloest, setGeloest] = useState<Record<number, boolean>>({});
  const [daneben, setDaneben] = useState<number[]>([]);

  function hoere(satz: string) {
    unlockAudio();
    void speakGerman(satz);
  }

  function uebersetze(index: number) {
    setOffen((alt) => (alt.includes(index) ? alt.filter((i) => i !== index) : [...alt, index]));
  }

  function antworte(index: number, wort: string, richtig: string) {
    if (wort === richtig) {
      setGeloest((alt) => ({ ...alt, [index]: true }));
      setDaneben((alt) => alt.filter((i) => i !== index));
    } else {
      setDaneben((alt) => (alt.includes(index) ? alt : [...alt, index]));
    }
  }

  return (
    <div className="dlg">
      {nummer ? (
        <h3 className="dlg-titel">
          <span className="dlg-titel-num">{nummer}</span>
          <span>{titel}</span>
        </h3>
      ) : null}

      {/* The recording of this dialogue sits at its head, so a learner plays the
          conversation he is looking at instead of hunting for one button for the
          whole chapter. */}
      <KursDialogAudio src={audio ?? null} />

      <figure className="dlg-ort">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bild} alt={ort} width={900} height={460} loading="lazy" decoding="async" />
        <figcaption className="dlg-ort-label">{ort}</figcaption>
      </figure>

      <p className="dlg-hinweis">اضغط على أي سطر لتسمعه. الترجمة مخفية حتى تطلبها.</p>

      <ol className="dlg-list">
        {zeilen.map((zeile, index) => {
          const luecke = luecken.find((l) => l.zeile === index);
          const fertig = geloest[index];
          return (
            <li key={index} className={`dlg-line is-${zeile.speaker === "A" ? "a" : "b"}`}>
              <span className="dlg-num">{index + 1}</span>
              <div className="dlg-body">
                <p className="dlg-wer">
                  <span className="dlg-name">{namen[zeile.speaker]}</span>
                  <span className="dlg-knoepfe">
                    <button
                      type="button"
                      className="dlg-tipp"
                      onClick={() => uebersetze(index)}
                      aria-expanded={offen.includes(index)}
                    >
                      {offen.includes(index) ? "إغلاق الترجمة" : "الترجمة"}
                    </button>
                    <AudioButton text={zeile.de} label="اسمع وكرر" compact />
                  </span>
                </p>

                <button
                  type="button"
                  className="dlg-de dlg-sag"
                  dir="ltr"
                  onClick={() => hoere(zeile.de)}
                >
                  {luecke && !fertig ? (
                    <>
                      {zeile.de.split(luecke.wort).map((teil, i, alle) => (
                        <span key={i}>
                          {teil}
                          {i < alle.length - 1 && (
                            <span className="dlg-loch">{"·".repeat(luecke.wort.length)}</span>
                          )}
                        </span>
                      ))}
                    </>
                  ) : (
                    zeile.de
                  )}
                </button>

                {luecke && (
                  <div className="dlg-ueb">
                    {luecke.optionen.map((wort) => (
                      <button
                        key={wort}
                        type="button"
                        className={`dlg-opt${fertig && wort === luecke.wort ? " is-ok" : ""}${
                          daneben.includes(index) && wort !== luecke.wort ? " is-no" : ""
                        }`}
                        disabled={fertig}
                        onClick={() => antworte(index, wort, luecke.wort)}
                        dir="ltr"
                      >
                        {wort}
                      </button>
                    ))}
                    {fertig && <span className="dlg-richtig" aria-label="صحيح">✓</span>}
                  </div>
                )}

                {offen.includes(index) && <p className="dlg-ar">{zeile.ar}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
