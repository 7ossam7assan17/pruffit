// A template layer over the exercise bank: the grammar and the exam format stay
// canonical, only the wrapper carries the student's own life. Deterministic, so
// the same profile always produces the same text and no API is called.

import type { Profil } from "./profil";

const fuellen = (text: string, profil: Profil) =>
  text.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
    const wert = (profil as unknown as Record<string, string>)[key.toLowerCase()];
    return wert && wert.trim() ? wert : "";
  });

export type LeseFrage = {
  text: string;
  options: string[];
  correct: number;
  why: string;
};

export type LeseLektion = {
  titel: string;
  text: string;
  fragen: LeseFrage[];
  woerter: { de: string; ar: string }[];
};

export function leseLektion(profil: Profil, stufe: "A1" | "A2" | "B1" = "B1"): LeseLektion {
  if (stufe === "A1") {
    return {
      titel: fuellen("{{NAME}} und der Tag in {{STADT}}", profil),
      text: fuellen(
        "{{NAME}} wohnt in {{STADT}}. Jeden Morgen fährt {{NAME}} {{VERKEHR}} zur Arbeit. " +
          "In der Mittagspause isst {{NAME}} {{ESSEN}}. Am Abend ist {{NAME}} zu Hause und {{ABEND}}.",
        profil,
      ),
      fragen: [
        {
          text: fuellen("{{NAME}} wohnt in {{STADT}}.", profil),
          options: ["Richtig (صح)", "Falsch (خطأ)"],
          correct: 0,
          why: "النص بيقول إنه ساكن هناك في أول سطر.",
        },
        {
          text: "Wie fährt {{NAME}} zur Arbeit?".replace("{{NAME}}", profil.name),
          options: [profil.verkehr, "mit dem Fahrrad", "zu Fuß"],
          correct: 0,
          why: "النص ذكر نفس وسيلة المواصلات اللي في إجابتك.",
        },
        {
          text: "Was isst {{NAME}} in der Mittagspause?".replace("{{NAME}}", profil.name),
          options: [profil.essen, "eine Suppe", "nichts"],
          correct: 0,
          why: "الأكل المذكور في النص هو نفسه اللي في الاختيار الصح.",
        },
      ],
      woerter: [
        { de: "der Morgen", ar: "الصباح" },
        { de: "die Mittagspause", ar: "استراحة الغداء" },
        { de: "der Abend", ar: "المساء" },
      ],
    };
  }

  return {
    titel: fuellen("{{NAME}} aus {{STADT}}", profil),
    text: fuellen(
      "{{NAME}} wohnt in {{STADT}}, in der Nähe von {{STRASSE}}, und arbeitet {{BERUF}}. " +
        "Morgens steht {{NAME}} {{ROUTINE}} auf und fährt {{VERKEHR}} zur Arbeit. " +
        "In der Mittagspause isst {{NAME}} meistens {{ESSEN}}, weil das schnell geht. " +
        "Am Abend {{ABEND}}, denn nach der Arbeit ist {{NAME}} oft müde. " +
        "Am Wochenende ist {{NAME}} {{WOCHENENDE}} oder trifft {{FAMILIE}}. " +
        "Zu Hause spricht {{NAME}} {{SPRACHE}}. Was {{NAME}} gar nicht mag, ist {{HASST}}. " +
        "{{LIEBE}} mag {{NAME}} dagegen sehr, und dafür lernt {{NAME}} Deutsch: für {{ZIEL}}.",
      profil,
    ),
    fragen: [
      {
        text: "{{NAME}} fährt mit dem Fahrrad zur Arbeit.".replace("{{NAME}}", profil.name),
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correct: profil.verkehr.toLowerCase().includes("fahrrad") ? 0 : 1,
        why: "النص بيقول إنه بيروح الشغل بنفس الوسيلة المكتوبة فيه، مش بالعجلة.",
      },
      {
        text: "Wann steht {{NAME}} morgens auf?".replace("{{NAME}}", profil.name),
        options: [profil.routine, "um neun Uhr", "am Nachmittag"],
        correct: 0,
        why: "وقت الصحيان المذكور في النص هو الاختيار الصح.",
      },
      {
        text: "Was macht {{NAME}} am Abend?".replace("{{NAME}}", profil.name),
        options: [profil.abend, "arbeiten", "ins Kino gehen"],
        correct: 0,
        why: "النص ذكر نشاط المساء نفسه.",
      },
      {
        text: "Was mag {{NAME}} überhaupt nicht?".replace("{{NAME}}", profil.name),
        options: [profil.hasst, profil.liebe, profil.essen],
        correct: 0,
        why: "«gar nicht mögen» في النص مرتبطة بالحاجة اللي مش بيحبها.",
      },
    ],
    woerter: [
      { de: "in der Nähe von", ar: "بالقرب من" },
      { de: "meistens", ar: "في الغالب" },
      { de: "dagegen", ar: "في المقابل" },
    ],
  };
}

export type Uebung = {
  frage: string;
  options: string[];
  correct: number;
  regel: string;
  why: string;
};

export function uebungDativ(profil: Profil): Uebung {
  return {
    frage: fuellen("{{NAME}} fährt jeden Morgen mit ___ nach Hause.", profil),
    options: ["dem Bus", "der Bus", "den Bus", "die Bus"],
    correct: 0,
    regel: "بعد mit يأتي الاسم في حالة الـDativ: mit dem Bus.",
    why: "«mit» حرف جر بياخد Dativ، و«Bus» مذكر ⇒ dem Bus.",
  };
}
