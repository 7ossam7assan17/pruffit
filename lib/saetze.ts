// The sentence library. Each line is a sentence a learner can use as it stands,
// with its Arabic beside it and the situation it belongs to, so the page can be
// searched by what the visitor wants to say and not only by the German word.

export interface Satz {
  id: string;
  de: string;
  ar: string;
  thema: string;
}

export const SAETZE_THEMEN = [
  "التحيات والتعريف",
  "الأسرة والناس",
  "البيت والسكن",
  "العمل والمكتب",
  "التسوق والمطعم",
  "السفر والمواصلات",
  "الصحة والمواعيد",
  "الوقت والأرقام",
  "الرأي والمشاعر",
  "الهاتف والخدمة",
] as const;

export const SAETZE: Satz[] = [
  // التحيات والتعريف
  { id: "s-001", de: "Guten Morgen! Wie geht es Ihnen?", ar: "صباح الخير! كيف حالك؟", thema: "التحيات والتعريف" },
  { id: "s-002", de: "Guten Tag, ich heiße Hossam Hassan.", ar: "طاب نهارك، اسمي حسام حسن.", thema: "التحيات والتعريف" },
  { id: "s-003", de: "Freut mich, Sie kennenzulernen.", ar: "يسعدني التعرّف بك.", thema: "التحيات والتعريف" },
  { id: "s-004", de: "Ich komme aus Ägypten und wohne in Kairo.", ar: "أنا من مصر وأسكن في القاهرة.", thema: "التحيات والتعريف" },
  { id: "s-005", de: "Wie heißen Sie bitte?", ar: "ما اسمك من فضلك؟", thema: "التحيات والتعريف" },
  { id: "s-006", de: "Können Sie das bitte buchstabieren?", ar: "هل يمكنك تهجئة ذلك من فضلك؟", thema: "التحيات والتعريف" },
  { id: "s-007", de: "Es tut mir leid, ich habe Sie nicht verstanden.", ar: "أعتذر، لم أفهمك.", thema: "التحيات والتعريف" },
  { id: "s-008", de: "Sprechen Sie bitte etwas langsamer.", ar: "تحدث ببطء أكثر قليلًا من فضلك.", thema: "التحيات والتعريف" },
  { id: "s-009", de: "Bis später! Schönen Tag noch.", ar: "إلى لقاء قريب! أتمنى لك يومًا طيبًا.", thema: "التحيات والتعريف" },
  { id: "s-010", de: "Auf Wiedersehen und ein schönes Wochenende!", ar: "إلى اللقاء وعطلة سعيدة!", thema: "التحيات والتعريف" },

  // الأسرة والناس
  { id: "s-011", de: "Ich bin verheiratet und habe zwei Kinder.", ar: "أنا متزوج وعندي طفلان.", thema: "الأسرة والناس" },
  { id: "s-012", de: "Meine Schwester wohnt bei meinen Eltern.", ar: "أختي تسكن مع والديّ.", thema: "الأسرة والناس" },
  { id: "s-013", de: "Wie alt ist dein Bruder?", ar: "كم عمر أخيك؟", thema: "الأسرة والناس" },
  { id: "s-014", de: "Mein Vater arbeitet als Ingenieur.", ar: "والدي يعمل مهندسًا.", thema: "الأسرة والناس" },
  { id: "s-015", de: "Wir treffen uns am Freitag mit Freunden.", ar: "نتقابل الجمعة مع أصدقاء.", thema: "الأسرة والناس" },
  { id: "s-016", de: "Sie sieht ihrer Mutter sehr ähnlich.", ar: "هي تشبه أمها كثيرًا.", thema: "الأسرة والناس" },
  { id: "s-017", de: "Er ist ein guter Nachbar und hilft immer.", ar: "هو جار طيب ويساعد دائمًا.", thema: "الأسرة والناس" },
  { id: "s-018", de: "Meine Großeltern leben auf dem Land.", ar: "أجدادي يعيشون في الريف.", thema: "الأسرة والناس" },

  // البيت والسكن
  { id: "s-019", de: "Ich suche eine Wohnung mit zwei Zimmern.", ar: "أبحث عن شقة بغرفتين.", thema: "البيت والسكن" },
  { id: "s-020", de: "Die Miete ist zu hoch für mich.", ar: "الإيجار مرتفع جدًا بالنسبة لي.", thema: "البيت والسكن" },
  { id: "s-021", de: "Die Wohnung liegt im dritten Stock.", ar: "الشقة في الطابق الثالث.", thema: "البيت والسكن" },
  { id: "s-022", de: "Gibt es einen Aufzug im Gebäude?", ar: "هل يوجد مصعد في المبنى؟", thema: "البيت والسكن" },
  { id: "s-023", de: "Die Küche ist klein, aber sehr hell.", ar: "المطبخ صغير لكنه مضيء جدًا.", thema: "البيت والسكن" },
  { id: "s-024", de: "Ich muss heute noch die Wäsche waschen.", ar: "لا بد أن أغسل الملابس اليوم.", thema: "البيت والسكن" },
  { id: "s-025", de: "Der Vermieter hat die Heizung repariert.", ar: "المالك أصلح التدفئة.", thema: "البيت والسكن" },
  { id: "s-026", de: "Wir zahlen die Nebenkosten jeden Monat.", ar: "ندفع المصاريف الإضافية كل شهر.", thema: "البيت والسكن" },

  // العمل والمكتب
  { id: "s-027", de: "Ich arbeite seit drei Jahren in dieser Firma.", ar: "أعمل في هذه الشركة منذ ثلاث سنوات.", thema: "العمل والمكتب" },
  { id: "s-028", de: "Können wir das Meeting auf morgen verschieben?", ar: "هل يمكننا تأجيل الاجتماع إلى الغد؟", thema: "العمل والمكتب" },
  { id: "s-029", de: "Ich schicke Ihnen die Unterlagen heute per E-Mail.", ar: "سأرسل لك المستندات اليوم بالبريد الإلكتروني.", thema: "العمل والمكتب" },
  { id: "s-030", de: "Der Bericht muss bis Freitag fertig sein.", ar: "التقرير يجب أن يكون جاهزًا بحلول الجمعة.", thema: "العمل والمكتب" },
  { id: "s-031", de: "Ich habe einen Termin mit dem Kunden um zehn Uhr.", ar: "عندي موعد مع العميل الساعة العاشرة.", thema: "العمل والمكتب" },
  { id: "s-032", de: "Könnten Sie mir dabei helfen?", ar: "هل يمكنك مساعدتي في ذلك؟", thema: "العمل والمكتب" },
  { id: "s-033", de: "Ich bin heute leider krank und kann nicht kommen.", ar: "للأسف أنا مريض اليوم ولا أستطيع الحضور.", thema: "العمل والمكتب" },
  { id: "s-034", de: "Wir suchen einen Kollegen für das neue Projekt.", ar: "نبحث عن زميل للمشروع الجديد.", thema: "العمل والمكتب" },
  { id: "s-035", de: "Die Besprechung beginnt pünktlich um neun Uhr.", ar: "الاجتماع يبدأ في التاسعة تمامًا.", thema: "العمل والمكتب" },

  // التسوق والمطعم
  { id: "s-036", de: "Was kostet dieses Hemd?", ar: "كم سعر هذا القميص؟", thema: "التسوق والمطعم" },
  { id: "s-037", de: "Haben Sie das auch in einer größeren Größe?", ar: "هل عندكم هذا بمقاس أكبر؟", thema: "التسوق والمطعم" },
  { id: "s-038", de: "Ich nehme das, danke.", ar: "سآخذ هذا، شكرًا.", thema: "التسوق والمطعم" },
  { id: "s-039", de: "Kann ich mit Karte bezahlen?", ar: "هل أستطيع الدفع بالبطاقة؟", thema: "التسوق والمطعم" },
  { id: "s-040", de: "Ich hätte gern einen Kaffee und ein Wasser.", ar: "أريد قهوة وزجاجة ماء من فضلك.", thema: "التسوق والمطعم" },
  { id: "s-041", de: "Die Rechnung bitte!", ar: "الحساب من فضلك!", thema: "التسوق والمطعم" },
  { id: "s-042", de: "Das Essen war sehr lecker.", ar: "الأكل كان لذيذًا جدًا.", thema: "التسوق والمطعم" },
  { id: "s-043", de: "Wo finde ich die Milch?", ar: "أين أجد اللبن؟", thema: "التسوق والمطعم" },
  { id: "s-044", de: "Ich möchte das umtauschen, es passt nicht.", ar: "أريد استبدال هذا، فهو لا يناسبني.", thema: "التسوق والمطعم" },

  // السفر والمواصلات
  { id: "s-045", de: "Wann fährt der nächste Zug nach Berlin?", ar: "متى يتحرك القطار التالي إلى برلين؟", thema: "السفر والمواصلات" },
  { id: "s-046", de: "Eine Fahrkarte nach München, bitte.", ar: "تذكرة إلى ميونخ من فضلك.", thema: "السفر والمواصلات" },
  { id: "s-047", de: "Muss ich hier umsteigen?", ar: "هل يجب أن أغيّر القطار هنا؟", thema: "السفر والمواصلات" },
  { id: "s-048", de: "Wie lange dauert die Fahrt?", ar: "كم تستغرق الرحلة؟", thema: "السفر والمواصلات" },
  { id: "s-049", de: "Der Zug hat zwanzig Minuten Verspätung.", ar: "القطار متأخر عشرين دقيقة.", thema: "السفر والمواصلات" },
  { id: "s-050", de: "Wo ist der Bahnsteig für Gleis drei?", ar: "أين رصيف المسار الثالث؟", thema: "السفر والمواصلات" },
  { id: "s-051", de: "Ich habe meinen Koffer im Hotel vergessen.", ar: "نسيت حقيبتي في الفندق.", thema: "السفر والمواصلات" },
  { id: "s-052", de: "Können Sie mir den Weg zum Flughafen zeigen?", ar: "هل يمكنك أن تدلّني على الطريق إلى المطار؟", thema: "السفر والمواصلات" },
  { id: "s-053", de: "Ich möchte ein Zimmer für zwei Nächte buchen.", ar: "أريد حجز غرفة لليلتين.", thema: "السفر والمواصلات" },

  // الصحة والمواعيد
  { id: "s-054", de: "Ich habe Kopfschmerzen und Fieber.", ar: "عندي صداع وحمّى.", thema: "الصحة والمواعيد" },
  { id: "s-055", de: "Ich brauche einen Termin beim Arzt.", ar: "أحتاج موعدًا عند الطبيب.", thema: "الصحة والمواعيد" },
  { id: "s-056", de: "Es tut hier sehr weh.", ar: "هنا يؤلمني بشدة.", thema: "الصحة والمواعيد" },
  { id: "s-057", de: "Nehmen Sie die Tabletten dreimal täglich.", ar: "تناول الأقراص ثلاث مرات يوميًا.", thema: "الصحة والمواعيد" },
  { id: "s-058", de: "Mein Hals ist entzündet.", ar: "حلقي ملتهب.", thema: "الصحة والمواعيد" },
  { id: "s-059", de: "Haben Sie einen Termin am Montag frei?", ar: "هل عندك موعد متاح يوم الاثنين؟", thema: "الصحة والمواعيد" },
  { id: "s-060", de: "Ich bin heute nicht gut in Form.", ar: "حالتي ليست جيدة اليوم.", thema: "الصحة والمواعيد" },

  // الوقت والأرقام
  { id: "s-061", de: "Wie spät ist es jetzt?", ar: "كم الساعة الآن؟", thema: "الوقت والأرقام" },
  { id: "s-062", de: "Es ist halb acht.", ar: "الساعة السابعة والنصف.", thema: "الوقت والأرقام" },
  { id: "s-063", de: "Der Kurs beginnt um Viertel nach neun.", ar: "الكورس يبدأ في التاسعة والربع.", thema: "الوقت والأرقام" },
  { id: "s-064", de: "Ich habe leider keine Zeit am Dienstag.", ar: "للأسف ليس عندي وقت يوم الثلاثاء.", thema: "الوقت والأرقام" },
  { id: "s-065", de: "Wir sehen uns in zwei Wochen.", ar: "نتقابل بعد أسبوعين.", thema: "الوقت والأرقام" },
  { id: "s-066", de: "Das kostet neunzehn Euro fünfzig.", ar: "سعر هذا تسعة عشر يورو وخمسون سنتًا.", thema: "الوقت والأرقام" },

  // الرأي والمشاعر
  { id: "s-067", de: "Meiner Meinung nach ist das eine gute Idee.", ar: "في رأيي هذه فكرة جيدة.", thema: "الرأي والمشاعر" },
  { id: "s-068", de: "Ich bin damit nicht einverstanden.", ar: "أنا لا أوافق على ذلك.", thema: "الرأي والمشاعر" },
  { id: "s-069", de: "Das finde ich sehr interessant.", ar: "أجد ذلك مثيرًا للاهتمام جدًا.", thema: "الرأي والمشاعر" },
  { id: "s-070", de: "Ich freue mich sehr darüber.", ar: "أنا سعيد جدًا بذلك.", thema: "الرأي والمشاعر" },
  { id: "s-071", de: "Es tut mir leid, das war nicht meine Absicht.", ar: "أعتذر، لم يكن ذلك مقصدي.", thema: "الرأي والمشاعر" },
  { id: "s-072", de: "Ich bin ein bisschen nervös vor der Prüfung.", ar: "أنا متوتر قليلًا قبل الامتحان.", thema: "الرأي والمشاعر" },
  { id: "s-073", de: "Das ist mir egal.", ar: "لا يهمني ذلك.", thema: "الرأي والمشاعر" },
  { id: "s-074", de: "Ich stimme Ihnen zu.", ar: "أنا أتفق معك.", thema: "الرأي والمشاعر" },

  // الهاتف والخدمة
  { id: "s-075", de: "Könnten Sie mich bitte mit dem Kundenservice verbinden?", ar: "هل يمكنك توصيلي بخدمة العملاء من فضلك؟", thema: "الهاتف والخدمة" },
  { id: "s-076", de: "Ich möchte eine Beschwerde einreichen.", ar: "أريد تقديم شكوى.", thema: "الهاتف والخدمة" },
  { id: "s-077", de: "Meine Bestellung ist noch nicht angekommen.", ar: "طلبي لم يصل بعد.", thema: "الهاتف والخدمة" },
  { id: "s-078", de: "Können Sie mir das schriftlich bestätigen?", ar: "هل يمكنك تأكيد ذلك لي كتابةً؟", thema: "الهاتف والخدمة" },
  { id: "s-079", de: "Ich rufe später noch einmal an.", ar: "سأتصل مرة أخرى لاحقًا.", thema: "الهاتف والخدمة" },
  { id: "s-080", de: "Vielen Dank für Ihre Hilfe. Auf Wiederhören!", ar: "شكرًا جزيلًا على مساعدتك. إلى اللقاء في مكالمة أخرى!", thema: "الهاتف والخدمة" },
];

export const SAETZE_ANZAHL = SAETZE.length;
