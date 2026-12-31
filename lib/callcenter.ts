// German for the call centre: what the agent says on a real call, in the order a
// call runs, with the Arabic a new agent needs beside it. Written for PrüFit;
// nothing is copied from a course book.

export interface CallPhrase {
  de: string;
  ar: string;
  /** A line on when the sentence fits, where the register matters. */
  hinweis?: string;
}

export interface CallAbschnitt {
  id: string;
  titel: string;
  titelDe: string;
  intro: string;
  phrasen: CallPhrase[];
}

export interface CallDialog {
  id: string;
  titel: string;
  situation: string;
  zeilen: { speaker: "Kunde" | "Agent"; de: string; ar: string }[];
}

export const CALL_ABSCHNITTE: CallAbschnitt[] = [
  {
    id: "start",
    titel: "بداية المكالمة والتعريف",
    titelDe: "Begrüßung und Identifikation",
    intro: "أول عشر ثوانٍ تحدّد انطباع العميل: تحية واضحة، اسم الشركة، اسمك، ثم سؤالك أنت لا سؤاله.",
    phrasen: [
      { de: "Guten Tag, Sie sprechen mit Karim vom Kundenservice. Was kann ich für Sie tun?", ar: "طاب نهارك، أنت تتحدث مع كريم من خدمة العملاء. كيف أساعدك؟" },
      { de: "Vielen Dank für Ihren Anruf. Mein Name ist Mona, ich bin heute für Sie da.", ar: "شكرًا على اتصالك. اسمي منى، وأنا معك اليوم." },
      { de: "Könnten Sie mir bitte Ihren Namen nennen?", ar: "هل يمكنك أن تخبرني باسمك من فضلك؟" },
      { de: "Darf ich zur Sicherheit Ihre Kundennummer erfragen?", ar: "هل لي أن أطلب رقم العميل للتأكد؟", hinweis: "«zur Sicherheit» تعني «للتأكد»، وهي ألطف من «Ich brauche Ihre Nummer»." },
      { de: "Nennen Sie mir bitte die ersten beiden Buchstaben Ihres Nachnamens.", ar: "اذكر لي أول حرفين من اسم عائلتك من فضلك." },
      { de: "Zum Schutz Ihrer Daten muss ich Sie kurz identifizieren.", ar: "حمايةً لبياناتك، عليّ أن أتحقق من هويتك سريعًا." },
      { de: "Einen Moment bitte, ich sehe Ihre Daten nach.", ar: "لحظة من فضلك، أراجع بياناتك." },
      { de: "Ich verbinde Sie mit der zuständigen Kollegin.", ar: "سأوصلك بالزميلة المسؤولة.", hinweis: "«zuständig» تعني «المسؤول عن هذا الملف»." },
    ],
  },
  {
    id: "problem",
    titel: "فهم المشكلة",
    titelDe: "Das Anliegen aufnehmen",
    intro: "لا تقاطع العميل، ثم أعد صياغة المشكلة بكلماتك حتى يتأكد أنك فهمت.",
    phrasen: [
      { de: "Schildern Sie mir bitte kurz, worum es geht.", ar: "اشرح لي باختصار ما الموضوع من فضلك." },
      { de: "Seit wann tritt das Problem auf?", ar: "منذ متى تظهر المشكلة؟" },
      { de: "Habe ich das richtig verstanden: Sie haben die Rechnung schon bezahlt, aber die Lieferung ist nicht angekommen?", ar: "هل فهمت بشكل صحيح: أنت سددت الفاتورة بالفعل لكن الشحنة لم تصل؟", hinweis: "إعادة الصياغة بـ«Habe ich das richtig verstanden» تمنع أغلب سوء الفهم." },
      { de: "Können Sie mir das genauer beschreiben?", ar: "هل يمكنك وصف الأمر بدقة أكثر؟" },
      { de: "Tritt der Fehler jedes Mal auf oder nur manchmal?", ar: "هل يحدث الخطأ في كل مرة أم أحيانًا فقط؟" },
      { de: "Haben Sie schon versucht, das Gerät neu zu starten?", ar: "هل حاولت إعادة تشغيل الجهاز؟" },
      { de: "Das tut mir leid. Ich kümmere mich darum.", ar: "يؤسفني ذلك. سأتولى الأمر بنفسي." },
      { de: "Ich kann Ihren Ärger verstehen.", ar: "أتفهّم غضبك.", hinweis: "تعاطف قصير، ثم انتقل إلى الحل مباشرة." },
    ],
  },
  {
    id: "daten",
    titel: "البيانات والأرقام",
    titelDe: "Daten am Telefon",
    intro: "على الهاتف لا ترى وجهًا ولا ورقة: انطق رقمًا رقمًا، وكرّر ما سمعته.",
    phrasen: [
      { de: "Buchstabieren Sie mir bitte Ihren Nachnamen.", ar: "تهجّئ لي اسم عائلتك من فضلك." },
      { de: "Ich wiederhole: H-A-S-S-A-N, richtig?", ar: "أكرّر: H-A-S-S-A-N، صحيح؟" },
      { de: "Wie lautet Ihre Postleitzahl?", ar: "ما هو الرمز البريدي عندك؟" },
      { de: "Können Sie mir die Nummer langsam und Ziffer für Ziffer sagen?", ar: "هل يمكنك أن تقول لي الرقم ببطء، رقمًا رقمًا؟" },
      { de: "Ich habe null eins sieben sechs notiert.", ar: "سجّلت صفر واحد سبعة ستة." },
      { de: "Buchstabieren Sie bitte den Straßennamen.", ar: "تهجّئ اسم الشارع من فضلك." },
      { de: "Ihre E-Mail-Adresse lautet also …", ar: "إذن بريدك الإلكتروني هو …" },
      { de: "Einen Moment, ich lese Ihnen das Geburtsdatum vor.", ar: "لحظة، سأقرأ لك تاريخ الميلاد." },
    ],
  },
  {
    id: "loesung",
    titel: "الحل والمواعيد",
    titelDe: "Lösung und Termine",
    intro: "العميل يريد أن يعرف ماذا سيحدث ومتى. أعطه خطوة واحدة واضحة وموعدًا.",
    phrasen: [
      { de: "Ich schicke Ihnen die Bestätigung heute per E-Mail zu.", ar: "سأرسل لك التأكيد اليوم بالبريد الإلكتروني." },
      { de: "Wir bearbeiten Ihren Fall innerhalb von zwei Werktagen.", ar: "سنعالج حالتك خلال يومي عمل.", hinweis: "«Werktage» أيام العمل، من غير الجمعة والسبت." },
      { de: "Der Techniker kommt am Dienstag zwischen acht und zwölf Uhr.", ar: "سيأتي الفني الثلاثاء بين الثامنة والثانية عشرة." },
      { de: "Passt Ihnen auch Donnerstagnachmittag?", ar: "هل يناسبك أيضًا بعد ظهر الخميس؟" },
      { de: "Ich kann Ihnen einen Termin am Montag um zehn Uhr anbieten.", ar: "أستطيع أن أعرض عليك موعدًا الاثنين الساعة العاشرة." },
      { de: "Sie erhalten eine SMS, sobald der Auftrag abgeschlossen ist.", ar: "ستصلك رسالة قصيرة بمجرد إتمام الطلب." },
      { de: "Gibt es noch etwas, das ich für Sie tun kann?", ar: "هل هناك شيء آخر أستطيع فعله لك؟" },
      { de: "Ich leite das an die Fachabteilung weiter.", ar: "سأحوّل الأمر إلى القسم المختص." },
    ],
  },
  {
    id: "ende",
    titel: "إنهاء المكالمة",
    titelDe: "Abschluss",
    intro: "الخاتمة القصيرة تترك انطباعًا: لخّص، اشكر، واترك رقمًا أو موعدًا.",
    phrasen: [
      { de: "Wir haben also vereinbart: Der Techniker kommt am Dienstag.", ar: "إذن اتفقنا: سيأتي الفني يوم الثلاثاء." },
      { de: "Vielen Dank für Ihre Geduld.", ar: "شكرًا على صبرك." },
      { de: "Sie erreichen uns montags bis freitags von acht bis achtzehn Uhr.", ar: "يمكنك الوصول إلينا من الاثنين إلى الجمعة من الثامنة صباحًا حتى السادسة مساءً." },
      { de: "Falls etwas dazwischenkommt, rufen Sie uns einfach zurück.", ar: "لو حدث شيء طارئ، اتصل بنا مرة أخرى." },
      { de: "Ich wünsche Ihnen noch einen schönen Tag.", ar: "أتمنى لك يومًا طيبًا." },
      { de: "Auf Wiederhören!", ar: "إلى اللقاء في مكالمة أخرى!", hinweis: "«Auf Wiederhören» هي الوداع على الهاتف، و«Auf Wiedersehen» عند الوداع وجهًا لوجه." },
    ],
  },
];

export const CALL_DIALOGE: CallDialog[] = [
  {
    id: "internet",
    titel: "مكالمة دعم إنترنت",
    situation: "عميل عنده انقطاع في الإنترنت، والوكيل يفتح له بلاغًا.",
    zeilen: [
      { speaker: "Agent", de: "Guten Tag, Sie sprechen mit Karim vom technischen Support. Was kann ich für Sie tun?", ar: "طاب نهارك، أنت مع كريم من الدعم الفني. كيف أساعدك؟" },
      { speaker: "Kunde", de: "Mein Internet ist seit gestern Abend ausgefallen. Ich habe den Router schon neu gestartet.", ar: "الإنترنت عندي مقطوع من مساء أمس. أعدت تشغيل الراوتر بالفعل." },
      { speaker: "Agent", de: "Danke, dass Sie das schon versucht haben. Leuchtet die Lampe am Router grün oder rot?", ar: "شكرًا لأنك جرّبت ذلك. هل يضيء مصباح الراوتر بالأخضر أم بالأحمر؟" },
      { speaker: "Kunde", de: "Sie ist rot.", ar: "إنه أحمر." },
      { speaker: "Agent", de: "Dann liegt es nicht an Ihrem Gerät. Ich lege einen Auftrag an und schicke Ihnen eine SMS, sobald die Leitung geprüft ist.", ar: "إذن المشكلة ليست في جهازك. سأفتح طلبًا وأرسل لك رسالة قصيرة بمجرد فحص الخط." },
      { speaker: "Kunde", de: "Wie lange dauert das?", ar: "كم يستغرق ذلك؟" },
      { speaker: "Agent", de: "In der Regel innerhalb von zwei Werktagen. Vielen Dank für Ihre Geduld.", ar: "عادةً خلال يومي عمل. شكرًا على صبرك." },
    ],
  },
  {
    id: "termin",
    titel: "مكالمة تأكيد موعد",
    situation: "الوكيل يتصل بعميل ليؤكد موعد زيارة الفني.",
    zeilen: [
      { speaker: "Agent", de: "Guten Tag, hier ist Mona vom Kundenservice. Spreche ich mit Herrn Hassan?", ar: "طاب نهارك، منى من خدمة العملاء. هل أتحدث مع الأستاذ حسن؟" },
      { speaker: "Kunde", de: "Ja, am Apparat.", ar: "نعم، أنا." },
      { speaker: "Agent", de: "Es geht um Ihren Termin am Dienstag. Der Techniker kommt zwischen acht und zwölf Uhr. Passt Ihnen das?", ar: "بخصوص موعدك يوم الثلاثاء. سيأتي الفني بين الثامنة والثانية عشرة. هل يناسبك؟" },
      { speaker: "Kunde", de: "Dienstag passt mir nicht. Geht auch Donnerstag?", ar: "الثلاثاء لا يناسبني. هل ينفع الخميس؟" },
      { speaker: "Agent", de: "Einen Moment, ich sehe nach … Ja, Donnerstag um neun Uhr ist frei.", ar: "لحظة، أراجع الجدول … نعم، الخميس الساعة التاسعة متاح." },
      { speaker: "Kunde", de: "Perfekt, dann Donnerstag.", ar: "تمام، إذن الخميس." },
      { speaker: "Agent", de: "Ich schicke Ihnen die Bestätigung heute per E-Mail. Auf Wiederhören!", ar: "سأرسل لك التأكيد اليوم بالبريد. إلى اللقاء في مكالمة أخرى!" },
    ],
  },
];

export const CALL_ANZAHL = CALL_ABSCHNITTE.reduce((summe, abschnitt) => summe + abschnitt.phrasen.length, 0);
