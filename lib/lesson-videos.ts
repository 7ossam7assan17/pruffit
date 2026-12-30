// Videos that belong to a lesson, shown inside the lesson page.
//
// The list is keyed by the lesson's own id, not by its book chapter: a lesson
// gets a video about the thing the lesson teaches.
//
// Every entry was checked one by one: the video exists, it sits on the channel
// of the publisher that made it (Deutsch lernen mit der DW, or Goethe-Institut),
// and the publisher allows it to be embedded. Nothing is downloaded, copied or
// re-uploaded. The player loads the publisher's own embed only after the learner
// presses play, and every video carries a link to the source page.
//
// A lesson with no video that truly matches its topic is left without one.

export interface LessonVideo {
  /** What the video shows, in Arabic, in one line. */
  titelAr: string;
  /** The video's own title, exactly as the publisher wrote it. */
  titelDe: string;
  /** Who publishes it. */
  quelle: "DW" | "Goethe-Institut";
  /** The video id on the publisher's channel. */
  youtubeId: string;
}

export const LESSON_VIDEOS: Record<string, LessonVideo[]> = {
  'a1-00': [
    {
      titelAr: 'الأرقام من ١ إلى ١٠٠ وكيف تُنطق',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 9: Zahlen von 1 bis 100',
      quelle: 'DW',
      youtubeId: 'p1dci7nBJRo',
    },
  ],
  'a1-01': [
    {
      titelAr: 'التحية والتعريف بالنفس في أول لقاء',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 1: Hallo!',
      quelle: 'DW',
      youtubeId: 'dC6ZGLzdaTs',
    },
  ],
  'a1-02': [
    {
      titelAr: 'الحديث عن العائلة وأفرادها',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 61: Meine Familie',
      quelle: 'DW',
      youtubeId: '6CQ32OWDyq4',
    },
  ],
  'a1-03': [
    {
      titelAr: 'وصف الشقة والأثاث',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folg 26: Meine Wohnung',
      quelle: 'DW',
      youtubeId: 'YRWehEtSPQY',
    },
  ],
  'a1-04': [
    {
      titelAr: 'الطلب في المطعم: بيتزا من فضلك',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 15: Eine Pizza, bitte!',
      quelle: 'DW',
      youtubeId: 'w-Zea1mverM',
    },
  ],
  'a1-05': [
    {
      titelAr: 'الكميات والأسعار عند الشراء',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 49: Mengen und Preise',
      quelle: 'DW',
      youtubeId: 'ySrfaSqtdfw',
    },
  ],
  'a1-06': [
    {
      titelAr: 'أحلام العمل: ماذا يريد كل واحد أن يصبح',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 40: Traumberufe',
      quelle: 'DW',
      youtubeId: 'qaQd9wFy1l4',
    },
  ],
  'a1-07': [
    {
      titelAr: 'يوم دراسي في مدرسة ألمانية',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 34: Schulalltag',
      quelle: 'DW',
      youtubeId: '6L9T0ws9G4A',
    },
  ],
  'a1-08': [
    {
      titelAr: 'في دائرة حكومية: الأوراق والإجراءات',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 12: Auf dem Amt',
      quelle: 'DW',
      youtubeId: 'IhLqeX8QjSg',
    },
  ],
  'a1-09': [
    {
      titelAr: 'رحلة في يوم واحد: الطقس والتنزه',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 55: Der Ausflug',
      quelle: 'DW',
      youtubeId: 'chmqnserFqM',
    },
  ],
  'a1-10': [
    {
      titelAr: 'عند الطبيب: وصف ما تشعر به',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 70: Beim Arzt',
      quelle: 'DW',
      youtubeId: 'cTJ1KFzmhbc',
    },
  ],
  'a1-11': [
    {
      titelAr: 'أوقات اليوم: صباح وظهر ومساء',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 30: Tageszeiten',
      quelle: 'DW',
      youtubeId: 'jUElkIpQlNw',
    },
  ],
  'a1-12': [
    {
      titelAr: 'ما الذي نستمتع به في وقت الفراغ',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 25: Das macht mir Spaß!',
      quelle: 'DW',
      youtubeId: '8tgE0aw2Z1s',
    },
  ],
  'a1-13': [
    {
      titelAr: 'في المتجر: المقاس والإعجاب بالملابس',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 59: Das passt gut!',
      quelle: 'DW',
      youtubeId: 'pCRS-oxE61k',
    },
  ],
  'a1-14': [
    {
      titelAr: 'فصول السنة والطقس',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 54: Jahreszeiten',
      quelle: 'DW',
      youtubeId: 'b4ki5lMyd4Q',
    },
  ],
  'a1-15': [
    {
      titelAr: 'السؤال عن الأماكن والاتجاهات في المدينة',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 18: Wo liegt das?',
      quelle: 'DW',
      youtubeId: '3K991pj4Uic',
    },
  ],
  'a1-16': [
    {
      titelAr: 'أرقام مهمة: الهاتف والطوارئ',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 10: Wichtige Nummern',
      quelle: 'DW',
      youtubeId: '5wyalwdmpzk',
    },
  ],
  'a1-17': [
    {
      titelAr: 'الحساب البنكي والتعامل مع النقود',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 6: Mein Bankkonto',
      quelle: 'DW',
      youtubeId: 'geYuMJBnDSs',
    },
  ],
  'a1-19': [
    {
      titelAr: 'التهنئة في المناسبة',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 61: Herzlichen Glückwunsch!',
      quelle: 'DW',
      youtubeId: 'f2H3Nn06sZw',
    },
  ],
  'a2-01': [
    {
      titelAr: 'اختيار المهنة والطريق إليها',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 49: Berufswahl',
      quelle: 'DW',
      youtubeId: 'ykG8dVplZ_g',
    },
  ],
  'a2-02': [
    {
      titelAr: 'الانتقال إلى شقة جديدة',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 43: Der Umzug',
      quelle: 'DW',
      youtubeId: 'vjAr8ESS224',
    },
  ],
  'a2-03': [
    {
      titelAr: 'الحوادث في البيت والإسعافات',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 44: Unfälle im Haushalt',
      quelle: 'DW',
      youtubeId: 'UIRE7AzCqW4',
    },
  ],
  'a2-04': [
    {
      titelAr: 'الحديث عن التعلم وطرقه',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 35: Lernen',
      quelle: 'DW',
      youtubeId: 'mcRkGyix6W0',
    },
  ],
  'a2-05': [
    {
      titelAr: 'الرسائل الرسمية والصيغ المؤدبة',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 31: Mit freundlichen Grüßen',
      quelle: 'DW',
      youtubeId: 'CRga4lKBmKI',
    },
  ],
  'a2-06': [
    {
      titelAr: 'الشكوى وإرجاع منتج معيب',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 32: Reklamation',
      quelle: 'DW',
      youtubeId: 'aGW9URYStCA',
    },
  ],
  'a2-07': [
    {
      titelAr: 'السفر بالقطار وتنظيم الرحلة',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 19: Bahnreisen',
      quelle: 'DW',
      youtubeId: 'iU7swr8-hk0',
    },
  ],
  'a2-08': [
    {
      titelAr: 'التنقل بالباص والقطار داخل المدينة',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 43: Mit Bus und Bahn',
      quelle: 'DW',
      youtubeId: '4us1ZoH9K04',
    },
  ],
  'a2-09': [
    {
      titelAr: 'البنك الآلي وسحب النقود',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 8: Am Bankautomaten',
      quelle: 'DW',
      youtubeId: 'n_l-rfcG5Uo',
    },
  ],
  'a2-10': [
    {
      titelAr: 'الإنترنت والحياة اليومية عليه',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 30: Das Internet',
      quelle: 'DW',
      youtubeId: 'xuVnMMMztx0',
    },
  ],
  'a2-11': [
    {
      titelAr: 'في المطعم: طلب الطعام والدفع',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 34: Die Karte, bitte!',
      quelle: 'DW',
      youtubeId: 'G9QmyF9kswg',
    },
  ],
  'a2-12': [
    {
      titelAr: 'حكايات العائلة والحديث عنها',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 9: Familiengeschichten',
      quelle: 'DW',
      youtubeId: 'uOcZq9rS13Y',
    },
  ],
  'a2-13': [
    {
      titelAr: 'وضع الخطط والحديث عن المستقبل القريب',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 3: Pläne machen',
      quelle: 'DW',
      youtubeId: 'A1k6ZjKFycM',
    },
  ],
  'a2-14': [
    {
      titelAr: 'الطقس والمناخ',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 41: Wetter und Klima',
      quelle: 'DW',
      youtubeId: '4C5ZSPgm8_Y',
    },
  ],
  'a2-15': [
    {
      titelAr: 'اليوم العادي ووقت الفراغ',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 21: Alltag und Freizeit',
      quelle: 'DW',
      youtubeId: 'oEWakpD2JaQ',
    },
  ],
  'a2-16': [
    {
      titelAr: 'جولة في المدينة والتعرف على معالمها',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 54: Eine Stadtbesichtigung',
      quelle: 'DW',
      youtubeId: 'T3CrZNcK51w',
    },
  ],
  'a2-17': [
    {
      titelAr: 'الجسم واللياقة: هل أنت في حال جيدة؟',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 66: Bist du fit?',
      quelle: 'DW',
      youtubeId: 'B7MMM3SrSlg',
    },
  ],
  'a2-18': [
    {
      titelAr: 'الحديث عما يقلقنا وما يهمنا',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 27: Das macht mir Sorgen!',
      quelle: 'DW',
      youtubeId: 'IIKgD8vCV6M',
    },
  ],
  'b1-01': [
    {
      titelAr: 'يوم في العمل داخل شركة',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 3: Bei der Arbeit',
      quelle: 'DW',
      youtubeId: '2itTid0YMtw',
    },
    {
      titelAr: 'مقابلة العمل في مكتب ألماني: كيف تسير',
      titelDe: 'Typisch!? Episode 1: Das Vorstellungsgespräch',
      quelle: 'Goethe-Institut',
      youtubeId: 'X-J1t8q0wxM',
    },
  ],
  'b1-02': [
    {
      titelAr: 'الانتخابات والسياسة: كيف يشارك الناس',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 64: Wir haben die Wahl',
      quelle: 'DW',
      youtubeId: 'zIZ2QKPgQv0',
    },
  ],
  'b1-03': [
    {
      titelAr: 'فصل النفايات وإعادة التدوير',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 48: Wertstoffe',
      quelle: 'DW',
      youtubeId: 'jvESl1J1a3s',
    },
    {
      titelAr: 'ورقي أم رقمي: الإعلام اليوم',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 51: Analog oder digital?',
      quelle: 'DW',
      youtubeId: 'hjAsFLhtHsg',
    },
  ],
  'b1-04': [
    {
      titelAr: 'الجمعيات والتطوع: كيف ينضم الناس',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 26: Im Verein',
      quelle: 'DW',
      youtubeId: 'Nvm2oVmhAQQ',
    },
  ],
  'b1-05': [
    {
      titelAr: 'الضغط والمشاكل اليومية وكيف نتحدث عنها',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 16: Alle haben Probleme',
      quelle: 'DW',
      youtubeId: 'SaS8pVzOw4o',
    },
  ],
  'b1-06': [
    {
      titelAr: 'الدراسة والجامعة ثم العمل',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 40: Studium und Beruf',
      quelle: 'DW',
      youtubeId: 'WnEdvr4j-S4',
    },
  ],
  'b1-07': [
    {
      titelAr: 'البحث عن شقة',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 42: Auf Wohnungssuche',
      quelle: 'DW',
      youtubeId: '5Qu4i1syMyg',
    },
  ],
  'b1-08': [
    {
      titelAr: 'الوصول إلى الفندق وتسجيل الدخول',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 18: Im Hotel',
      quelle: 'DW',
      youtubeId: '0ijgOLUE3NQ',
    },
  ],
  'b1-09': [
    {
      titelAr: 'في المتجر: ماذا تريد أن تشتري',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 50: Was darf es sein?',
      quelle: 'DW',
      youtubeId: 'dOdHXwy0cME',
    },
  ],
  'b1-10': [
    {
      titelAr: 'اختراعات غيّرت الحياة اليومية: من اخترعها',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 76: Wer hat\'s erfunden?',
      quelle: 'DW',
      youtubeId: 'wml6VnrgPcc',
    },
  ],
  'b1-11': [
    {
      titelAr: 'الثقافة والفن في ألمانيا',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 68: Kultur',
      quelle: 'DW',
      youtubeId: 'H1XVv8kdgm4',
    },
    {
      titelAr: 'المسرح والحفلات',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 56: Theater und Konzerte',
      quelle: 'DW',
      youtubeId: 'eyA-znUsG6s',
    },
  ],
  'b1-12': [
    {
      titelAr: 'الأعياد والمناسبات في السنة الألمانية',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 57: Feste und Feiertage',
      quelle: 'DW',
      youtubeId: '3E5-72iBE-g',
    },
  ],
  'b1-13': [
    {
      titelAr: 'العلاقات بين الناس: الشراكة والحياة المشتركة',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 26: Partnerschaft',
      quelle: 'DW',
      youtubeId: 'mhZN7rjapNg',
    },
  ],
  'b1-14': [
    {
      titelAr: 'أسباب الهجرة والإقامة في ألمانيا',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 70: Migrationsgründe',
      quelle: 'DW',
      youtubeId: 'YKnX6XtOxqg',
    },
  ],
  'b1-15': [
    {
      titelAr: 'ضيق الوقت: المواعيد والالتزامات',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 5: Zu wenig Zeit?',
      quelle: 'DW',
      youtubeId: 'EZo4Eja_36Y',
    },
  ],
  'b1-16': [
    {
      titelAr: 'الطبخ الألماني: كعكة الغابة السوداء',
      titelDe: 'Deutsch lernen mit Videos | Die Schwarzwälder Kirschtorte: Tradition und Genuss | mit Untertiteln',
      quelle: 'DW',
      youtubeId: 'JggUsZ0neZo',
    },
  ],
  'b1-17': [
    {
      titelAr: 'كرة القدم والتشجيع',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 72: Ich bin Fußballfan',
      quelle: 'DW',
      youtubeId: '_AQEm1Q_HYU',
    },
  ],
  'b1-18': [
    {
      titelAr: 'مشاكل النقود والفواتير',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 14: Geldprobleme',
      quelle: 'DW',
      youtubeId: 'FL0n-FMuxhA',
    },
  ],
  'b1-19': [
    {
      titelAr: 'حديقة صغيرة خلف البيت: حلم كثير من الألمان',
      titelDe: 'Deutsch lernen mit Videos | Der Traum vom eigenen Schrebergarten | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'Qdmmr2tyx1Q',
    },
  ],
  'b1-20': [
    {
      titelAr: 'الولايات والحكومة في ألمانيا',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 61: Bund und Länder',
      quelle: 'DW',
      youtubeId: 'F4Uqilxa58A',
    },
  ],
  'b2-01': [
    {
      titelAr: 'وطن جديد: كيف يبدأ الناس من جديد',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 73: Neue Heimat',
      quelle: 'DW',
      youtubeId: 'B0B2Lpte73E',
    },
  ],
  'b2-02': [
    {
      titelAr: 'الحياة على جزيرة صغيرة بين المد والجزر',
      titelDe: 'Deutsch lernen mit Videos | Zwischen Ebbe und Flut: das Leben auf einer Hallig | mit Untertiteln',
      quelle: 'DW',
      youtubeId: 'Tq2l6TJ4sEg',
    },
  ],
  'b2-03': [
    {
      titelAr: 'اللغة الألمانية: لماذا تبدو قاسية في أذن كثير من الناس',
      titelDe: 'Deutsch lernen mit Videos | Warum die deutsche Sprache für viele hart klingt | mit Untertiteln',
      quelle: 'DW',
      youtubeId: 'V3Pg3EknMgY',
    },
  ],
  'b2-04': [
    {
      titelAr: 'الشاي في شرق فريزيا: مكان ولهجة وعادة',
      titelDe: 'Deutsch lernen mit Videos | Tee: das Nationalgetränk Ostfrieslands | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'NshG71-P3eQ',
    },
  ],
  'b2-05': [
    {
      titelAr: 'العمل بعد الستين: هل يتوقف العمر عن العمل؟',
      titelDe: 'Deutsch lernen mit Videos | Arbeiten im Alter? Ein Wiener Café zeigt wie | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'qD-OCKiwXjA',
    },
  ],
  'b2-06': [
    {
      titelAr: 'الأسر الجديدة وأشكالها في ألمانيا',
      titelDe: 'Deutsch lernen (B2/C1) | Die neuen Familien',
      quelle: 'DW',
      youtubeId: 'Obo0tSsZMyo',
    },
  ],
  'b2-07': [
    {
      titelAr: 'مقهى لمرضى الخرف: حياة اجتماعية',
      titelDe: 'Deutsch lernen mit Videos | Zurück ins Leben: eine Kneipe für Demenzkranke | deutsche Untertitel',
      quelle: 'DW',
      youtubeId: 'smkSz3uxiec',
    },
  ],
  'b2-08': [
    {
      titelAr: 'البحث العلمي: بدائل للتجارب على الحيوانات',
      titelDe: 'Deutsch lernen mit Videos | Algentest statt Tierversuch | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'B5WqqzBMzVM',
    },
  ],
  'b2-09': [
    {
      titelAr: 'ويكيبيديا: موسوعة يكتبها الجميع',
      titelDe: 'Deutsch lernen (B2/C1) | Wikipedia – das Online-Lexikon für alle',
      quelle: 'DW',
      youtubeId: 'ekOnEIoj6NA',
    },
  ],
  'b2-10': [
    {
      titelAr: 'الحركة والصحة: الرقص كتمرين',
      titelDe: 'Deutsch lernen mit Videos | Fit mit afrikanischen Tänzen | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'zPFUg_X2VQM',
    },
  ],
  'b2-11': [
    {
      titelAr: 'التزحلق على الجليد في الغابة السوداء',
      titelDe: 'Deutsch lernen (B2/C1) | Der Schwarzwald – ein Paradies für Skilangläufer',
      quelle: 'DW',
      youtubeId: 'crh7rQoq-oY',
    },
  ],
  'b2-12': [
    {
      titelAr: 'الثقافة بين التقدير والانتقاد: حالة ويني تو',
      titelDe: 'Deutsch lernen mit Videos | Winnetou: zwischen Kult und Kritik | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'GneHMTwzyo8',
    },
  ],
  'b2-13': [
    {
      titelAr: 'أكتوبرفيست: مهرجان شعبي كبير',
      titelDe: 'Deutsch lernen mit Videos | Riesenspaß auf dem Oktoberfest | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'iZZaC6VVhCQ',
    },
  ],
  'b2-14': [
    {
      titelAr: 'اتفاقية شنغن: حدود مفتوحة في أوروبا',
      titelDe: 'Deutsch lernen (B2/C1) | Schengen – Symbol für ein offenes Europa',
      quelle: 'DW',
      youtubeId: 'hw2x11EM2Vk',
    },
  ],
  'b2-15': [
    {
      titelAr: 'سقوط السور: صفحة من تاريخ ألمانيا',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 11: Die Mauer',
      quelle: 'DW',
      youtubeId: '3P7t_K9vH4g',
    },
  ],
  'b2-16': [
    {
      titelAr: 'المال كموضوع خلاف بين الشريكين',
      titelDe: 'Deutsch lernen mit Videos | Geld – Ein Konfliktthema in Beziehungen? | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'HX7xeKPDsrA',
    },
  ],
  'b2-17': [
    {
      titelAr: 'الجمال نسبي: كيف نرى أنفسنا',
      titelDe: 'Deutsch lernen mit Videos: Schönheit ist relativ',
      quelle: 'DW',
      youtubeId: 'G7oFsFQQpFY',
    },
  ],
  'b2-18': [
    {
      titelAr: 'نساء في مجال الفضاء: نظرة إلى المستقبل',
      titelDe: 'Deutsch lernen (B2/C1) | Mehr Frauen in die Raumfahrt',
      quelle: 'DW',
      youtubeId: 'zSFPFWiraMo',
    },
  ],
  'b2-19': [
    {
      titelAr: 'طاقة نظيفة من شمال ألمانيا',
      titelDe: 'Deutsch lernen (B2/C1) | Saubere Energie aus Norddeutschland',
      quelle: 'DW',
      youtubeId: 'nyFM658JR9c',
    },
  ],
  'b2-20': [
    {
      titelAr: 'تخزين الطاقة لمستقبل الكهرباء',
      titelDe: 'Deutsch lernen mit Videos | Batteriespeicher für die Energiewende | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'mhpiNf2ZWZ4',
    },
  ],
};

export function videosFor(lessonId: string): LessonVideo[] {
  return LESSON_VIDEOS[lessonId] ?? [];
}

/** The address the publisher's player is framed from. */
export function embedUrl(video: LessonVideo): string {
  return `https://www.youtube.com/embed/${video.youtubeId}?rel=0`;
}

/** The page a learner can open at the publisher. */
export function seiteUrl(video: LessonVideo): string {
  return `https://www.youtube.com/watch?v=${video.youtubeId}`;
}
