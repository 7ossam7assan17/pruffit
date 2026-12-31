// Chapter 4 of Aspekte neu C1, «Wirtschaftsgipfel»: the words a report on the
// economy is read with. Articles and plurals come from Wiktionary; a noun whose
// plural is not in use carries "-".
import type { Wortbild } from "./wortbilder-data";

export const WORTBILDER_C1_KAPITEL4: Wortbild[] = [
  { id: "c1-04-unternehmen", wort: "Unternehmen", artikel: "das", plural: "Unternehmen", arabisch: "شركة", niveau: "C1", thema: "arbeit", icon: "gebaeude", beispiel: "Das Unternehmen stellt Batterien her.", beispielAr: "الشركة تصنع البطاريات." },
  { id: "c1-04-gewinn", wort: "Gewinn", artikel: "der", plural: "Gewinne", arabisch: "ربح", niveau: "C1", thema: "arbeit", icon: "geld", beispiel: "Der Gewinn ist im letzten Jahr gesunken.", beispielAr: "انخفض الربح في العام الماضي." },
  { id: "c1-04-umsatz", wort: "Umsatz", artikel: "der", plural: "Umsätze", arabisch: "حجم المبيعات", niveau: "C1", thema: "arbeit", icon: "geld", beispiel: "Der Umsatz wächst langsamer als erwartet.", beispielAr: "حجم المبيعات ينمو أبطأ من المتوقع." },
  { id: "c1-04-standort", wort: "Standort", artikel: "der", plural: "Standorte", arabisch: "موقع", niveau: "C1", thema: "arbeit", icon: "gebaeude", beispiel: "Der Standort im Norden wird geschlossen.", beispielAr: "الموقع في الشمال سيُغلق." },
  { id: "c1-04-wettbewerb", wort: "Wettbewerb", artikel: "der", plural: "Wettbewerbe", arabisch: "منافسة", niveau: "C1", thema: "arbeit", icon: "gruppe", beispiel: "Der Wettbewerb mit Asien wird härter.", beispielAr: "المنافسة مع آسيا تزداد حدة." },
  { id: "c1-04-handel", wort: "Handel", artikel: "der", plural: "-", arabisch: "تجارة", niveau: "C1", thema: "arbeit", icon: "einkaufswagen", beispiel: "Der Handel zwischen beiden Ländern wächst.", beispielAr: "التجارة بين البلدين تنمو." },
  { id: "c1-04-preis", wort: "Preis", artikel: "der", plural: "Preise", arabisch: "سعر", niveau: "C1", thema: "einkaufen", icon: "c1-04-preis", beispiel: "Der Preis für Strom ist gestiegen.", beispielAr: "سعر الكهرباء ارتفع." },
  { id: "c1-04-nachfrage", wort: "Nachfrage", artikel: "die", plural: "Nachfragen", arabisch: "طلب", niveau: "C1", thema: "einkaufen", icon: "einkaufswagen", beispiel: "Die Nachfrage nach Kohle sinkt.", beispielAr: "الطلب على الفحم يتراجع." },
  { id: "c1-04-schulden", wort: "Schulden", artikel: "die", plural: "-", arabisch: "ديون", niveau: "C1", thema: "bank", icon: "geld", beispiel: "Die Stadt hat hohe Schulden.", beispielAr: "المدينة عليها ديون كبيرة." },
  { id: "c1-04-infrastruktur", wort: "Infrastruktur", artikel: "die", plural: "Infrastrukturen", arabisch: "البنية التحتية", niveau: "C1", thema: "stadt", icon: "gebaeude", beispiel: "Die Infrastruktur auf dem Land ist schwach.", beispielAr: "البنية التحتية في الريف ضعيفة." },
  { id: "c1-04-strukturwandel", wort: "Strukturwandel", artikel: "der", plural: "-", arabisch: "تحول هيكلي", niveau: "C1", thema: "arbeit", icon: "gebaeude", beispiel: "Der Strukturwandel hat viele Stellen gekostet.", beispielAr: "التحول الهيكلي كلّف وظائف كثيرة." },
  { id: "c1-04-kohle", wort: "Kohle", artikel: "die", plural: "Kohlen", arabisch: "فحم", niveau: "C1", thema: "umwelt", icon: "berg", beispiel: "Früher lebte die Region von der Kohle.", beispielAr: "في السابق عاشت المنطقة من الفحم." },
];
