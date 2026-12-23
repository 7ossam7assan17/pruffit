// New themes for the picture vocabulary, written for PrüfFit in the same shape
// as the first eight themes: article, plural, level, Arabic meaning and one
// German example sentence with its Arabic translation.
import type { Wortbild } from "./wortbilder-data";

export const WORTBILDER_EXTRA: Wortbild[] = [
  // Essen
  { id: "gemuese", wort: "Gemüse", artikel: "das", plural: "-", arabisch: "خضار", niveau: "A2", thema: "essen", icon: "gemuese", beispiel: "Frisches Gemüse ist auf dem Markt billiger.", beispielAr: "الخضار الطازج أرخص في السوق." },
  { id: "obst", wort: "Obst", artikel: "das", plural: "-", arabisch: "فاكهة", niveau: "A2", thema: "essen", icon: "obst", beispiel: "Zum Frühstück esse ich immer Obst.", beispielAr: "في الفطور نأكل فاكهة دائمًا." },
  { id: "getraenk", wort: "Getränk", artikel: "das", plural: "Getränke", arabisch: "مشروب", niveau: "A2", thema: "essen", icon: "getraenk", beispiel: "Welches Getränk möchten Sie?", beispielAr: "ماذا تحب أن تشرب؟" },

  // Verkehr

  // Bank und Post
  { id: "iban", wort: "IBAN", artikel: "die", plural: "IBANs", arabisch: "رقم الحساب الدولي", niveau: "B1", thema: "bank", icon: "dokument", beispiel: "Schreiben Sie die IBAN auf das Formular.", beispielAr: "اكتب رقم الحساب الدولي على الاستمارة." },
  { id: "bankkarte", wort: "Bankkarte", artikel: "die", plural: "Bankkarten", arabisch: "بطاقة بنك", niveau: "A2", thema: "bank", icon: "karte", beispiel: "Ich habe meine Bankkarte zu Hause vergessen.", beispielAr: "نسيت بطاقة البنك في البيت." },

  // Telefon und Internet
  { id: "email", wort: "E-Mail", artikel: "die", plural: "E-Mails", arabisch: "بريد إلكتروني", niveau: "A2", thema: "telefon", icon: "computer", beispiel: "Ich lese meine E-Mails nur abends.", beispielAr: "أقرأ رسائلي الإلكترونية في الليل فقط." },
  { id: "internet", wort: "Internet", artikel: "das", plural: "-", arabisch: "إنترنت", niveau: "A2", thema: "telefon", icon: "wifi", beispiel: "Das Internet im Zug ist sehr langsam.", beispielAr: "الإنترنت في القطار بطيء جدًا." },
  { id: "app", wort: "App", artikel: "die", plural: "Apps", arabisch: "تطبيق", niveau: "A2", thema: "telefon", icon: "app", beispiel: "Die App zeigt die Abfahrtszeiten der Busse.", beispielAr: "التطبيق يعرض مواعيد قيام الحافلات." },
  { id: "akkuladegeraet", wort: "Ladegerät", artikel: "das", plural: "Ladegeräte", arabisch: "شاحن", niveau: "A2", thema: "telefon", icon: "ladegeraet", beispiel: "Hast du ein Ladegerät für mein Handy?", beispielAr: "هل لديك شاحن لهاتفي؟" },
  { id: "tarif", wort: "Tarif", artikel: "der", plural: "Tarife", arabisch: "باقة سعرية", niveau: "B1", thema: "telefon", icon: "dokument", beispiel: "Mein Tarif hat zehn Gigabyte pro Monat.", beispielAr: "باقتي فيها ١٠ جيجا في الشهر." },
  { id: "hotline", wort: "Hotline", artikel: "die", plural: "Hotlines", arabisch: "خط الدعم", niveau: "B1", thema: "telefon", icon: "gespraech", beispiel: "Die Hotline ist nur bis achtzehn Uhr besetzt.", beispielAr: "خط الدعم يعمل إلى السادسة مساءً فقط." },

  // Wetter
  { id: "grad", wort: "Grad", artikel: "das", plural: "Grad", arabisch: "درجة", niveau: "A2", thema: "wetter", icon: "thermometer", beispiel: "Morgen werden es dreißig Grad.", beispielAr: "غدًا ستصل الحرارة إلى ٣٠ درجة." },

  // Sport und Freizeit
  { id: "schwimmen", wort: "Schwimmen", artikel: "das", plural: "-", arabisch: "سباحة", niveau: "A2", thema: "sport", icon: "schwimmen", beispiel: "Schwimmen ist gut für den Rücken.", beispielAr: "السباحة جيدة للظهر." },
  { id: "fitnessstudio", wort: "Fitnessstudio", artikel: "das", plural: "Fitnessstudios", arabisch: "جيم", niveau: "B1", thema: "sport", icon: "hantel", beispiel: "Das Fitnessstudio kostet 30 Euro im Monat.", beispielAr: "الصالة الرياضية بـ٣٠ يورو في الشهر." },
  { id: "mitglied", wort: "Mitglied", artikel: "das", plural: "Mitglieder", arabisch: "عضو", niveau: "B1", thema: "sport", icon: "person", beispiel: "Der Verein hat über zweihundert Mitglieder.", beispielAr: "النادي يضم أكثر من ٢٠٠ عضو." },
  { id: "eintritt", wort: "Eintritt", artikel: "der", plural: "Eintritte", arabisch: "تذكرة دخول", niveau: "B1", thema: "sport", icon: "ticket", beispiel: "Der Eintritt ins Museum ist am Sonntag frei.", beispielAr: "الدخول للمتحف مجاني يوم الأحد." },

  // Familie und Kinder
  { id: "familie", wort: "Familie", artikel: "die", plural: "Familien", arabisch: "عيلة", niveau: "A2", thema: "familie", icon: "familie", beispiel: "Meine Familie lebt in Kairo.", beispielAr: "أسرتي تعيش في القاهرة." },
  { id: "geschwister", wort: "Geschwister", artikel: "die", plural: "-", arabisch: "أخوات", niveau: "A2", thema: "familie", icon: "gruppe", beispiel: "Hast du Geschwister?", beispielAr: "هل لديك إخوة؟" },
  { id: "kita-platz", wort: "Kita-Platz", artikel: "der", plural: "Kita-Plätze", arabisch: "مكان حضانة", niveau: "B1", thema: "familie", icon: "kindergarten", beispiel: "Einen Kita-Platz zu finden ist sehr schwer.", beispielAr: "إيجاد مكان في الحضانة صعب جدًا." },

  // Arbeit und Bewerbung
  { id: "ueberstunden", wort: "Überstunden", artikel: "die", plural: "-", arabisch: "ساعات إضافية", niveau: "B1", thema: "beruf", icon: "uhr", beispiel: "Die Überstunden werden nicht bezahlt.", beispielAr: "الساعات الإضافية لا تُدفع." },

  // Fünf weitere Wörter je Thema der ersten acht Themen
  { id: "strom", wort: "Strom", artikel: "der", plural: "-", arabisch: "كهربا", niveau: "A2", thema: "wohnen", icon: "strom", beispiel: "Der Strom ist heute ausgefallen.", beispielAr: "الكهربا قطعت اليوم." },


  { id: "krankschreibung", wort: "Krankschreibung", artikel: "die", plural: "Krankschreibungen", arabisch: "إجازة مرضية", niveau: "B1", thema: "gesundheit", icon: "dokument", beispiel: "Der Arzt hat mir eine Krankschreibung für eine Woche gegeben.", beispielAr: "الدكتور أداني إجازة مرضية أسبوع." },

  { id: "reisebuero", wort: "Reisebüro", artikel: "das", plural: "Reisebüros", arabisch: "مكتب سفر", niveau: "A2", thema: "reisen", icon: "gebaeude", beispiel: "Wir haben die Reise im Reisebüro gebucht.", beispielAr: "حجزنا الرحلة من مكتب السفر." },

  { id: "bescheid", wort: "Bescheid", artikel: "der", plural: "Bescheide", arabisch: "قرار رسمي", niveau: "B2", thema: "amt", icon: "brief", beispiel: "Der Bescheid kam nach drei Wochen per Post.", beispielAr: "القرار وصل بعد ثلاث أسابيع بالبريد." },


  { id: "stunde", wort: "Stunde", artikel: "die", plural: "Stunden", arabisch: "ساعة (مدة)", niveau: "A2", thema: "schule", icon: "uhr", beispiel: "Der Kurs dauert zwei Stunden.", beispielAr: "الدورة تستغرق ساعتين." },
  { id: "lehrbuch", wort: "Lehrbuch", artikel: "das", plural: "Lehrbücher", arabisch: "كتاب المنهج", niveau: "A2", thema: "schule", icon: "heft", beispiel: "Das Lehrbuch kostet fünfundzwanzig Euro.", beispielAr: "كتاب المنهج بـ٢٥ يورو." },
  { id: "grammatik-wort", wort: "Grammatik", artikel: "die", plural: "Grammatiken", arabisch: "قواعد", niveau: "A2", thema: "schule", icon: "tafel", beispiel: "Die Grammatik im B1-Kurs ist nicht schwer.", beispielAr: "القواعد في دورة B1 ليست صعبة." },

  { id: "besuch", wort: "Besuch", artikel: "der", plural: "Besuche", arabisch: "زيارة", niveau: "A2", thema: "alltag", icon: "person", beispiel: "Wir bekommen am Sonntag Besuch.", beispielAr: "عندنا زيارة يوم الأحد." },
  { id: "putzmittel", wort: "Putzmittel", artikel: "das", plural: "Putzmittel", arabisch: "منظف", niveau: "A2", thema: "alltag", icon: "putzmittel", beispiel: "Die Putzmittel stehen unter der Spüle.", beispielAr: "المنظفات واقفة تحت الحوض." },
  { id: "reparatur", wort: "Reparatur", artikel: "die", plural: "Reparaturen", arabisch: "إصلاح", niveau: "B1", thema: "alltag", icon: "werkzeug", beispiel: "Die Reparatur kostet mehr als ein neues Gerät.", beispielAr: "الإصلاح أغلى من جهاز جديد." },
];
