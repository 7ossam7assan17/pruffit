// A third vocabulary set: the words that come up in the exam's everyday
// situations but were still missing from the picture cards. Same shape as the
// other sets: article, plural, level, Arabic meaning, one example with its
// Arabic translation. Icons reuse drawings that already exist.
import type { Wortbild } from "./wortbilder-data";

export const WORTBILDER_EXTRA_2: Wortbild[] = [
  // Essen und Restaurant
  { id: "w3-rechnung", wort: "Rechnung", artikel: "die", plural: "Rechnungen", arabisch: "الفاتورة / الحساب", niveau: "A2", thema: "essen", icon: "dokument", beispiel: "Die Rechnung bitte, wir möchten zahlen.", beispielAr: "الحساب لو سمحت، عايزين نحاسب." },
  { id: "w3-vorspeise", wort: "Vorspeise", artikel: "die", plural: "Vorspeisen", arabisch: "مقبلات", niveau: "A2", thema: "essen", icon: "essen", beispiel: "Als Vorspeise nehme ich die Suppe.", beispielAr: "كمقبلات هاخد الشوربة." },
  { id: "w3-wasserflasche", wort: "Wasserflasche", artikel: "die", plural: "Wasserflaschen", arabisch: "زجاجة مية", niveau: "A2", thema: "essen", icon: "getraenk", beispiel: "Eine Wasserflasche kostet hier zwei Euro.", beispielAr: "زجاجة المية هنا بـ٢ يورو." },

  // Verkehr und Reisen
  { id: "w3-fahrkarte", wort: "Fahrkarte", artikel: "die", plural: "Fahrkarten", arabisch: "تذكرة سفر", niveau: "A2", thema: "verkehr", icon: "karte", beispiel: "Ich habe die Fahrkarte schon online gekauft.", beispielAr: "أنا اشتريت التذكرة أونلاين خلاص." },
  { id: "w3-anschluss", wort: "Anschluss", artikel: "der", plural: "Anschlüsse", arabisch: "وصلة / ترانزيت", niveau: "B1", thema: "verkehr", icon: "bahnsteig", beispiel: "Wegen der Verspätung habe ich den Anschluss verpasst.", beispielAr: "بسبب التأخير راحت عليّا الوصلة." },
  { id: "w3-koffer", wort: "Koffer", artikel: "der", plural: "Koffer", arabisch: "شنطة سفر", niveau: "A2", thema: "reisen", icon: "koffer", beispiel: "Mein Koffer ist leider zu schwer.", beispielAr: "للأسف شنطتي تقيلة." },
  { id: "w3-buchung", wort: "Buchung", artikel: "die", plural: "Buchungen", arabisch: "حجز", niveau: "B1", thema: "reisen", icon: "dokument", beispiel: "Bitte geben Sie bei der Buchung Ihren Namen an.", beispielAr: "اكتب اسمك وقت الحجز لو سمحت." },
  { id: "w3-unterkunft", wort: "Unterkunft", artikel: "die", plural: "Unterkünfte", arabisch: "مكان الإقامة", niveau: "B1", thema: "reisen", icon: "hotel", beispiel: "Die Unterkunft liegt direkt am Meer.", beispielAr: "مكان الإقامة على البحر على طول." },

  // Gesundheit
  { id: "w3-rezept", wort: "Rezept", artikel: "das", plural: "Rezepte", arabisch: "روشتة", niveau: "A2", thema: "gesundheit", icon: "apotheke", beispiel: "Für dieses Medikament brauchen Sie ein Rezept.", beispielAr: "الدوا ده محتاج روشتة." },
  { id: "w3-krankschreibung", wort: "Krankschreibung", artikel: "die", plural: "Krankschreibungen", arabisch: "إجازة مرضية", niveau: "B1", thema: "gesundheit", icon: "krankenhaus", beispiel: "Die Krankschreibung muss ich heute an die Firma schicken.", beispielAr: "لازم أبعت الإجازة المرضية للشركة النهاردة." },
  { id: "w3-tierarzt", wort: "Tierarzt", artikel: "der", plural: "Tierärzte", arabisch: "دكتور بيطري", niveau: "A2", thema: "tiere", icon: "arzt", beispiel: "Der Tierarzt hat gesagt, dass die Katze gesund ist.", beispielAr: "الدكتور البيطري قال إن القطة كويسة." },

  // Ämter und Papiere
  { id: "w3-antrag", wort: "Antrag", artikel: "der", plural: "Anträge", arabisch: "طلب رسمي", niveau: "B1", thema: "amt", icon: "formular", beispiel: "Den Antrag müssen Sie unterschreiben und abgeben.", beispielAr: "الطلب لازم تمضيه وتسلمه." },
  { id: "w3-bescheinigung", wort: "Bescheinigung", artikel: "die", plural: "Bescheinigungen", arabisch: "إفادة / شهادة", niveau: "B1", thema: "amt", icon: "dokument", beispiel: "Bringen Sie eine Bescheinigung von der Schule mit.", beispielAr: "هات معاك إفادة من المدرسة." },
  { id: "w3-frist", wort: "Frist", artikel: "die", plural: "Fristen", arabisch: "مدة محددة / آخر ميعاد", niveau: "B2", thema: "amt", icon: "kalender", beispiel: "Die Frist endet am 15. Januar.", beispielAr: "المدة بتخلص يوم ١٥ يناير." },

  // Arbeit und Bewerbung
  { id: "w3-bewerbung", wort: "Bewerbung", artikel: "die", plural: "Bewerbungen", arabisch: "طلب توظيف", niveau: "B1", thema: "beruf", icon: "dokument", beispiel: "Ich habe meine Bewerbung gestern per E-Mail geschickt.", beispielAr: "أنا بعت طلب التوظيف إمبارح بالإيميل." },
  { id: "w3-lebenslauf", wort: "Lebenslauf", artikel: "der", plural: "Lebensläufe", arabisch: "سيرة ذاتية", niveau: "B1", thema: "beruf", icon: "dokument", beispiel: "Im Lebenslauf fehlt noch Ihre letzte Stelle.", beispielAr: "في السيرة الذاتية لسه ناقص آخر شغل ليك." },
  { id: "w3-gehalt", wort: "Gehalt", artikel: "das", plural: "Gehälter", arabisch: "مرتب", niveau: "B1", thema: "arbeit", icon: "geld", beispiel: "Das Gehalt kommt immer am letzten Werktag.", beispielAr: "المرتب بينزل دايمًا آخر يوم شغل." },
  { id: "w3-kuendigung", wort: "Kündigung", artikel: "die", plural: "Kündigungen", arabisch: "إنهاء العقد / استقالة", niveau: "B2", thema: "arbeit", icon: "dokument", beispiel: "Die Kündigung muss schriftlich beim Arbeitgeber eingehen.", beispielAr: "إنهاء العقد لازم يوصل لصاحب الشغل مكتوب." },
  { id: "w3-praktikum", wort: "Praktikum", artikel: "das", plural: "Praktika", arabisch: "تدريب عملي", niveau: "A2", thema: "beruf", icon: "dokument", beispiel: "Sie macht ein Praktikum bei einer Bank.", beispielAr: "هي بتتدرب في بنك." },
  { id: "w3-ausbildung", wort: "Ausbildung", artikel: "die", plural: "Ausbildungen", arabisch: "تعليم مهني", niveau: "B1", thema: "beruf", icon: "heft", beispiel: "Die Ausbildung dauert drei Jahre.", beispielAr: "التعليم المهني بياخد تلات سنين." },

  // Studium und Schule
  { id: "w3-pruefung", wort: "Prüfung", artikel: "die", plural: "Prüfungen", arabisch: "امتحان", niveau: "A2", thema: "schule", icon: "heft", beispiel: "Die Prüfung besteht aus vier Teilen.", beispielAr: "الامتحان بيتكوّن من أربع أجزاء." },
  { id: "w3-note", wort: "Note", artikel: "die", plural: "Noten", arabisch: "درجة", niveau: "A2", thema: "schule", icon: "heft", beispiel: "In Mathe hatte ich eine schlechte Note.", beispielAr: "في الرياضيات جبت درجة وحشة." },
  { id: "w3-hausaufgabe", wort: "Hausaufgabe", artikel: "die", plural: "Hausaufgaben", arabisch: "واجب", niveau: "A1", thema: "schule", icon: "heft", beispiel: "Die Hausaufgaben machen wir am Abend.", beispielAr: "الواجب بنعمله بالليل." },

  // Wohnen und Haushalt
  { id: "w3-nachbar", wort: "Nachbar", artikel: "der", plural: "Nachbarn", arabisch: "جار", niveau: "A2", thema: "wohnen", icon: "gruppe", beispiel: "Mein Nachbar hat immer laute Musik.", beispielAr: "جاري دايمًا بيشغّل موسيقى عالية." },
  { id: "w3-umzug", wort: "Umzug", artikel: "der", plural: "Umzüge", arabisch: "انتقال لسكن تاني", niveau: "B1", thema: "wohnen", icon: "kiste", beispiel: "Der Umzug ist am ersten Wochenende im Mai.", beispielAr: "الانتقال أول ويك إند في مايو." },
  { id: "w3-kaution", wort: "Kaution", artikel: "die", plural: "Kautionen", arabisch: "تأمين الشقة", niveau: "B1", thema: "wohnen", icon: "geld", beispiel: "Die Kaution beträgt zwei Monatsmieten.", beispielAr: "تأمين الشقة بيبقى إيجار شهرين." },
  { id: "w3-staubsauger", wort: "Staubsauger", artikel: "der", plural: "Staubsauger", arabisch: "مكنسة كهربا", niveau: "A2", thema: "haushalt", icon: "haushalt-staubsauger", beispiel: "Der Staubsauger ist kaputt, wir brauchen einen neuen.", beispielAr: "المكنسة باظت، محتاجين واحدة جديدة." },
  { id: "w3-buegeleisen", wort: "Bügeleisen", artikel: "das", plural: "Bügeleisen", arabisch: "مكواة", niveau: "A2", thema: "haushalt", icon: "haushalt-buegeleisen", beispiel: "Das Bügeleisen steht im Schrank.", beispielAr: "المكواة في الدولاب." },
  { id: "w3-muell", wort: "Müll", artikel: "der", plural: "-", arabisch: "زبالة", niveau: "A2", thema: "umwelt", icon: "muell", beispiel: "Der Müll wird dienstags abgeholt.", beispielAr: "الزبالة بتتلم الثلاثاء." },
  { id: "w3-muelltrennung", wort: "Mülltrennung", artikel: "die", plural: "-", arabisch: "فصل الزبالة", niveau: "B1", thema: "umwelt", icon: "muell", beispiel: "In Deutschland ist die Mülltrennung wichtig.", beispielAr: "في ألمانيا فصل الزبالة حاجة مهمة." },
  { id: "w3-pfand", wort: "Pfand", artikel: "das", plural: "Pfänder", arabisch: "تأمين الزجاجة", niveau: "A2", thema: "umwelt", icon: "getraenk", beispiel: "Auf die Flasche gibt es 25 Cent Pfand.", beispielAr: "على الزجاجة ٢٥ سنت تأمين بترجعهم." },

  // Geld und Einkaufen
  { id: "w3-gebuehr", wort: "Gebühr", artikel: "die", plural: "Gebühren", arabisch: "رسم / عمولة", niveau: "B1", thema: "bank", icon: "geld", beispiel: "Für die Überweisung nimmt die Bank eine Gebühr.", beispielAr: "البنك بياخد عمولة على التحويل." },
  { id: "w3-kontoauszug", wort: "Kontoauszug", artikel: "der", plural: "Kontoauszüge", arabisch: "كشف حساب", niveau: "B1", thema: "bank", icon: "dokument", beispiel: "Ich habe den Kontoauszug nicht verstanden.", beispielAr: "أنا مفهمتش كشف الحساب." },
  { id: "w3-kasse", wort: "Kasse", artikel: "die", plural: "Kassen", arabisch: "كاشير", niveau: "A2", thema: "einkaufen", icon: "kasse", beispiel: "Bitte zahlen Sie an der Kasse.", beispielAr: "لو سمحت ادفع عند الكاشير." },
  { id: "w3-quittung", wort: "Quittung", artikel: "die", plural: "Quittungen", arabisch: "إيصال", niveau: "A2", thema: "einkaufen", icon: "dokument", beispiel: "Brauchen Sie eine Quittung?", beispielAr: "محتاج إيصال؟" },

  // Alltag, Stadt und Medien
  { id: "w3-freizeit", wort: "Freizeit", artikel: "die", plural: "-", arabisch: "وقت الفراغ", niveau: "A2", thema: "alltag", icon: "ball", beispiel: "In meiner Freizeit spiele ich Fußball.", beispielAr: "في وقت فراغي بلعب كورة." },
  { id: "w3-gewohnheit", wort: "Gewohnheit", artikel: "die", plural: "Gewohnheiten", arabisch: "عادة", niveau: "B2", thema: "alltag", icon: "kalender", beispiel: "Eine neue Gewohnheit braucht etwa drei Wochen.", beispielAr: "العادة الجديدة بتاخد حوالي تلات أسابيع." },
  { id: "w3-rathaus", wort: "Rathaus", artikel: "das", plural: "Rathäuser", arabisch: "مبنى البلدية", niveau: "A2", thema: "stadt", icon: "gebaeude", beispiel: "Das Rathaus ist gleich hinter der Kirche.", beispielAr: "البلدية على طول ورا الكنيسة." },
  { id: "w3-oeffnungszeiten", wort: "Öffnungszeiten", artikel: "die", plural: "-", arabisch: "مواعيد العمل", niveau: "A2", thema: "stadt", icon: "kalender", beispiel: "Die Öffnungszeiten stehen an der Tür.", beispielAr: "مواعيد العمل مكتوبة على الباب." },
  { id: "w3-nachrichten", wort: "Nachrichten", artikel: "die", plural: "-", arabisch: "الأخبار", niveau: "B1", thema: "medien", icon: "medien-zeitung", beispiel: "Ich höre die Nachrichten jeden Morgen im Radio.", beispielAr: "بسمع الأخبار كل صباح في الراديو." },
  { id: "w3-werbung", wort: "Werbung", artikel: "die", plural: "Werbungen", arabisch: "إعلانات", niveau: "B1", thema: "medien", icon: "medien-werbung", beispiel: "Im Fernsehen kommt zu viel Werbung.", beispielAr: "في التليفزيون إعلانات كتير أوي." },
  { id: "w3-ladekabel", wort: "Ladekabel", artikel: "das", plural: "Ladekabel", arabisch: "سلك شاحن", niveau: "A2", thema: "telefon", icon: "ladegeraet", beispiel: "Hast du ein Ladekabel für mein Handy?", beispielAr: "عندك سلك شاحن لموبايلي؟" },
  { id: "w3-rueckruf", wort: "Rückruf", artikel: "der", plural: "Rückrufe", arabisch: "مكالمة رد", niveau: "B1", thema: "telefon", icon: "handy", beispiel: "Ich bitte um einen Rückruf bis heute Abend.", beispielAr: "ممكن تكلمني تاني لحد بالليل." },
  { id: "w3-wanderung", wort: "Wanderung", artikel: "die", plural: "Wanderungen", arabisch: "رحلة مشي", niveau: "B1", thema: "natur", icon: "natur-berg", beispiel: "Die Wanderung dauert etwa vier Stunden.", beispielAr: "رحلة المشي بتاخد حوالي أربع ساعات." },
  { id: "w3-vorhersage", wort: "Vorhersage", artikel: "die", plural: "Vorhersagen", arabisch: "توقعات الجو", niveau: "B1", thema: "wetter", icon: "gewitter", beispiel: "Die Vorhersage sagt Regen für morgen.", beispielAr: "توقعات الجو بتقول مطر بكره." },
  { id: "w3-mitgliedsbeitrag", wort: "Mitgliedsbeitrag", artikel: "der", plural: "Mitgliedsbeiträge", arabisch: "اشتراك العضوية", niveau: "B1", thema: "sport", icon: "geld", beispiel: "Der Mitgliedsbeitrag wird jeden Monat abgebucht.", beispielAr: "اشتراك العضوية بيتخصم كل شهر." },
  { id: "w3-mannschaft", wort: "Mannschaft", artikel: "die", plural: "Mannschaften", arabisch: "فريق", niveau: "A2", thema: "sport", icon: "gruppe", beispiel: "Unsere Mannschaft hat gestern gewonnen.", beispielAr: "فريقنا كسب إمبارح." },
  { id: "w3-elternzeit", wort: "Elternzeit", artikel: "die", plural: "-", arabisch: "إجازة الوالدية", niveau: "B2", thema: "familie", icon: "familie", beispiel: "Er nimmt zwei Monate Elternzeit.", beispielAr: "هو واخد شهرين إجازة والدية." },
  { id: "w3-kita", wort: "Kita", artikel: "die", plural: "Kitas", arabisch: "حضانة", niveau: "A2", thema: "familie", icon: "kindergarten", beispiel: "Unser Sohn geht seit August in die Kita.", beispielAr: "ابننا بيروح الحضانة من أغسطس." },
  { id: "w3-groesse", wort: "Größe", artikel: "die", plural: "Größen", arabisch: "مقاس", niveau: "A2", thema: "kleidung", icon: "kleidung-hemd", beispiel: "Haben Sie dieses Hemd in Größe M?", beispielAr: "عندك القميص ده مقاس M؟" },
  { id: "w3-anprobe", wort: "Anprobe", artikel: "die", plural: "Anproben", arabisch: "قياس الهدوم", niveau: "A2", thema: "kleidung", icon: "kleidung-kleid", beispiel: "Die Anprobe ist dort hinten links.", beispielAr: "غرفة القياس هناك ورا على الشمال." },
  { id: "w3-rueckenschmerzen", wort: "Rückenschmerzen", artikel: "die", plural: "-", arabisch: "وجع في الضهر", niveau: "A2", thema: "koerper", icon: "koerper-ruecken", beispiel: "Seit dem Umzug habe ich Rückenschmerzen.", beispielAr: "من ساعة الانتقال عندي وجع في ضهري." },
];
