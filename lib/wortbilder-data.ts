import { WORTBILDER_STADT, WORTBILDER_UMWELT, WORTBILDER_MEDIEN } from "./wortbilder-stadt-umwelt-medien";
import { WORTBILDER_HAUSHALT, WORTBILDER_KOERPER } from "./wortbilder-haushalt-koerper";
import { WORTBILDER_NATUR, WORTBILDER_TIERE } from "./wortbilder-natur-tiere";
import { WORTBILDER_KLEIDUNG } from "./wortbilder-kleidung";
import { WORTBILDER_EXTRA } from "./wortbilder-extra";
import { BANK_WORTSCHATZ } from "./bank-wortschatz";
import { BANK2_WORTSCHATZ } from "./bank2-wortschatz";
import { BANK3_WORTSCHATZ } from "./bank3-wortschatz";
import { BANK4_WORTSCHATZ } from "./bank4-wortschatz";
import { BANK5_WORTSCHATZ } from "./bank5-wortschatz";
import { BANK6_WORTSCHATZ } from "./bank6-wortschatz";
import { BANK7_WORTSCHATZ } from "./bank7-wortschatz";
import { BANK8_WORTSCHATZ } from "./bank8-wortschatz";
import { WORTBILDER_EXTRA_2 } from "./wortbilder-extra-2";

export type Thema =
  | "wohnen"
  | "arbeit"
  | "gesundheit"
  | "reisen"
  | "amt"
  | "einkaufen"
  | "schule"
  | "alltag"
  | "essen"
  | "verkehr"
  | "bank"
  | "telefon"
  | "wetter"
  | "sport"
  | "familie"
  | "beruf"
  | "kleidung"
  | "natur"
  | "tiere"
  | "haushalt"
  | "koerper"
  | "stadt"
  | "umwelt"
  | "medien";

export interface Wortbild {
  id: string;
  wort: string;
  artikel?: "der" | "die" | "das";
  plural?: string;
  arabisch: string;
  niveau: "A1" | "A2" | "B1" | "B2";
  thema: Thema;
  icon: string;
  beispiel: string;
  beispielAr: string;
}

export const THEMEN: { id: Thema; ar: string; de: string }[] = [
  { id: "wohnen", ar: "السكن", de: "Wohnen" },
  { id: "arbeit", ar: "الشغل", de: "Arbeit" },
  { id: "gesundheit", ar: "الصحة", de: "Gesundheit" },
  { id: "reisen", ar: "السفر", de: "Reisen" },
  { id: "amt", ar: "المصالح والأوراق", de: "Ämter" },
  { id: "einkaufen", ar: "الشراء", de: "Einkaufen" },
  { id: "schule", ar: "الدراسة", de: "Schule & Kurs" },
  { id: "alltag", ar: "الحياة اليومية", de: "Alltag" },
  { id: "essen", ar: "الأكل والمطعم", de: "Essen" },
  { id: "verkehr", ar: "المواصلات", de: "Verkehr" },
  { id: "bank", ar: "البنك والبريد", de: "Bank & Post" },
  { id: "telefon", ar: "الهاتف والإنترنت", de: "Telefon & Internet" },
  { id: "wetter", ar: "الطقس", de: "Wetter" },
  { id: "sport", ar: "الرياضة والترفيه", de: "Sport & Freizeit" },
  { id: "familie", ar: "الأسرة والأطفال", de: "Familie & Kinder" },
  { id: "beruf", ar: "العمل والتقديم", de: "Arbeit & Bewerbung" },
  { id: "kleidung", ar: "الهدوم", de: "Kleidung" },
  { id: "natur", ar: "الطبيعة", de: "Natur" },
  { id: "tiere", ar: "الحيوانات", de: "Tiere" },
  { id: "haushalt", ar: "أدوات البيت", de: "Haushalt" },
  { id: "koerper", ar: "الجسم", de: "Körper" },
  { id: "stadt", ar: "المدينة", de: "Stadt" },
  { id: "umwelt", ar: "البيئة", de: "Umwelt" },
  { id: "medien", ar: "الإعلام", de: "Medien" },
];

export const WORTBILDER: Wortbild[] = [
  // Wohnen
  { id: "wohnung", wort: "Wohnung", artikel: "die", plural: "Wohnungen", arabisch: "شقة", niveau: "A2", thema: "wohnen", icon: "haus", beispiel: "Die Wohnung hat zwei Zimmer und einen Balkon.", beispielAr: "الشقة فيها أوضتين وبلكونة." },
  { id: "miete", wort: "Miete", artikel: "die", plural: "Mieten", arabisch: "إيجار", niveau: "A2", thema: "wohnen", icon: "geld", beispiel: "Die Miete kostet 600 Euro pro Monat.", beispielAr: "الإيجار بـ٦٠٠ يورو في الشهر." },
  { id: "vermieter", wort: "Vermieter", artikel: "der", plural: "Vermieter", arabisch: "صاحب الشقة", niveau: "B1", thema: "wohnen", icon: "person", beispiel: "Der Vermieter kommt morgen zur Kontrolle.", beispielAr: "صاحب الشقة جاي بكرة يتفقّد." },
  { id: "nachbar", wort: "Nachbar", artikel: "der", plural: "Nachbarn", arabisch: "جار", niveau: "A2", thema: "wohnen", icon: "person", beispiel: "Mein Nachbar ist sehr freundlich.", beispielAr: "جاري لطيف جدًا." },
  { id: "kueche", wort: "Küche", artikel: "die", plural: "Küchen", arabisch: "مطبخ", niveau: "A2", thema: "wohnen", icon: "kueche", beispiel: "Die Küche ist klein, aber modern.", beispielAr: "المطبخ صغير بس مودرن." },
  { id: "umzug", wort: "Umzug", artikel: "der", plural: "Umzüge", arabisch: "انتقال", niveau: "B1", thema: "wohnen", icon: "kiste", beispiel: "Der Umzug war anstrengend.", beispielAr: "الانتقال كان متعب." },
  { id: "heizung", wort: "Heizung", artikel: "die", plural: "Heizungen", arabisch: "تدفئة", niveau: "B1", thema: "wohnen", icon: "heizung", beispiel: "Die Heizung funktioniert nicht.", beispielAr: "التدفئة مش شغالة." },
  { id: "schluessel", wort: "Schlüssel", artikel: "der", plural: "Schlüssel", arabisch: "مفتاح", niveau: "A2", thema: "wohnen", icon: "schluessel", beispiel: "Ich habe meinen Schlüssel verloren.", beispielAr: "ضيّعت مفتاحي." },

  // Arbeit
  { id: "bewerbung", wort: "Bewerbung", artikel: "die", plural: "Bewerbungen", arabisch: "طلب توظيف", niveau: "B1", thema: "arbeit", icon: "dokument", beispiel: "Ich schicke meine Bewerbung per E-Mail.", beispielAr: "هبعت طلب التوظيف بالإيميل." },
  { id: "vorstellungsgespraech", wort: "Vorstellungsgespräch", artikel: "das", plural: "Vorstellungsgespräche", arabisch: "مقابلة عمل", niveau: "B1", thema: "arbeit", icon: "gespraech", beispiel: "Morgen habe ich ein Vorstellungsgespräch.", beispielAr: "بكرة عندي مقابلة عمل." },
  { id: "lebenslauf", wort: "Lebenslauf", artikel: "der", plural: "Lebensläufe", arabisch: "سيرة ذاتية", niveau: "B1", thema: "arbeit", icon: "dokument", beispiel: "Im Lebenslauf stehen meine Erfahrungen.", beispielAr: "في السيرة الذاتية خبراتي." },
  { id: "kollege", wort: "Kollege", artikel: "der", plural: "Kollegen", arabisch: "زميل", niveau: "A2", thema: "arbeit", icon: "person", beispiel: "Mein Kollege hilft mir oft.", beispielAr: "زميلي بيساعدني كتير." },
  { id: "gehalt", wort: "Gehalt", artikel: "das", plural: "Gehälter", arabisch: "راتب", niveau: "B1", thema: "arbeit", icon: "geld", beispiel: "Das Gehalt kommt am Monatsende.", beispielAr: "الراتب بييجي آخر الشهر." },
  { id: "vertrag", wort: "Vertrag", artikel: "der", plural: "Verträge", arabisch: "عقد", niveau: "B1", thema: "arbeit", icon: "dokument", beispiel: "Ich habe den Vertrag unterschrieben.", beispielAr: "أنا وقّعت العقد." },
  { id: "arbeitszeit", wort: "Arbeitszeit", artikel: "die", plural: "Arbeitszeiten", arabisch: "وقت العمل", niveau: "B1", thema: "arbeit", icon: "uhr", beispiel: "Die Arbeitszeit beginnt um acht Uhr.", beispielAr: "وقت العمل بيبدأ الساعة تمانية." },
  { id: "urlaub", wort: "Urlaub", artikel: "der", plural: "Urlaube", arabisch: "إجازة", niveau: "A2", thema: "arbeit", icon: "urlaub", beispiel: "Im Urlaub fahren wir ans Meer.", beispielAr: "في الإجازة بنروح البحر." },

  // Gesundheit
  { id: "arzt", wort: "Arzt", artikel: "der", plural: "Ärzte", arabisch: "دكتور", niveau: "A2", thema: "gesundheit", icon: "arzt", beispiel: "Der Arzt sagt, ich soll zwei Tage zu Hause bleiben.", beispielAr: "الدكتور بيقول أقعد في البيت يومين." },
  { id: "termin", wort: "Termin", artikel: "der", plural: "Termine", arabisch: "ميعاد", niveau: "A2", thema: "gesundheit", icon: "kalender", beispiel: "Ich habe morgen um zehn Uhr einen Termin.", beispielAr: "عندي بكرة الساعة عشرة ميعاد." },
  { id: "krankenhaus", wort: "Krankenhaus", artikel: "das", plural: "Krankenhäuser", arabisch: "مستشفى", niveau: "A2", thema: "gesundheit", icon: "krankenhaus", beispiel: "Er liegt seit gestern im Krankenhaus.", beispielAr: "هو في المستشفى من امبارح." },
  { id: "tablette", wort: "Tablette", artikel: "die", plural: "Tabletten", arabisch: "حبة دواء", niveau: "A2", thema: "gesundheit", icon: "tablette", beispiel: "Nehmen Sie die Tablette nach dem Essen.", beispielAr: "خد الحبة بعد الأكل." },
  { id: "krankenkasse", wort: "Krankenkasse", artikel: "die", plural: "Krankenkassen", arabisch: "شركة التأمين الصحي", niveau: "B1", thema: "gesundheit", icon: "karte", beispiel: "Die Krankenkasse zahlt die Behandlung.", beispielAr: "شركة التأمين بتدفع العلاج." },
  { id: "schmerzen", wort: "Schmerzen", artikel: "die", plural: "-", arabisch: "ألم", niveau: "A2", thema: "gesundheit", icon: "schmerz", beispiel: "Ich habe starke Schmerzen im Rücken.", beispielAr: "عندي ألم قوي في ضهري." },
  { id: "rezept", wort: "Rezept", artikel: "das", plural: "Rezepte", arabisch: "روشتة", niveau: "A2", thema: "gesundheit", icon: "rezept", beispiel: "Der Arzt schreibt mir ein Rezept.", beispielAr: "الدكتور بيكتبلي روشتة." },
  { id: "apotheke", wort: "Apotheke", artikel: "die", plural: "Apotheken", arabisch: "صيدلية", niveau: "A2", thema: "gesundheit", icon: "apotheke", beispiel: "Die Apotheke ist bis zwanzig Uhr offen.", beispielAr: "الصيدلية فاتحة لحد تمانية بالليل." },

  // Reisen
  { id: "fahrkarte", wort: "Fahrkarte", artikel: "die", plural: "Fahrkarten", arabisch: "تذكرة سفر", niveau: "A2", thema: "reisen", icon: "ticket", beispiel: "Eine Fahrkarte nach München kostet 25 Euro.", beispielAr: "التذكرة لميونخ بـ٢٥ يورو." },
  { id: "bahnhof", wort: "Bahnhof", artikel: "der", plural: "Bahnhöfe", arabisch: "محطة قطر", niveau: "A2", thema: "reisen", icon: "bahnhof", beispiel: "Wir treffen uns am Bahnhof.", beispielAr: "هنتقابل في محطة القطر." },
  { id: "verspaetung", wort: "Verspätung", artikel: "die", plural: "Verspätungen", arabisch: "تأخير", niveau: "A2", thema: "reisen", icon: "uhr", beispiel: "Der Zug hat zwanzig Minuten Verspätung.", beispielAr: "القطر متأخر عشرين دقيقة." },
  { id: "flugzeug", wort: "Flugzeug", artikel: "das", plural: "Flugzeuge", arabisch: "طيارة", niveau: "A2", thema: "reisen", icon: "flugzeug", beispiel: "Das Flugzeug landet um 14 Uhr.", beispielAr: "الطيارة بتنزل الساعة ٢ الظهر." },
  { id: "hotel", wort: "Hotel", artikel: "das", plural: "Hotels", arabisch: "فندق", niveau: "A2", thema: "reisen", icon: "hotel", beispiel: "Wir haben ein Hotel am Strand gebucht.", beispielAr: "حجزنا فندق على البحر." },
  { id: "gepaeck", wort: "Gepäck", artikel: "das", plural: "-", arabisch: "شنط السفر", niveau: "B1", thema: "reisen", icon: "koffer", beispiel: "Mein Gepäck ist leider nicht angekommen.", beispielAr: "للأسف شنطي مجاتش." },
  { id: "reise", wort: "Reise", artikel: "die", plural: "Reisen", arabisch: "رحلة", niveau: "A2", thema: "reisen", icon: "karte", beispiel: "Die Reise nach Berlin dauert vier Stunden.", beispielAr: "الرحلة لبرلين بتاخد أربع ساعات." },
  { id: "ausweis", wort: "Ausweis", artikel: "der", plural: "Ausweise", arabisch: "بطاقة هوية", niveau: "B1", thema: "reisen", icon: "karte", beispiel: "Am Flughafen brauchen Sie einen Ausweis.", beispielAr: "في المطار محتاج بطاقة هوية." },

  // Ämter
  { id: "anmeldung", wort: "Anmeldung", artikel: "die", plural: "Anmeldungen", arabisch: "تسجيل", niveau: "B1", thema: "amt", icon: "formular", beispiel: "Die Anmeldung beim Amt dauert oft lange.", beispielAr: "التسجيل في المصالح بياخد وقت طويل غالبًا." },
  { id: "formular", wort: "Formular", artikel: "das", plural: "Formulare", arabisch: "استمارة", niveau: "B1", thema: "amt", icon: "formular", beispiel: "Bitte füllen Sie das Formular aus.", beispielAr: "لو سمحت املأ الاستمارة." },
  { id: "unterschrift", wort: "Unterschrift", artikel: "die", plural: "Unterschriften", arabisch: "توقيع", niveau: "B1", thema: "amt", icon: "unterschrift", beispiel: "Hier fehlt noch Ihre Unterschrift.", beispielAr: "ناقص توقيعك هنا." },
  { id: "aufenthaltserlaubnis", wort: "Aufenthaltserlaubnis", artikel: "die", plural: "Aufenthaltserlaubnisse", arabisch: "تصريح إقامة", niveau: "B1", thema: "amt", icon: "karte", beispiel: "Meine Aufenthaltserlaubnis läuft im Mai ab.", beispielAr: "تصريح إقامتي بينتهي في مايو." },
  { id: "behoerde", wort: "Behörde", artikel: "die", plural: "Behörden", arabisch: "مصلحة حكومية", niveau: "B1", thema: "amt", icon: "gebaeude", beispiel: "Die Behörde ist montags geschlossen.", beispielAr: "المصلحة مقفولة يوم الاثنين." },
  { id: "bescheinigung", wort: "Bescheinigung", artikel: "die", plural: "Bescheinigungen", arabisch: "شهادة/إثبات", niveau: "B1", thema: "amt", icon: "dokument", beispiel: "Ich brauche eine Bescheinigung vom Arbeitgeber.", beispielAr: "محتاج إثبات من جهة العمل." },
  { id: "frist", wort: "Frist", artikel: "die", plural: "Fristen", arabisch: "موعد نهائي", niveau: "B2", thema: "amt", icon: "kalender", beispiel: "Die Frist endet am 30. Juni.", beispielAr: "الموعد النهائي ٣٠ يونيو." },
  { id: "gebuehr", wort: "Gebühr", artikel: "die", plural: "Gebühren", arabisch: "رسم", niveau: "B1", thema: "amt", icon: "geld", beispiel: "Die Gebühr beträgt 30 Euro.", beispielAr: "الرسم ٣٠ يورو." },

  // Einkaufen
  { id: "rechnung", wort: "Rechnung", artikel: "die", plural: "Rechnungen", arabisch: "فاتورة", niveau: "A2", thema: "einkaufen", icon: "rechnung", beispiel: "Kann ich die Rechnung bitte mitnehmen?", beispielAr: "ممكن آخد الفاتورة لو سمحت؟" },
  { id: "kasse", wort: "Kasse", artikel: "die", plural: "Kassen", arabisch: "الكاشير (الصندوق)", niveau: "A2", thema: "einkaufen", icon: "kasse", beispiel: "Bitte zahlen Sie an der Kasse.", beispielAr: "لو سمحت ادفع عند الكاشير." },
  { id: "rabatt", wort: "Rabatt", artikel: "der", plural: "Rabatte", arabisch: "خصم", niveau: "B1", thema: "einkaufen", icon: "prozent", beispiel: "Auf diese Jacke gibt es 20 Prozent Rabatt.", beispielAr: "على الجاكيت دي خصم ٢٠ في المية." },
  { id: "umtausch", wort: "Umtausch", artikel: "der", plural: "Umtausche", arabisch: "استبدال", niveau: "B1", thema: "einkaufen", icon: "umtausch", beispiel: "Der Umtausch ist nur mit Kassenbon möglich.", beispielAr: "الاستبدال بفاتورة بس." },
  { id: "kassenbon", wort: "Kassenbon", artikel: "der", plural: "Kassenbons", arabisch: "إيصال", niveau: "A2", thema: "einkaufen", icon: "rechnung", beispiel: "Den Kassenbon brauchen Sie beim Umtausch.", beispielAr: "الإيصال هتحتاجه وقت الاستبدال." },
  { id: "angebot", wort: "Angebot", artikel: "das", plural: "Angebote", arabisch: "عرض", niveau: "B1", thema: "einkaufen", icon: "prozent", beispiel: "Diese Woche ist Milch im Angebot.", beispielAr: "الأسبوع ده اللبن عليه عرض." },
  { id: "lieferung", wort: "Lieferung", artikel: "die", plural: "Lieferungen", arabisch: "توصيل", niveau: "B1", thema: "einkaufen", icon: "paket", beispiel: "Die Lieferung kommt am Dienstag.", beispielAr: "التوصيل بييجي يوم الثلاثاء." },
  { id: "groesse", wort: "Größe", artikel: "die", plural: "Größen", arabisch: "مقاس", niveau: "A2", thema: "einkaufen", icon: "lineal", beispiel: "Haben Sie das Hemd in Größe M?", beispielAr: "عندك القميص مقاس M؟" },

  // Schule & Kurs
  { id: "kurs", wort: "Kurs", artikel: "der", plural: "Kurse", arabisch: "كورس", niveau: "A2", thema: "schule", icon: "tafel", beispiel: "Der Kurs beginnt am ersten September.", beispielAr: "الكورس بيبدأ أول سبتمبر." },
  { id: "pruefung", wort: "Prüfung", artikel: "die", plural: "Prüfungen", arabisch: "امتحان", niveau: "A2", thema: "schule", icon: "pruefung", beispiel: "Die Prüfung dauert drei Stunden.", beispielAr: "الامتحان بياخد تلات ساعات." },
  { id: "note", wort: "Note", artikel: "die", plural: "Noten", arabisch: "درجة", niveau: "B1", thema: "schule", icon: "note", beispiel: "Ich habe eine gute Note bekommen.", beispielAr: "جبت درجة كويسة." },
  { id: "hausaufgabe", wort: "Hausaufgabe", artikel: "die", plural: "Hausaufgaben", arabisch: "واجب", niveau: "A2", thema: "schule", icon: "heft", beispiel: "Die Hausaufgabe ist für morgen.", beispielAr: "الواجب لبكرة." },
  { id: "lehrer", wort: "Lehrer", artikel: "der", plural: "Lehrer", arabisch: "مدرس", niveau: "A2", thema: "schule", icon: "person", beispiel: "Der Lehrer erklärt die Grammatik noch einmal.", beispielAr: "المدرس بيشرح القواعد تاني." },
  { id: "teilnehmer", wort: "Teilnehmer", artikel: "der", plural: "Teilnehmer", arabisch: "مشارك", niveau: "B1", thema: "schule", icon: "gruppe", beispiel: "Der Kurs hat zwölf Teilnehmer.", beispielAr: "الكورس فيه ١٢ مشارك." },
  { id: "zeugnis", wort: "Zeugnis", artikel: "das", plural: "Zeugnisse", arabisch: "شهادة تخرج/تقرير درجات", niveau: "B1", thema: "schule", icon: "dokument", beispiel: "Am Ende des Kurses bekommen Sie ein Zeugnis.", beispielAr: "آخر الكورس هتاخد شهادة." },
  { id: "wiederholung", wort: "Wiederholung", artikel: "die", plural: "Wiederholungen", arabisch: "مراجعة", niveau: "B1", thema: "schule", icon: "pfeil", beispiel: "Zur Wiederholung lesen wir den Text noch einmal.", beispielAr: "للمراجعة هنقرأ النص تاني." },

  // Alltag
  { id: "verabredung", wort: "Verabredung", artikel: "die", plural: "Verabredungen", arabisch: "ميعاد/اتفاق", niveau: "A2", thema: "alltag", icon: "gespraech", beispiel: "Ich habe heute Abend eine Verabredung.", beispielAr: "عندي ميعاد النهاردة بالليل." },
  { id: "besorgung", wort: "Besorgung", artikel: "die", plural: "Besorgungen", arabisch: "مشاوير", niveau: "B1", thema: "alltag", icon: "tasche", beispiel: "Ich mache noch schnell die Besorgungen.", beispielAr: "هخلص المشاوير بسرعة." },
  { id: "nachricht", wort: "Nachricht", artikel: "die", plural: "Nachrichten", arabisch: "رسالة", niveau: "A2", thema: "alltag", icon: "handy", beispiel: "Ich habe dir eine Nachricht geschickt.", beispielAr: "بعتنلك رسالة." },
  { id: "verkehr", wort: "Verkehr", artikel: "der", plural: "-", arabisch: "مرور", niveau: "B1", thema: "alltag", icon: "auto", beispiel: "Heute ist viel Verkehr in der Stadt.", beispielAr: "النهاردة المرور كتير في البلد." },
  { id: "wetter", wort: "Wetter", artikel: "das", plural: "-", arabisch: "جو", niveau: "A2", thema: "alltag", icon: "wetter", beispiel: "Das Wetter ist morgen besser.", beispielAr: "الجو بكرة أحسن." },
  { id: "laerm", wort: "Lärm", artikel: "der", plural: "-", arabisch: "إزعاج", niveau: "B1", thema: "alltag", icon: "lautsprecher", beispiel: "Der Lärm von der Straße stört mich.", beispielAr: "إزعاج الشارع بيضايقني." },
  { id: "muell", wort: "Müll", artikel: "der", plural: "-", arabisch: "زبالة", niveau: "A2", thema: "alltag", icon: "muell", beispiel: "Der Müll wird dienstags abgeholt.", beispielAr: "الزبالة بتتلم يوم الثلاثاء." },
  { id: "nachbarin", wort: "Nachbarin", artikel: "die", plural: "Nachbarinnen", arabisch: "جارة", niveau: "A2", thema: "alltag", icon: "person", beispiel: "Meine Nachbarin gießt die Blumen.", beispielAr: "جارتي بتسقي الزرع." },
];

// The first eight themes plus the eight exam themes. Both files share one type,
// so the deck and the filters treat them the same way.

// The first 200 cards used to share 94 generic icons, so different words showed
// the same picture. Each of these words now has its own drawing in
// public/wortbilder/w-<id>.svg; the map keeps the theme files untouched.
const LEGACY_ART: Record<string, string> = {
  "abteilung": "w-abteilung",
  "adresse": "w-adresse",
  "angebot": "w-angebot",
  "anmeldung": "w-anmeldung",
  "anschreiben": "w-anschreiben",
  "antrag": "w-antrag",
  "arbeitgeber": "w-arbeitgeber",
  "arbeitszeit": "w-arbeitszeit",
  "aufenthaltserlaubnis": "w-aufenthaltserlaubnis",
  "ausflug": "w-ausflug",
  "ausweis": "w-ausweis",
  "bankkarte": "w-bankkarte",
  "baustelle": "w-baustelle",
  "behoerde": "w-behoerde",
  "bescheid": "w-bescheid",
  "bescheinigung": "w-bescheinigung",
  "besprechung": "w-besprechung",
  "bestellung": "w-bestellung",
  "besuch": "w-besuch",
  "bewerbung": "w-bewerbung",
  "brief": "w-brief",
  "datenvolumen": "w-datenvolumen",
  "dauerauftrag": "w-dauerauftrag",
  "ehefrau": "w-ehefrau",
  "ehemann": "w-ehemann",
  "eintritt": "w-eintritt",
  "eltern": "w-eltern",
  "erfahrung": "w-erfahrung",
  "erziehung": "w-erziehung",
  "fahrplan": "w-fahrplan",
  "feierabend": "w-feierabend",
  "fieber": "w-fieber",
  "flughafen": "w-flughafen",
  "fortbildung": "w-fortbildung",
  "frist": "w-frist",
  "fuehrerschein": "w-fuehrerschein",
  "gebuehr": "w-gebuehr",
  "gebuehr-bank": "w-gebuehr-bank",
  "gehalt": "w-gehalt",
  "genehmigung": "w-genehmigung",
  "gepaeckband": "w-gepaeckband",
  "geschwister": "w-geschwister",
  "glatteis": "w-glatteis",
  "grad": "w-grad",
  "grammatik-wort": "w-grammatik-wort",
  "grenze": "w-grenze",
  "grosseltern": "w-grosseltern",
  "hausaufgabe": "w-hausaufgabe",
  "hitzewelle": "w-hitzewelle",
  "hotline": "w-hotline",
  "husten": "w-husten",
  "iban": "w-iban",
  "kaese": "w-kaese",
  "kassenbon": "w-kassenbon",
  "kassenbon-kurz": "w-kassenbon-kurz",
  "kaution": "w-kaution",
  "kita-platz": "w-kita-platz",
  "kochrezept": "w-kochrezept",
  "kollege": "w-kollege",
  "konzert": "w-konzert",
  "krankenkasse": "w-krankenkasse",
  "krankmeldung": "w-krankmeldung",
  "krankschreibung": "w-krankschreibung",
  "kuendigung": "w-kuendigung",
  "kurs": "w-kurs",
  "kursgebuehr": "w-kursgebuehr",
  "lebenslauf": "w-lebenslauf",
  "lehrbuch": "w-lehrbuch",
  "lehrer": "w-lehrer",
  "lieferdienst": "w-lieferdienst",
  "lieferung": "w-lieferung",
  "mannschaft": "w-mannschaft",
  "meldebescheinigung": "w-meldebescheinigung",
  "miete": "w-miete",
  "mitglied": "w-mitglied",
  "nachbar": "w-nachbar",
  "nachbarin": "w-nachbarin",
  "nachricht": "w-nachricht",
  "nebenkosten": "w-nebenkosten",
  "paeckchen": "w-paeckchen",
  "praktikum": "w-praktikum",
  "probezeit": "w-probezeit",
  "rabatt": "w-rabatt",
  "reise": "w-reise",
  "reisebuero": "w-reisebuero",
  "reisefuehrer": "w-reisefuehrer",
  "restaurant": "w-restaurant",
  "schicht": "w-schicht",
  "sohn": "w-sohn",
  "sonderangebot": "w-sonderangebot",
  "sperrmuell": "w-sperrmuell",
  "sprachnachricht": "w-sprachnachricht",
  "sprechstunde": "w-sprechstunde",
  "stau": "w-stau",
  "stelle": "w-stelle",
  "stunde": "w-stunde",
  "tarif": "w-tarif",
  "teilnehmer": "w-teilnehmer",
  "teilzeit": "w-teilzeit",
  "termin": "w-termin",
  "tochter": "w-tochter",
  "trinkgeld": "w-trinkgeld",
  "ueberstunden": "w-ueberstunden",
  "ueberweisung": "w-ueberweisung",
  "umleitung": "w-umleitung",
  "umtausch-verkauf": "w-umtausch-verkauf",
  "untersuchung": "w-untersuchung",
  "verabredung": "w-verabredung",
  "verein": "w-verein",
  "verkehr": "w-verkehr",
  "vermieter": "w-vermieter",
  "verspaetung": "w-verspaetung",
  "vertrag": "w-vertrag",
  "vollzeit": "w-vollzeit",
  "vorstellungsgespraech": "w-vorstellungsgespraech",
  "wetterbericht": "w-wetterbericht",
  "wiederholung": "w-wiederholung",
  "wohngemeinschaft": "w-wohngemeinschaft",
  "wortschatz": "w-wortschatz",
  "zeugnis": "w-zeugnis",
  "zeugnis-arbeit": "w-zeugnis-arbeit",
  "zimmer": "w-zimmer",
  "zutat": "w-zutat",
};

const withLegacyArt = (list: Wortbild[]): Wortbild[] =>
  list.map((wort) => (LEGACY_ART[wort.id] ? { ...wort, icon: LEGACY_ART[wort.id] } : wort));

export const ALL_WORTBILDER: Wortbild[] = withLegacyArt([...WORTBILDER, ...WORTBILDER_EXTRA, ...WORTBILDER_KLEIDUNG, ...WORTBILDER_NATUR, ...WORTBILDER_TIERE, ...WORTBILDER_HAUSHALT, ...WORTBILDER_KOERPER, ...WORTBILDER_STADT, ...WORTBILDER_UMWELT, ...WORTBILDER_MEDIEN, ...WORTBILDER_EXTRA_2, ...BANK_WORTSCHATZ, ...BANK2_WORTSCHATZ, ...BANK3_WORTSCHATZ, ...BANK4_WORTSCHATZ, ...BANK5_WORTSCHATZ, ...BANK6_WORTSCHATZ, ...BANK7_WORTSCHATZ, ...BANK8_WORTSCHATZ]);
