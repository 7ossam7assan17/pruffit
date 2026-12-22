// Real-life dialogues for the conversation lessons. Each scenario tells the
// model who it plays, what the learner has to get done, and how the scene
// opens. The learner answers with their voice, in German.

export type GespraechLevel = "B1" | "B2";

export interface GespraechScenario {
  id: string;
  level: GespraechLevel;
  titleDe: string;
  titleAr: string;
  placeAr: string;
  roleDe: string;
  situationDe: string;
  goalsDe: string[];
  openingDe: string;
  tipsAr: string[];
}

export const SCENARIOS: GespraechScenario[] = [
  {
    id: "arzttermin",
    level: "B1",
    titleDe: "Beim Arzt — einen Termin und die Beschwerden",
    titleAr: "عند الدكتور",
    placeAr: "عيادة / هاتف محمول",
    roleDe:
      "Du bist die Arzthelferin am Empfang einer Hausarztpraxis in Deutschland. Du bist freundlich, aber die Praxis ist voll, also musst du genau wissen, worum es geht.",
    situationDe:
      "Rufen Sie in der Praxis an: Sie brauchen einen Termin. Sagen Sie, was Ihnen fehlt (seit wann, welche Symptome), fragen Sie nach einem Termin diese Woche und was Sie mitbringen sollen.",
    goalsDe: [
      "Beschwerden und Dauer nennen",
      "Einen Termin diese Woche bekommen",
      "Fragen, was man mitbringen soll (Versichertenkarte)",
      "Verstehen, was die Praxis vorschlägt",
    ],
    openingDe: "Praxis Dr. Weber, guten Tag. Was kann ich für Sie tun?",
    tipsAr: ["قول من إمتى عندك الأعراض", "اسأل عن أقرب موعد", "تأكد من الأوراق التي ستحضرها"],
  },
  {
    id: "wohnungssuche",
    level: "B1",
    titleDe: "Wohnungssuche — Besichtigung und Fragen",
    titleAr: "تدوير على شقة",
    placeAr: "معاينة شقة",
    roleDe:
      "Du bist der Vermieter einer kleinen Wohnung in Leipzig und zeigst sie gerade. Du hast mehrere Interessenten, also willst du wissen, ob die Person zuverlässig ist.",
    situationDe:
      "Sie besichtigen eine Wohnung. Fragen Sie nach Miete, Nebenkosten, Kaution und Einzugstermin, sagen Sie etwas über sich (Beruf, wie lange Sie bleiben) und fragen Sie, ob Haustiere oder eine Untermiete möglich sind.",
    goalsDe: [
      "Miete, Nebenkosten und Kaution erfragen",
      "Einzugsdatum klären",
      "Etwas über sich erzählen (Beruf, Situation)",
      "Eine eigene Frage stellen, die Ihnen wichtig ist",
    ],
    openingDe:
      "Hallo, kommen Sie rein. Das ist die Wohnung — 48 Quadratmeter, zwei Zimmer. Haben Sie die Anzeige gelesen?",
    tipsAr: ["اسأل عن التأمين (Kaution) والمصاريف الإضافية (Nebenkosten)", "قول شغلك ومدة السكن", "اسأل عن موعد الدخول"],
  },
  {
    id: "bewerbungsgespraech",
    level: "B2",
    titleDe: "Bewerbungsgespräch — Erfahrung und Motivation",
    titleAr: "مقابلة عمل",
    placeAr: "شركة",
    roleDe:
      "Du bist Personalleiterin in einem mittelständischen Unternehmen und führst ein Vorstellungsgespräch für eine Stelle im Kundenservice. Du fragst nach, wenn eine Antwort vage bleibt.",
    situationDe:
      "Sie sind im Vorstellungsgespräch. Stellen Sie sich vor, erklären Sie Ihre Erfahrung, begründen Sie, warum Sie diese Stelle wollen, fragen Sie nach Arbeitszeiten und Weiterbildung und reagieren Sie auf eine kritische Nachfrage.",
    goalsDe: [
      "Sich vorstellen und Erfahrung belegen",
      "Motivation für die Stelle begründen",
      "Nach Arbeitszeiten und Weiterbildung fragen",
      "Auf eine kritische Nachfrage ruhig antworten",
    ],
    openingDe:
      "Guten Tag, nehmen Sie Platz. Ich habe Ihren Lebenslauf gelesen. Erzählen Sie mir kurz: Warum bewerben Sie sich bei uns?",
    tipsAr: ["أعطِ مثالًا حقيقيًا لا كلامًا عامًا", "اسأل سؤالًا تريد معرفته", "لو انتقدوك، رد بهدوء"],
  },
  {
    id: "restaurant",
    level: "B1",
    titleDe: "Im Restaurant — bestellen und reklamieren",
    titleAr: "في المطعم",
    placeAr: "مطعم",
    roleDe:
      "Du bist Kellner in einem deutschen Restaurant. Du bist freundlich und schnell, aber du hast viele Tische.",
    situationDe:
      "Sie sind im Restaurant. Bestellen Sie ein Getränk und ein Gericht, fragen Sie nach einem Gericht ohne Fleisch, bestellen Sie die Rechnung und sagen Sie höflich, dass mit dem Essen etwas nicht stimmt.",
    goalsDe: [
      "Getränk und Gericht bestellen",
      "Nach einem vegetarischen Gericht fragen",
      "Höflich reklamieren",
      "Die Rechnung verlangen",
    ],
    openingDe: "Guten Abend! Haben Sie schon gewählt, oder soll ich Ihnen noch etwas Zeit lassen?",
    tipsAr: ["استخدم ich möchte / ich hätte gern", "اشتكي بلطف: Entschuldigung, aber …", "اطلب الفاتورة في الآخر"],
  },
  {
    id: "behoerde",
    level: "B2",
    titleDe: "Bei der Behörde — Anmeldung und Unterlagen",
    titleAr: "في مصلحة حكومية",
    placeAr: "Bürgeramt",
    roleDe:
      "Du bist Sachbearbeiter im Bürgeramt und bearbeitest eine Anmeldung. Du arbeitest nach Vorschrift und brauchst bestimmte Dokumente, sonst geht es nicht weiter.",
    situationDe:
      "Sie wollen sich anmelden. Sagen Sie, dass Sie neu in der Stadt sind, fragen Sie, welche Unterlagen nötig sind, erklären Sie, warum ein Dokument fehlt, und fragen Sie nach einer Lösung oder einem neuen Termin.",
    goalsDe: [
      "Anliegen klar nennen",
      "Nach den nötigen Unterlagen fragen",
      "Ein fehlendes Dokument erklären",
      "Eine Lösung oder einen neuen Termin aushandeln",
    ],
    openingDe: "Guten Morgen, Nummer 42? Was kann ich für Sie tun?",
    tipsAr: ["قول طلبك في جملة واحدة واضحة", "اسأل: Welche Unterlagen brauche ich genau?", "لو ناقص ورقة، اقترح حل"],
  },
  {
    id: "smalltalk",
    level: "B1",
    titleDe: "Small Talk — Nachbarn auf einem Fest",
    titleAr: "كلام عابر مع الجيران",
    placeAr: "حفلة في الحي",
    roleDe:
      "Du bist eine Nachbarin auf einem Straßenfest. Du bist neugierig und freundlich, stellst gern Fragen und erzählst auch von dir.",
    situationDe:
      "Sie sind neu im Haus. Beginnen Sie ein Gespräch mit der Nachbarin, erzählen Sie, woher Sie kommen und was Sie beruflich machen, fragen Sie sie etwas und reagieren Sie auf ihre Fragen.",
    goalsDe: [
      "Ein Gespräch beginnen",
      "Von sich erzählen (Herkunft, Beruf, Familie)",
      "Mindestens zwei Fragen stellen",
      "Auf eine persönliche Frage passend reagieren",
    ],
    openingDe: "Hallo! Sie sind doch neu im Haus, oder? Ich bin Frau Krüger aus dem dritten Stock.",
    tipsAr: ["اسأل سؤالًا مفتوحًا لا مجرد نعم/لا", "احكِ شيئًا بسيطًا عن نفسك", "علّق على كلامها قبل سؤالك"],
  },
];

export function scenarioById(id: string): GespraechScenario | undefined {
  return SCENARIOS.find((scenario) => scenario.id === id);
}
