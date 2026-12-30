// Videos that belong to a chapter, shown on the chapter's lesson page.
//
// The key is the chapter id from lib/chapters.ts. A chapter page gathers the
// platform's lessons for that chapter, so its video is chosen for the chapter's
// own topic rather than for one lesson inside it.
//
// Every entry below was checked one by one: the video exists, it sits on the
// channel of the publisher that made it (Deutsch lernen mit der DW, or
// Goethe-Institut), and the publisher allows it to be embedded. Nothing is
// downloaded, copied or re-uploaded. The player loads the publisher's own embed
// only after the learner presses play, and every video carries a link to the
// source page so it can be watched there.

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
      titelAr: 'السؤال عن البلد الذي جاء منه كل واحد واللغات التي يتحدثها',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 7: Woher kommst du?',
      quelle: 'DW',
      youtubeId: 'Q7ECRAQrzFc',
    },
  ],
  'a1-03': [
    {
      titelAr: 'السؤال عن الأماكن والاتجاهات داخل المدينة',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 18: Wo liegt das?',
      quelle: 'DW',
      youtubeId: '3K991pj4Uic',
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
      titelAr: 'الحديث عن العائلة وأفرادها',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 61: Meine Familie',
      quelle: 'DW',
      youtubeId: '6CQ32OWDyq4',
    },
  ],
  'a1-06': [
    {
      titelAr: 'طلب موعد وتحديد وقت للقاء',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 34: Hast du morgen Zeit?',
      quelle: 'DW',
      youtubeId: 'Vvt6H_EvGX0',
    },
  ],
  'a1-07': [
    {
      titelAr: 'يوم عمل داخل مكتب: ما الذي يحدث فيه',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 44: Im Büro',
      quelle: 'DW',
      youtubeId: 'dsPDJb2956A',
    },
    {
      titelAr: 'اليوم الأول في العمل: كيف يستقبل الزملاء الوافد الجديد',
      titelDe: 'Typisch!? Episode 2: Am ersten Tag',
      quelle: 'Goethe-Institut',
      youtubeId: 'Ql8blAWGeno',
    },
  ],
  'a1-08': [
    {
      titelAr: 'عند الطبيب: وصف ما تشعر به',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 70: Beim Arzt',
      quelle: 'DW',
      youtubeId: 'cTJ1KFzmhbc',
    },
  ],
  'a1-09': [
    {
      titelAr: 'وصف الشقة والأثاث',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folg 26: Meine Wohnung',
      quelle: 'DW',
      youtubeId: 'YRWehEtSPQY',
    },
  ],
  'a1-10': [
    {
      titelAr: 'أحلام العمل: ماذا يريد كل واحد أن يصبح',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 40: Traumberufe',
      quelle: 'DW',
      youtubeId: 'qaQd9wFy1l4',
    },
  ],
  'a1-11': [
    {
      titelAr: 'في المتجر: المقاس والقياس والإعجاب بالملابس',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 59: Das passt gut!',
      quelle: 'DW',
      youtubeId: 'pCRS-oxE61k',
    },
  ],
  'a1-12': [
    {
      titelAr: 'رحلة في يوم واحد: الطقس والتنزه',
      titelDe: 'Deutsch lernen (A1) | Nicos Weg | Folge 55: Der Ausflug',
      quelle: 'DW',
      youtubeId: 'chmqnserFqM',
    },
  ],
  'a2-01': [
    {
      titelAr: 'وضع الخطط والحديث عن المستقبل القريب',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 3: Pläne machen',
      quelle: 'DW',
      youtubeId: 'A1k6ZjKFycM',
    },
  ],
  'a2-02': [
    {
      titelAr: 'اختيار المهنة بعد انتهاء المدرسة',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 49: Berufswahl',
      quelle: 'DW',
      youtubeId: 'ykG8dVplZ_g',
    },
  ],
  'a2-03': [
    {
      titelAr: 'الإنترنت والحياة اليومية عليه',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 30: Das Internet',
      quelle: 'DW',
      youtubeId: 'xuVnMMMztx0',
    },
  ],
  'a2-04': [
    {
      titelAr: 'الحديث عما يقلقنا وما يهمنا',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 27: Das macht mir Sorgen!',
      quelle: 'DW',
      youtubeId: 'IIKgD8vCV6M',
    },
  ],
  'a2-05': [
    {
      titelAr: 'جولة في المدينة والتعرف على معالمها',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 54: Eine Stadtbesichtigung',
      quelle: 'DW',
      youtubeId: 'T3CrZNcK51w',
    },
  ],
  'a2-06': [
    {
      titelAr: 'وظيفة شاغرة: هل ما زال المكان متاحًا؟',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 51: Ist die Stelle noch frei?',
      quelle: 'DW',
      youtubeId: '906tHgfvtm0',
    },
    {
      titelAr: 'مقابلة العمل في مكتب ألماني: كيف تسير خطوة بخطوة',
      titelDe: 'Typisch!? Episode 1: Das Vorstellungsgespräch',
      quelle: 'Goethe-Institut',
      youtubeId: 'X-J1t8q0wxM',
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
      titelAr: 'يوم دراسي في مدرسة ألمانية',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 34: Schulalltag',
      quelle: 'DW',
      youtubeId: '6L9T0ws9G4A',
    },
  ],
  'a2-09': [
    {
      titelAr: 'الحديث عن كرة القدم والتشجيع',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 72: Ich bin Fußballfan',
      quelle: 'DW',
      youtubeId: '_AQEm1Q_HYU',
    },
  ],
  'a2-10': [
    {
      titelAr: 'السكن المشترك: كيف يعيش الطلاب معًا',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 13: Wohngemeinschaft',
      quelle: 'DW',
      youtubeId: 'JmjnyhFLXKg',
    },
  ],
  'a2-11': [
    {
      titelAr: 'الأعياد والمناسبات في السنة الألمانية',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 57: Feste und Feiertage',
      quelle: 'DW',
      youtubeId: '3E5-72iBE-g',
    },
  ],
  'a2-12': [
    {
      titelAr: 'الحديث عن فيلم بعد مشاهدته',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 66: Der Film war toll!',
      quelle: 'DW',
      youtubeId: 'ybXqenCs6IA',
    },
  ],
  'b1-01': [
    {
      titelAr: 'الوصول إلى الفندق وتسجيل الدخول',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 18: Im Hotel',
      quelle: 'DW',
      youtubeId: '0ijgOLUE3NQ',
    },
  ],
  'b1-02': [
    {
      titelAr: 'اختراعات غيّرت الحياة اليومية: من اخترعها',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 76: Wer hat\'s erfunden?',
      quelle: 'DW',
      youtubeId: 'wml6VnrgPcc',
    },
  ],
  'b1-03': [
    {
      titelAr: 'الانتقال إلى شقة جديدة',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 43: Der Umzug',
      quelle: 'DW',
      youtubeId: 'vjAr8ESS224',
    },
  ],
  'b1-04': [
    {
      titelAr: 'يوم في العمل داخل شركة',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 3: Bei der Arbeit',
      quelle: 'DW',
      youtubeId: '2itTid0YMtw',
    },
    {
      titelAr: 'الالتزام بالوقت في العمل الألماني',
      titelDe: 'Typisch!? Episode 3: Pünktlich!',
      quelle: 'Goethe-Institut',
      youtubeId: 'E6rhLqzUM1k',
    },
  ],
  'b1-05': [
    {
      titelAr: 'فصل النفايات وإعادة التدوير في ألمانيا',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 48: Wertstoffe',
      quelle: 'DW',
      youtubeId: 'jvESl1J1a3s',
    },
  ],
  'b1-06': [
    {
      titelAr: 'خطط المستقبل: ماذا نريد بعد سنوات',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 4: Zukunftspläne',
      quelle: 'DW',
      youtubeId: 'du_3kNU5Fkc',
    },
  ],
  'b1-07': [
    {
      titelAr: 'العلاقات بين الناس: الشراكة والحياة المشتركة',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 26: Partnerschaft',
      quelle: 'DW',
      youtubeId: 'mhZN7rjapNg',
    },
  ],
  'b1-08': [
    {
      titelAr: 'رقم الطوارئ ١١٢: ماذا يحدث عند الاتصال به',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 31: 112',
      quelle: 'DW',
      youtubeId: 'ckeiIwN7hsc',
    },
  ],
  'b1-09': [
    {
      titelAr: 'الثقافة والفن في ألمانيا',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 68: Kultur',
      quelle: 'DW',
      youtubeId: 'H1XVv8kdgm4',
    },
  ],
  'b1-10': [
    {
      titelAr: 'قواعد السلوك بين الناس',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 55: Benimmregeln',
      quelle: 'DW',
      youtubeId: 'k1wv5qVy2NY',
    },
    {
      titelAr: 'وقت الغداء في العمل: عادات الزملاء الألمان',
      titelDe: 'Typisch!? Episode 4: Mahlzeit!',
      quelle: 'Goethe-Institut',
      youtubeId: 'zf5zYqeQC9Y',
    },
  ],
  'b1-11': [
    {
      titelAr: 'منطقة الرور: كيف تغيّرت من صناعة إلى ثقافة',
      titelDe: 'Deutsch lernen (B1) | Nicos Weg | Folge 65: Das Ruhrgebiet',
      quelle: 'DW',
      youtubeId: '0ITiIdOYDU4',
    },
  ],
  'b1-12': [
    {
      titelAr: 'الحساب البنكي والتعامل مع النقود',
      titelDe: 'Deutsch lernen (A2) | Nicos Weg | Folge 6: Mein Bankkonto',
      quelle: 'DW',
      youtubeId: 'geYuMJBnDSs',
    },
  ],
  'b2-01': [
    {
      titelAr: 'الوطن: ما معنى أن يكون لك مكان تنتمي إليه',
      titelDe: 'Deutsch lernen mit Videos | Der Traum vom eigenen Schrebergarten | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'Qdmmr2tyx1Q',
    },
  ],
  'b2-02': [
    {
      titelAr: 'اللغة الألمانية: لماذا تبدو قاسية في أذن كثير من الناس',
      titelDe: 'Deutsch lernen mit Videos | Warum die deutsche Sprache für viele hart klingt | mit Untertiteln',
      quelle: 'DW',
      youtubeId: 'V3Pg3EknMgY',
    },
  ],
  'b2-03': [
    {
      titelAr: 'العمل بعد الستين: هل يتوقف العمر عن العمل؟',
      titelDe: 'Deutsch lernen mit Videos | Arbeiten im Alter? Ein Wiener Café zeigt wie | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'qD-OCKiwXjA',
    },
  ],
  'b2-04': [
    {
      titelAr: 'الأسر الجديدة وأشكالها في ألمانيا',
      titelDe: 'Deutsch lernen (B2/C1) | Die neuen Familien',
      quelle: 'DW',
      youtubeId: 'Obo0tSsZMyo',
    },
  ],
  'b2-05': [
    {
      titelAr: 'البحث العلمي: بدائل للتجارب على الحيوانات',
      titelDe: 'Deutsch lernen mit Videos | Algentest statt Tierversuch | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'B5WqqzBMzVM',
    },
  ],
  'b2-06': [
    {
      titelAr: 'الحركة والصحة: الرقص كتمرين',
      titelDe: 'Deutsch lernen mit Videos | Fit mit afrikanischen Tänzen | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'zPFUg_X2VQM',
    },
  ],
  'b2-07': [
    {
      titelAr: 'الثقافة بين التقدير والانتقاد: حالة ويني تو',
      titelDe: 'Deutsch lernen mit Videos | Winnetou: zwischen Kult und Kritik | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'GneHMTwzyo8',
    },
  ],
  'b2-08': [
    {
      titelAr: 'اتفاقية شنغن: حدود مفتوحة في أوروبا',
      titelDe: 'Deutsch lernen (B2/C1) | Schengen – Symbol für ein offenes Europa',
      quelle: 'DW',
      youtubeId: 'hw2x11EM2Vk',
    },
  ],
  'b2-09': [
    {
      titelAr: 'المال كموضوع خلاف بين الشريكين',
      titelDe: 'Deutsch lernen mit Videos | Geld – Ein Konfliktthema in Beziehungen? | mit deutschen Untertiteln',
      quelle: 'DW',
      youtubeId: 'HX7xeKPDsrA',
    },
  ],
  'b2-10': [
    {
      titelAr: 'نساء في مجال الفضاء: نظرة إلى المستقبل',
      titelDe: 'Deutsch lernen (B2/C1) | Mehr Frauen in die Raumfahrt',
      quelle: 'DW',
      youtubeId: 'zSFPFWiraMo',
    },
  ],
};

// Off for now: the lesson video step waits for the videos the platform will make
// itself. The list above stays as it is, so switching this back on is the only
// change needed when those videos are ready. While it is off no video is shown
// and no step is left empty.
export const VIDEOS_SICHTBAR = false;

export function videosFor(chapterId: string): LessonVideo[] {
  if (!VIDEOS_SICHTBAR) return [];
  return LESSON_VIDEOS[chapterId] ?? [];
}

/** The address the publisher's player is framed from. */
export function embedUrl(video: LessonVideo): string {
  return `https://www.youtube.com/embed/${video.youtubeId}?rel=0`;
}

/** The page a learner can open at the publisher. */
export function seiteUrl(video: LessonVideo): string {
  return `https://www.youtube.com/watch?v=${video.youtubeId}`;
}
