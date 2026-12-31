// A third vocabulary set: the words that come up in the exam's everyday
// situations but were still missing from the picture cards. Same shape as the
// other sets: article, plural, level, Arabic meaning, one example with its
// Arabic translation. Icons reuse drawings that already exist.
import type { Wortbild } from "./wortbilder-data";

export const WORTBILDER_EXTRA_2: Wortbild[] = [
  // Essen und Restaurant
  { id: "w3-wasserflasche", wort: "Wasserflasche", artikel: "die", plural: "Wasserflaschen", arabisch: "زجاجة ماء", niveau: "A2", thema: "essen", icon: "w3-wasserflasche", beispiel: "Eine Wasserflasche kostet hier zwei Euro.", beispielAr: "زجاجة الماء هنا بـ٢ يورو." },

  // Verkehr und Reisen

  // Gesundheit
  { id: "w3-tierarzt", wort: "Tierarzt", artikel: "der", plural: "Tierärzte", arabisch: "دكتور بيطري", niveau: "A2", thema: "tiere", icon: "w3-tierarzt", beispiel: "Der Tierarzt hat gesagt, dass die Katze gesund ist.", beispielAr: "قال الطبيب البيطري إن القطة بخير." },

  // Ämter und Papiere

  // Arbeit und Bewerbung

  // Studium und Schule

  // Wohnen und Haushalt
  { id: "w3-staubsauger", wort: "Staubsauger", artikel: "der", plural: "Staubsauger", arabisch: "مكنسة كهربا", niveau: "A2", thema: "haushalt", icon: "haushalt-staubsauger", beispiel: "Der Staubsauger ist kaputt, wir brauchen einen neuen.", beispielAr: "المكنسة باظت، بحاجة واحدة جديدة." },
  { id: "w3-buegeleisen", wort: "Bügeleisen", artikel: "das", plural: "Bügeleisen", arabisch: "مكواة", niveau: "A2", thema: "haushalt", icon: "haushalt-buegeleisen", beispiel: "Das Bügeleisen steht im Schrank.", beispielAr: "المكواة في الخزانة." },
  { id: "w3-muelltrennung", wort: "Mülltrennung", artikel: "die", plural: "-", arabisch: "فصل القمامة", niveau: "B1", thema: "umwelt", icon: "muell", beispiel: "In Deutschland ist die Mülltrennung wichtig.", beispielAr: "في ألمانيا يعد فصل النفايات أمرًا مهمًا." },
  { id: "w3-pfand", wort: "Pfand", artikel: "das", plural: "Pfänder", arabisch: "تأمين الزجاجة", niveau: "A2", thema: "umwelt", icon: "getraenk", beispiel: "Auf die Flasche gibt es 25 Cent Pfand.", beispielAr: "على الزجاجة ٢٥ سنتًا تأمينًا تُسترد." },

  // Geld und Einkaufen

  // Alltag, Stadt und Medien
  { id: "w3-freizeit", wort: "Freizeit", artikel: "die", plural: "-", arabisch: "وقت الفراغ", niveau: "A2", thema: "alltag", icon: "ball", beispiel: "In meiner Freizeit spiele ich Fußball.", beispielAr: "في وقت فراغي ألعب كرة القدم." },
  { id: "w3-rathaus", wort: "Rathaus", artikel: "das", plural: "Rathäuser", arabisch: "مبنى البلدية", niveau: "A2", thema: "stadt", icon: "w3-rathaus", beispiel: "Das Rathaus ist gleich hinter der Kirche.", beispielAr: "البلدية مباشرة خلف الكنيسة." },
  { id: "w3-oeffnungszeiten", wort: "Öffnungszeiten", artikel: "die", plural: "-", arabisch: "مواعيد العمل", niveau: "A2", thema: "stadt", icon: "kalender", beispiel: "Die Öffnungszeiten stehen an der Tür.", beispielAr: "مواعيد العمل مكتوبة على الباب." },
  { id: "w3-werbung", wort: "Werbung", artikel: "die", plural: "Werbungen", arabisch: "إعلانات", niveau: "B1", thema: "medien", icon: "medien-werbung", beispiel: "Im Fernsehen kommt zu viel Werbung.", beispielAr: "في التلفزيون إعلانات كثيرة جدًا." },
  { id: "w3-rueckruf", wort: "Rückruf", artikel: "der", plural: "Rückrufe", arabisch: "مكالمة رد", niveau: "B1", thema: "telefon", icon: "handy", beispiel: "Ich bitte um einen Rückruf bis heute Abend.", beispielAr: "هل يمكنك أن تكلمني مرة أخرى حتى الليل؟" },
  { id: "w3-wanderung", wort: "Wanderung", artikel: "die", plural: "Wanderungen", arabisch: "رحلة مشي", niveau: "B1", thema: "natur", icon: "w3-wanderung", beispiel: "Die Wanderung dauert etwa vier Stunden.", beispielAr: "رحلة المشي تستغرق حوالي أربع ساعات." },
  { id: "w3-vorhersage", wort: "Vorhersage", artikel: "die", plural: "Vorhersagen", arabisch: "توقعات الجو", niveau: "B1", thema: "wetter", icon: "gewitter", beispiel: "Die Vorhersage sagt Regen für morgen.", beispielAr: "توقعات الجو تقول مطر غدًا." },
  { id: "w3-mitgliedsbeitrag", wort: "Mitgliedsbeitrag", artikel: "der", plural: "Mitgliedsbeiträge", arabisch: "اشتراك العضوية", niveau: "B1", thema: "sport", icon: "geld", beispiel: "Der Mitgliedsbeitrag wird jeden Monat abgebucht.", beispielAr: "اشتراك العضوية يُخصم كل شهر." },
  { id: "w3-kita", wort: "Kita", artikel: "die", plural: "Kitas", arabisch: "حضانة", niveau: "A2", thema: "familie", icon: "kindergarten", beispiel: "Unser Sohn geht seit August in die Kita.", beispielAr: "ابننا يذهب إلى الحضانة من أغسطس." },
  { id: "w3-anprobe", wort: "Anprobe", artikel: "die", plural: "Anproben", arabisch: "قياس الملابس", niveau: "A2", thema: "kleidung", icon: "kleidung-kleid", beispiel: "Die Anprobe ist dort hinten links.", beispielAr: "غرفة القياس هناك خلف على الشمال." },
  { id: "w3-rueckenschmerzen", wort: "Rückenschmerzen", artikel: "die", plural: "-", arabisch: "وجع في الظهر", niveau: "A2", thema: "koerper", icon: "koerper-ruecken", beispiel: "Seit dem Umzug habe ich Rückenschmerzen.", beispielAr: "أشعر بألم في ظهري منذ ساعة الانتقال." },
];
