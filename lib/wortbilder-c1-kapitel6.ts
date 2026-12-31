// Chapter 6 of Aspekte neu C1, «Gesund und munter»: health, its risks and the
// words a doctor's visit is described with. Articles and plurals come from
// Wiktionary; a noun whose plural is not in use carries "-".
import type { Wortbild } from "./wortbilder-data";

export const WORTBILDER_C1_KAPITEL6: Wortbild[] = [
  { id: "c1-06-gesundheit", wort: "Gesundheit", artikel: "die", plural: "-", arabisch: "الصحة", niveau: "C1", thema: "gesundheit", icon: "c1-06-gesundheit", beispiel: "Gesundheit ist nicht nur eine Frage der Gene.", beispielAr: "الصحة ليست مسألة جينات فقط." },
  { id: "c1-06-symptom", wort: "Symptom", artikel: "das", plural: "Symptome", arabisch: "عَرَض", niveau: "C1", thema: "gesundheit", icon: "arzt", beispiel: "Müdigkeit ist ein Symptom, keine Krankheit.", beispielAr: "التعب عَرَض وليس مرضًا." },
  { id: "c1-06-behandlung", wort: "Behandlung", artikel: "die", plural: "Behandlungen", arabisch: "علاج", niveau: "C1", thema: "gesundheit", icon: "arzt", beispiel: "Die Behandlung dauert sechs Wochen.", beispielAr: "العلاج يستمر ستة أسابيع." },
  { id: "c1-06-medikament", wort: "Medikament", artikel: "das", plural: "Medikamente", arabisch: "دواء", niveau: "C1", thema: "gesundheit", icon: "c1-06-medikament", beispiel: "Das Medikament nimmt man nach dem Essen.", beispielAr: "يُؤخذ الدواء بعد الطعام." },
  { id: "c1-06-nebenwirkung", wort: "Nebenwirkung", artikel: "die", plural: "Nebenwirkungen", arabisch: "أثر جانبي", niveau: "C1", thema: "gesundheit", icon: "dokument", beispiel: "Müdigkeit steht als Nebenwirkung auf dem Beipackzettel.", beispielAr: "النعاس مذكور كأثر جانبي في النشرة." },
  { id: "c1-06-vorsorge", wort: "Vorsorge", artikel: "die", plural: "-", arabisch: "الوقاية", niveau: "C1", thema: "gesundheit", icon: "haken", beispiel: "Vorsorge ist billiger als jede Behandlung.", beispielAr: "الوقاية أرخص من أي علاج." },
  { id: "c1-06-ernaehrung", wort: "Ernährung", artikel: "die", plural: "Ernährungen", arabisch: "تغذية", niveau: "C1", thema: "essen", icon: "essen", beispiel: "Seine Ernährung hat sich stark verändert.", beispielAr: "تغذيته تغيرت كثيرًا." },
  { id: "c1-06-bewegung", wort: "Bewegung", artikel: "die", plural: "Bewegungen", arabisch: "حركة", niveau: "C1", thema: "gesundheit", icon: "hantel", beispiel: "Bewegung an der frischen Luft hilft am besten.", beispielAr: "الحركة في الهواء الطلق أنفع شيء." },
  { id: "c1-06-schlaf", wort: "Schlaf", artikel: "der", plural: "-", arabisch: "نوم", niveau: "C1", thema: "gesundheit", icon: "mond", beispiel: "Zu wenig Schlaf schwächt den Körper.", beispielAr: "قلة النوم تُضعف الجسم." },
  { id: "c1-06-erschoepfung", wort: "Erschöpfung", artikel: "die", plural: "Erschöpfungen", arabisch: "إنهاك", niveau: "C1", thema: "gesundheit", icon: "arzt", beispiel: "Nach drei Monaten ohne Pause kam die Erschöpfung.", beispielAr: "بعد ثلاثة أشهر بلا راحة جاء الإنهاك." },
  { id: "c1-06-immunsystem", wort: "Immunsystem", artikel: "das", plural: "Immunsysteme", arabisch: "جهاز المناعة", niveau: "C1", thema: "gesundheit", icon: "arzt", beispiel: "Das Immunsystem lernt mit jedem Kontakt.", beispielAr: "جهاز المناعة يتعلم مع كل احتكاك." },
  { id: "c1-06-impfung", wort: "Impfung", artikel: "die", plural: "Impfungen", arabisch: "تطعيم", niveau: "C1", thema: "gesundheit", icon: "c1-06-impfung", beispiel: "Die Impfung wird alle zehn Jahre erneuert.", beispielAr: "يُجدَّد التطعيم كل عشر سنوات." },
  { id: "c1-06-placebo", wort: "Placebo", artikel: "das", plural: "Placebos", arabisch: "دواء وهمي", niveau: "C1", thema: "gesundheit", icon: "arzt", beispiel: "Im Test bekam eine Gruppe nur ein Placebo.", beispielAr: "في التجربة تلقت مجموعة دواءً وهميًا فقط." },
  { id: "c1-06-patient", wort: "Patient", artikel: "der", plural: "Patienten", arabisch: "مريض", niveau: "C1", thema: "gesundheit", icon: "arzt", beispiel: "Der Patient klagt über Rückenschmerzen.", beispielAr: "المريض يشكو من آلام في الظهر." },
  { id: "c1-06-untersuchung", wort: "Untersuchung", artikel: "die", plural: "Untersuchungen", arabisch: "فحص", niveau: "C1", thema: "gesundheit", icon: "c1-06-untersuchung", beispiel: "Die Untersuchung dauerte nur zehn Minuten.", beispielAr: "استغرق الفحص عشر دقائق فقط." },
  { id: "c1-06-erholung", wort: "Erholung", artikel: "die", plural: "-", arabisch: "استشفاء", niveau: "C1", thema: "gesundheit", icon: "mond", beispiel: "Ohne Erholung wird jeder Sport zur Belastung.", beispielAr: "بلا استشفاء تتحول كل رياضة إلى عبء." },
  { id: "c1-06-therapie", wort: "Therapie", artikel: "die", plural: "Therapien", arabisch: "معالجة", niveau: "C1", thema: "gesundheit", icon: "arzt", beispiel: "Die Therapie hilft langfristig mehr als Tabletten.", beispielAr: "المعالجة تنفع على المدى الطويل أكثر من الحبوب." },
  { id: "c1-06-beschwerden", wort: "Beschwerden", artikel: "die", plural: "-", arabisch: "شكاوى جسدية", niveau: "C1", thema: "gesundheit", icon: "arzt", beispiel: "Die Beschwerden verschwinden nach ein paar Tagen.", beispielAr: "الشكاوى الجسدية تزول بعد أيام قليلة." },
];
