import { makeWortbilder, type WordRow } from "./wortbilder-builder";

const words: WordRow[] = [
  ["t-shirt", "T-Shirt", "das", "T-Shirts", "تيشيرت", "A1", "Ich trage heute ein blaues T-Shirt.", "أنا لابس تيشيرت أزرق النهارده."],
  ["hemd", "Hemd", "das", "Hemden", "قميص", "A1", "Das weiße Hemd hängt im Schrank.", "القميص الأبيض متعلّق في الدولاب."],
  ["hose", "Hose", "die", "Hosen", "بنطلون", "A1", "Die Hose ist mir zu lang.", "البنطلون طويل عليّا."],
  ["rock", "Rock", "der", "Röcke", "جيبة", "A1", "Der Rock ist rot.", "الجيبة حمرا."],
  ["kleid", "Kleid", "das", "Kleider", "فستان", "A1", "Sie trägt ein Kleid mit Blumen.", "هي لابسة فستان عليه ورد."],
  ["schuh", "Schuh", "der", "Schuhe", "جزمة", "A1", "Mein linker Schuh ist nass.", "فردة الجزمة الشمال مبلولة."],
  ["socke", "Socke", "die", "Socken", "شراب", "A1", "Wo ist meine zweite Socke?", "فين فردة الشراب التانية؟"],
  ["hut", "Hut", "der", "Hüte", "قبعة", "A1", "Im Sommer trage ich einen Hut.", "في الصيف بلبس قبعة."],
  ["schal", "Schal", "der", "Schals", "كوفية", "A2", "Bei Wind binde ich mir einen Schal um.", "لما الدنيا تكون هوا، بلف كوفية حوالين رقبتي."],
  ["handschuh", "Handschuh", "der", "Handschuhe", "جوانتي", "A2", "Im Winter brauche ich warme Handschuhe.", "في الشتا بحتاج جوانتي يدفّي إيديا."],
  ["guertel", "Gürtel", "der", "Gürtel", "حزام", "A2", "Der Gürtel ist aus Leder.", "الحزام معمول من جلد."],
  ["stiefel", "Stiefel", "der", "Stiefel", "بوت", "A2", "Mit diesen Stiefeln bleiben meine Füße trocken.", "البوت ده بيخلّي رجليا تفضل ناشفة."],
  ["mantel", "Mantel", "der", "Mäntel", "بالطو", "A2", "Ich ziehe meinen Mantel an, bevor ich rausgehe.", "بلبس البالطو قبل ما أخرج."],
  ["badeanzug", "Badeanzug", "der", "Badeanzüge", "مايوه قطعة واحدة", "A2", "Pack deinen Badeanzug für das Schwimmbad ein.", "حطّي المايوه في الشنطة عشان حمّام السباحة."],
  ["kapuze", "Kapuze", "die", "Kapuzen", "غطا راس في الهدوم", "A2", "Bei Regen setze ich die Kapuze auf.", "لما الدنيا تمطر، برفع غطا الراس."],
  ["reissverschluss", "Reißverschluss", "der", "Reißverschlüsse", "سوستة", "B1", "Der Reißverschluss meiner Jacke klemmt.", "سوستة الجاكيت بتعلّق."],
  ["knopfloch", "Knopfloch", "das", "Knopflöcher", "عروة زرار", "B1", "Der Knopf passt nicht durch das Knopfloch.", "الزرار مش بيعدّي من العروة."],
  ["stoff", "Stoff", "der", "Stoffe", "قماش", "B1", "Dieser Stoff ist weich und leicht.", "القماش ده ناعم وخفيف."],
  ["futter", "Futter", "das", "Futter", "بطانة", "B1", "Das Futter des Mantels ist gerissen.", "بطانة البالطو اتقطعت."],
  ["aermel", "Ärmel", "der", "Ärmel", "كُمّ", "B1", "Kannst du die Ärmel etwas kürzen?", "ممكن تقصّر الأكمام شوية؟"],
  ["pflegeetikett", "Pflegeetikett", "das", "Pflegeetiketten", "تيكت تعليمات الغسيل", "B1", "Auf dem Pflegeetikett steht, wie man das Kleid wäscht.", "تيكت الغسيل مكتوب عليه نغسل الفستان إزاي."],
  ["warnweste", "Warnweste", "die", "Warnwesten", "فيست فسفوري عاكس", "B2", "Bei der Panne zog sie zuerst die Warnweste an.", "لما العربية عطلت، لبست الفيست العاكس الأول."],
  ["schnittmuster", "Schnittmuster", "das", "Schnittmuster", "باترون تفصيل", "B2", "Ich übertrage das Schnittmuster auf den Stoff.", "بنقل الباترون على القماش."],
  ["nahtzugabe", "Nahtzugabe", "die", "Nahtzugaben", "الزيادة اللي بتتساب للخياطة", "B2", "Lass rund um das Schnittmuster einen Zentimeter Nahtzugabe.", "سيب سنتيمتر زيادة حوالين الباترون عشان الخياطة."],
  ["schutzkleidung", "Schutzkleidung", "die", "-", "لبس حماية", "B2", "Im Labor ist Schutzkleidung vorgeschrieben.", "في المعمل لازم تلبس لبس حماية."],
];

export const WORTBILDER_KLEIDUNG = makeWortbilder("kleidung", words);
