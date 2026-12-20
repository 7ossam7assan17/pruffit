// Extra example sentences per rule, so the explanation under a lesson is not
// the same two sentences on every visit. One per rule here, added to the two
// the lesson already carries; the page draws two out of the three each time.

export interface KursBeispiel {
  de: string;
  ar: string;
}

export const BEISPIELE_EXTRA: Record<string, Record<number, KursBeispiel[]>> = {
  "a1-01": {
    0: [{ de: "Meine Schwester arbeitet in einer Bank.", ar: "أختي بتشتغل في بنك." }],
    1: [{ de: "Wo wohnen Sie jetzt, Frau Weber?", ar: "حضرتك ساكنة فين دلوقتي يا مدام فيبر؟" }],
    2: [{ de: "Woher kommt Ihr Kollege?", ar: "زميل حضرتك جاي منين؟" }],
    3: [{ de: "Ich lese gern ein Buch über Land und Leute.", ar: "بحب أقرأ كتاب عن البلد والناس." }],
    4: [{ de: "Ich komme später mit.", ar: "هاجي معاكم بعدين." }],
  },
  "a1-02": {
    0: [{ de: "Meine Eltern wohnen in Banha.", ar: "أهلي ساكنين في بنها." }],
    1: [{ de: "Die Kinder spielen im Hof.", ar: "الأطفال بيلعبوا في الحوش." }],
    2: [{ de: "Wer ist die Frau am Fenster?", ar: "مين الست اللي عند الشباك؟" }],
    3: [{ de: "Wir steigen am Bahnhof aus.", ar: "إحنا بننزل في المحطة." }],
    4: [{ de: "Der Mann von meiner Schwester heißt Ali.", ar: "جوز أختي اسمه علي." }],
  },
  "a1-03": {
    0: [{ de: "Im Wohnzimmer gibt es einen großen Tisch.", ar: "في الصالة فيه ترابيزة كبيرة." }],
    1: [{ de: "Wir mieten eine kleine Wohnung in der Stadt.", ar: "إحنا بنأجر شقة صغيرة في المدينة." }],
    2: [{ de: "Die Tassen stehen im Schrank.", ar: "الفناجين واقفة في الدولاب." }],
    3: [{ de: "Es gibt keine Heizung im Bad.", ar: "مفيش دفاية في الحمام." }],
  },
  "a1-04": {
    0: [{ de: "Er isst jeden Tag ein Ei zum Frühstück.", ar: "هو بياكل بيضة كل يوم في الفطار." }],
    1: [{ de: "Ich trinke morgens Tee mit Milch.", ar: "بشرب شاي بلبن الصبح." }],
    2: [{ de: "Wir möchten heute Abend Pizza essen.", ar: "عايزين ناكل بيتزا النهاردة بالليل." }],
    3: [{ de: "Die Kinder haben großen Durst.", ar: "الأطفال عطشانين جداً." }],
  },
  "a1-05": {
    0: [{ de: "Was kostet das Kilo Tomaten?", ar: "كيلو الطماطم بكام؟" }],
    1: [{ de: "Der Supermarkt hier ist ziemlich günstig.", ar: "السوبر ماركت اللي هنا رخيص شوية." }],
    2: [{ de: "Du musst die Rechnung morgen bezahlen.", ar: "لازم تدفع الفاتورة بكرة." }],
    3: [{ de: "Ich habe heute leider kein Geld dabei.", ar: "للأسف معايا فلوس النهاردة." }],
  },
  "a1-06": {
    0: [{ de: "Ich arbeite als Ingenieur bei einer großen Firma.", ar: "أنا بشتغل مهندس في شركة كبيرة." }],
    1: [{ de: "Er lernt Deutsch bei einer Privatlehrerin.", ar: "هو بيتعلم ألماني عند مدرسة خصوصية." }],
    2: [{ de: "Darf ich Ihnen meine Chefin vorstellen?", ar: "ممكن أعرّف حضرتك بمديرتي؟" }],
    3: [{ de: "Kannst du mir bitte helfen?", ar: "ممكن تساعدني لو سمحت؟" }],
  },
  "a1-07": {
    0: [{ de: "Der Deutschkurs fängt nächste Woche an.", ar: "كورس الألماني بيبدأ الأسبوع الجاي." }],
    1: [{ de: "Er liest jeden Abend die Zeitung.", ar: "هو بيقرأ الجرنان كل ليلة." }],
    2: [{ de: "Sind das deine Hefte?", ar: "دي كشاكيلك؟" }],
    3: [{ de: "Unser Lehrer erklärt die Grammatik sehr gut.", ar: "مدرسنا بيشرح القواعد كويس جداً." }],
  },
  "a1-08": {
    0: [{ de: "Können Sie mir bitte helfen?", ar: "ممكن حضرتك تساعدني؟" }],
    1: [{ de: "Ich gehe früh ins Bett, denn ich bin sehr müde.", ar: "هنام بدري لأني تعبان جداً." }],
    2: [{ de: "Fotos sind hier leider nicht erlaubt.", ar: "الصور مش مسموحة هنا للأسف." }],
    3: [{ de: "Wir wissen noch nicht, wann der Termin ist.", ar: "إحنا لسه مش عارفين الميعاد إمتى." }],
  },
  "a1-09": {
    0: [{ de: "Wir fahren mit dem Bus zur Arbeit.", ar: "إحنا بنروح الشغل بالأتوبيس." }],
    1: [{ de: "Der Zug fährt in fünf Minuten ab.", ar: "القطر بيقوم بعد خمس دقايق." }],
    2: [{ de: "Ich gehe jetzt zur Post.", ar: "أنا رايح البوسطة دلوقتي." }],
    3: [{ de: "Der Abflug nach Kairo ist um zehn Uhr.", ar: "الإقلاع لمصر الساعة عشرة." }],
  },
  "a1-10": {
    0: [{ de: "Mein Rücken tut mir heute sehr weh.", ar: "ضهري بيوجعني جداً النهاردة." }],
    1: [{ de: "Ich habe starke Kopfschmerzen.", ar: "عندي صداع قوي." }],
    2: [{ de: "Seit einer Woche habe ich Husten.", ar: "من أسبوع عندي كحة." }],
    3: [{ de: "Diese Tabletten helfen schnell.", ar: "الحبوب دي بتساعد بسرعة." }],
  },
  "a1-11": {
    0: [{ de: "Um wie viel Uhr fängt der Kurs an?", ar: "الكورس بيبدأ الساعة كام؟" }],
    1: [{ de: "Er trinkt oft Tee am Abend.", ar: "هو بيشرب شاي كتير بالليل." }],
    2: [{ de: "Heute habe ich keine Zeit.", ar: "النهاردة مفيش عندي وقت." }],
    3: [{ de: "Wir freuen uns auf das Wochenende.", ar: "إحنا مستنيين الويك إند بفارغ الصبر." }],
  },
  "a1-12": {
    0: [{ de: "Ich lese abends gern.", ar: "بحب أقرأ بالليل." }],
    1: [{ de: "Wir sehen heute Abend fern.", ar: "إحنا هنتفرج على التليفزيون النهاردة بالليل." }],
    2: [{ de: "Sie spielt jeden Tag Tennis.", ar: "هي بتلعب تنس كل يوم." }],
    3: [{ de: "Ich fahre mit dem Fahrrad zur Arbeit.", ar: "بروح الشغل بالعجلة." }],
  },
  "a1-13": {
    0: [{ de: "Er zieht seine Jacke aus.", ar: "هو بيقلع الجاكيت بتاعه." }],
    1: [{ de: "Das Hemd ist teuer, aber sehr schön.", ar: "القميص غالي، بس حلو جداً." }],
    2: [{ de: "Diese Schuhe sind für den Sommer.", ar: "الجزم دي للصيف." }],
    3: [{ de: "Wo ist meine Jacke?", ar: "فين الجاكيت بتاعي؟" }],
  },
  "a1-14": {
    0: [{ de: "Es regnet heute den ganzen Tag.", ar: "الدنيا بتمطر النهاردة طول اليوم." }],
    1: [{ de: "Wir laufen durch den Wald.", ar: "إحنا بنمشي في الغابة." }],
    2: [{ de: "Es schneit und die Kinder spielen draußen.", ar: "الدنيا بتتلج والأطفال بيلعبوا بره." }],
    3: [{ de: "Wie wird das Wetter morgen?", ar: "الجو بكرة هيبقى إزاي؟" }],
  },
  "a1-15": {
    0: [{ de: "Gehen Sie hier rechts.", ar: "خد يمين من هنا." }],
    1: [{ de: "Die Toilette ist oben im ersten Stock.", ar: "الحمام فوق في الدور الأول." }],
    2: [{ de: "Das Café liegt zwischen dem Kino und der Schule.", ar: "الكافيه بين السينما والمدرسة." }],
    3: [{ de: "Kannst du das bitte wiederholen?", ar: "ممكن تعيدها لو سمحت؟" }],
  },
  "a1-16": {
    0: [{ de: "Bitte füllen Sie das Formular aus.", ar: "لو سمحت املا الاستمارة." }],
    1: [{ de: "Du darfst hier nicht rauchen.", ar: "مش مسموح تدخن هنا." }],
    2: [{ de: "Ich bin noch nicht fertig.", ar: "أنا لسه ما خلصتش." }],
    3: [{ de: "Der Film gefällt den Kindern sehr.", ar: "الفيلم عاجب الأطفال جداً." }],
  },
  "a1-17": {
    0: [{ de: "Kann ich bitte mit Karte zahlen?", ar: "ممكن أدفع بالكارت لو سمحت؟" }],
    1: [{ de: "Sie schreibt jeden Tag eine E-Mail.", ar: "هي بتكتب إيميل كل يوم." }],
    2: [{ de: "Die Katze schläft unter dem Bett.", ar: "القطة نايمة تحت السرير." }],
    3: [{ de: "Viele Leute zahlen heute mit Karte.", ar: "ناس كتير بتدفع بالكارت النهاردة." }],
  },
  "a1-18": {
    0: [{ de: "Wir wollen heute draußen essen.", ar: "إحنا عايزين ناكل بره النهاردة." }],
    1: [{ de: "Die Antwort ist richtig.", ar: "الإجابة صح." }],
    2: [{ de: "Ich muss den Vertrag heute unterschreiben.", ar: "لازم أمضي العقد النهاردة." }],
    3: [{ de: "Was für ein Getränk möchten Sie?", ar: "حضرتك عايز تشرب إيه؟" }],
  },
  "a1-19": {
    0: [{ de: "Wir gratulieren dir zur Hochzeit.", ar: "بنباركلك على الجواز." }],
    1: [{ de: "Das Kleid sieht sehr schön aus.", ar: "الفستان شكله حلو جداً." }],
    2: [{ de: "Ich überweise das Geld morgen.", ar: "هحوّل الفلوس بكرة." }],
    3: [{ de: "Mir fehlt noch ein Löffel.", ar: "ناقصني معلقة لسه." }],
  },
  "a1-20": {
    0: [{ de: "Auf dem Brief steht kein Absender.", ar: "مفيش راسل مكتوب على الجواب." }],
    1: [{ de: "Die Blumen im Garten sind sehr schön.", ar: "الورد اللي في الجنينة حلو جداً." }],
    2: [{ de: "Achtung, die Tür ist offen!", ar: "انتباه، الباب مفتوح!" }],
    3: [{ de: "Ich finde den Schlüssel nicht.", ar: "مش لاقي المفتاح." }],
  },
  "a2-01": {
    0: [{ de: "Sie bewirbt sich um einen Platz im Kurs.", ar: "هي بتقدم على مكان في الكورس." }],
    1: [{ de: "Wir haben den ganzen Tag gearbeitet.", ar: "إحنا اشتغلنا طول اليوم." }],
    2: [{ de: "Seit wann wohnst du in Berlin?", ar: "ساكن في برلين من إمتى؟" }],
    3: [{ de: "Ich bleibe zu Hause, weil ich krank bin.", ar: "هقعد في البيت لأني عيان." }],
  },
  "a2-02": {
    0: [{ de: "Wir haben die Wohnung für zwei Jahre gemietet.", ar: "إحنا أجرنا الشقة لمدة سنتين." }],
    1: [{ de: "Ich brauche einen neuen Schrank.", ar: "محتاج دولاب جديد." }],
    2: [{ de: "Von Computern habe ich keine Ahnung.", ar: "أنا ماليش في الكمبيوتر." }],
    3: [{ de: "Das Badezimmer ist sehr klein.", ar: "الحمام صغير جداً." }],
  },
  "a2-03": {
    0: [{ de: "Er hat das Formular unterschrieben.", ar: "هو مضى الاستمارة." }],
    1: [{ de: "Er hat sich beim Kochen verletzt.", ar: "هو جرح نفسه وهو بيطبخ." }],
    2: [{ de: "Die Lehrerin hat über die Hausaufgaben geschimpft.", ar: "المدرسة زعقت على الواجب." }],
    3: [{ de: "Ich hole die Tabletten aus der Apotheke.", ar: "هجيب الحبوب من الصيدلية." }],
  },
  "a2-04": {
    0: [{ de: "Wir nehmen an einem Workshop teil.", ar: "إحنا بنشارك في ورشة." }],
    1: [{ de: "Ich kaufe zwei Brötchen und eine Banane.", ar: "هشتري حاجتين فطير وموزة." }],
    2: [{ de: "Bitte gib mir bis morgen Bescheid.", ar: "بلّغني بكرة لو سمحت." }],
    3: [{ de: "Die Prüfungen beginnen nächste Woche.", ar: "الامتحانات بتبدأ الأسبوع الجاي." }],
  },
  "a2-05": {
    0: [{ de: "Bitte unterschreiben Sie das Formular.", ar: "لو سمحت امضي الاستمارة." }],
    1: [{ de: "Die Kantine ist im Erdgeschoss.", ar: "الكانتين في الدور الأرضي." }],
    2: [{ de: "Seine Ehefrau arbeitet bei einer Bank.", ar: "مراته بتشتغل في بنك." }],
    3: [{ de: "Die Bücher stehen im Regal.", ar: "الكتب واقفة على الرف." }],
  },
  "a2-06": {
    0: [{ de: "Ich kaufe heute im Supermarkt ein.", ar: "هشتري النهاردة من السوبر ماركت." }],
    1: [{ de: "Ich habe das Programm heruntergeladen.", ar: "أنا نزّلت البرنامج." }],
    2: [{ de: "Wir haben zwei Tickets bestellt.", ar: "إحنا طلبنا تذكرتين." }],
    3: [{ de: "Dieses Handy ist wirklich preiswert.", ar: "الموبايل ده سعره كويس فعلاً." }],
  },
  "a2-07": {
    0: [{ de: "Ich habe den Termin reserviert.", ar: "أنا حجزت الميعاد." }],
    1: [{ de: "Wir sind letzte Woche verreist.", ar: "إحنا سافرنا إجازة الأسبوع اللي فات." }],
    2: [{ de: "Der Flughafen liegt weit von der Stadt.", ar: "المطار بعيد عن المدينة." }],
    3: [{ de: "In den Ferien bleiben wir zu Hause.", ar: "في الإجازة هنقعد في البيت." }],
  },
  "a2-08": {
    0: [{ de: "Der Fahrplan hängt an der Haltestelle.", ar: "جدول المواعيد معلق في المحطة." }],
    1: [{ de: "Der Automat nimmt keine Karten.", ar: "الماكينة مش بتاخد كروت." }],
    2: [{ de: "Das Hotel ist zehn Minuten zu Fuß.", ar: "الفندق عشر دقايق مشي." }],
    3: [{ de: "Der Fotoapparat liegt in der Tasche.", ar: "الكاميرا في الشنطة." }],
  },
  "a2-09": {
    0: [{ de: "Wir haben einen Termin für Montag vereinbart.", ar: "اتفقنا على ميعاد يوم الاتنين." }],
    1: [{ de: "Ich zahle lieber bar.", ar: "أنا بفضل أدفع كاش." }],
    2: [{ de: "Der Film war furchtbar lang.", ar: "الفيلم كان طويل بشكل بشع." }],
    3: [{ de: "Die Fahrkarte kostet drei Euro.", ar: "تذكرة المواصلات بتكلف تلاتة يورو." }],
  },
  "a2-10": {
    0: [{ de: "Ich habe meine Mutter angerufen.", ar: "أنا كلمت أمي." }],
    1: [{ de: "Er telefoniert jeden Tag mit seinem Vater.", ar: "هو بيكلم أبوه كل يوم." }],
    2: [{ de: "Ich habe mein Passwort vergessen.", ar: "أنا نسيت الباسورد بتاعي." }],
    3: [{ de: "Der Herd in der Küche ist neu.", ar: "البوتاجاز في المطبخ جديد." }],
  },
  "a2-11": {
    0: [{ de: "Ich habe das Rezept vergessen.", ar: "أنا نسيت الروشتة." }],
    1: [{ de: "Die Suppe schmeckt mir zu salzig.", ar: "الشوربة مالحة زيادة عليّا." }],
    2: [{ de: "Wir essen jeden Tag frisches Obst.", ar: "إحنا بناكل فاكهة طازة كل يوم." }],
    3: [{ de: "Wir haben heute Tee getrunken.", ar: "إحنا شربنا شاي النهاردة." }],
  },
  "a2-12": {
    0: [{ de: "Ich möchte deine Familie kennenlernen.", ar: "عايز أتعرف على عيلتك." }],
    1: [{ de: "Ich kenne den Weg nicht.", ar: "أنا مش عارف الطريق." }],
    2: [{ de: "Sie hat im Sommer geheiratet.", ar: "هي اتجوزت في الصيف." }],
    3: [{ de: "Seine Freunde wohnen in der Nähe.", ar: "أصحابه ساكنين قريب." }],
  },
  "a2-13": {
    0: [{ de: "Der Kurs dauert drei Monate.", ar: "الكورس بيستغرق تلات شهور." }],
    1: [{ de: "Der Bus hat heute fünf Minuten Verspätung.", ar: "الأتوبيس متأخر خمس دقايق النهاردة." }],
    2: [{ de: "Welches Datum haben wir heute?", ar: "النهاردة كام في الشهر؟" }],
    3: [{ de: "Ich habe heute keine Lust auf Sport.", ar: "مش عندي مزاج للرياضة النهاردة." }],
  },
  "a2-14": {
    0: [{ de: "Es ist heute sehr kalt draußen.", ar: "الجو برد جداً بره النهاردة." }],
    1: [{ de: "Der Himmel ist heute stark bewölkt.", ar: "السماء مليانة سحاب النهاردة." }],
    2: [{ de: "Wie hat die Straße früher geheißen?", ar: "الشارع كان اسمه إيه زمان؟" }],
    3: [{ de: "Ich brauche ein scharfes Messer.", ar: "محتاج سكينة حادة." }],
  },
  "a2-15": {
    0: [{ de: "Wir haben bis spät gefeiert.", ar: "إحنا احتفلنا لوقت متأخر." }],
    1: [{ de: "Sie sind im See geschwommen.", ar: "هم عاموا في البحيرة." }],
    2: [{ de: "Am Wochenende gehen wir ins Kino.", ar: "الويك إند هنروح السينما." }],
    3: [{ de: "Er hört gern klassische Musik.", ar: "هو بيحب يسمع موسيقى كلاسيكية." }],
  },
  "a2-16": {
    0: [{ de: "Die Kirche steht im Zentrum der Stadt.", ar: "الكنيسة واقفة في وسط المدينة." }],
    1: [{ de: "Ich habe vor dem Haus geparkt.", ar: "أنا وقفت العربية قدام البيت." }],
    2: [{ de: "Der Ausgang ist am Ende des Gangs.", ar: "المخرج في آخر الطرقة." }],
    3: [{ de: "Ich schicke das Paket morgen.", ar: "هبعت الباكيت بكرة." }],
  },
  "a2-17": {
    0: [{ de: "Meine Augen sind heute müde.", ar: "عيني تعبانة النهاردة." }],
    1: [{ de: "Du schläfst am Wochenende immer lange.", ar: "إنت بتنام كتير في الويك إند." }],
    2: [{ de: "Ich habe heute kalt geduscht.", ar: "أنا استحميت بمياه باردة النهاردة." }],
    3: [{ de: "Er hat sich am Arm verletzt.", ar: "هو جرح دراعه." }],
  },
  "a2-18": {
    0: [{ de: "Das Kind hat Angst vor dem Hund.", ar: "الطفل خايف من الكلب." }],
    1: [{ de: "Ich ärgere mich über den Lärm.", ar: "أنا متضايق من الدوشة." }],
    2: [{ de: "Sie ist heute sehr traurig.", ar: "هي حزينة جداً النهاردة." }],
    3: [{ de: "Diese Prüfung ist wirklich schwierig.", ar: "الامتحان ده صعب فعلاً." }],
  },
  "a2-19": {
    0: [{ de: "Wir sind gestern spät angekommen.", ar: "إحنا وصلنا متأخر امبارح." }],
    1: [{ de: "Ich habe die Rechnung schon abgegeben.", ar: "أنا سلمت الفاتورة خلاص." }],
    2: [{ de: "Er hat das Problem schnell erklärt.", ar: "هو شرح المشكلة بسرعة." }],
    3: [{ de: "Mach bitte das Licht aus.", ar: "اطفي النور لو سمحت." }],
  },
  "a2-20": {
    0: [{ de: "Mein Rucksack ist sehr schwer.", ar: "شنطة ضهري تقيلة جداً." }],
    1: [{ de: "Das Salz steht neben dem Herd.", ar: "الملح جنب البوتاجاز." }],
    2: [{ de: "Die Schere liegt in der Schublade.", ar: "المقص في الدرج." }],
    3: [{ de: "Die Schüler machen ihre Aufgaben.", ar: "الطلبة بيعملوا واجباتهم." }],
  },
};
