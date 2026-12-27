// Extra example sentences per rule, so the explanation under a lesson is not
// the same two sentences on every visit. One per rule here, added to the two
// the lesson already carries; the page draws two out of the three each time.

export interface KursBeispiel {
  de: string;
  ar: string;
}

export const BEISPIELE_EXTRA: Record<string, Record<number, KursBeispiel[]>> = {
  "a1-01": {
    0: [{ de: "Meine Schwester arbeitet in einer Bank.", ar: "أختي تعمل في بنك." }],
    1: [{ de: "Wo wohnen Sie jetzt, Frau Weber?", ar: "أين تسكنين الآن يا سيدة فيبر؟" }],
    2: [{ de: "Woher kommt Ihr Kollege?", ar: "من أين يأتي زميلك؟" }],
    3: [{ de: "Ich lese gern ein Buch über Land und Leute.", ar: "أحب أن أقرأ كتاب عن البلد والناس." }],
    4: [{ de: "Ich komme später mit.", ar: "سآتي معكم بعد ذلك." }],
  },
  "a1-02": {
    0: [{ de: "Meine Eltern wohnen in Banha.", ar: "أهلي يسكنون في بنها." }],
    1: [{ de: "Die Kinder spielen im Hof.", ar: "الأطفال يلعبون في الفناء." }],
    2: [{ de: "Wer ist die Frau am Fenster?", ar: "من هي السيدة التي عند الشباك؟" }],
    3: [{ de: "Wir steigen am Bahnhof aus.", ar: "نحن ننزل في المحطة." }],
    4: [{ de: "Der Mann von meiner Schwester heißt Ali.", ar: "جوز أختي اسمه علي." }],
  },
  "a1-03": {
    0: [{ de: "Im Wohnzimmer gibt es einen großen Tisch.", ar: "في الصالة طاولة كبيرة." }],
    1: [{ de: "Wir mieten eine kleine Wohnung in der Stadt.", ar: "نحن نستأجر شقة صغيرة في المدينة." }],
    2: [{ de: "Die Tassen stehen im Schrank.", ar: "الفناجين واقفة في الخزانة." }],
    3: [{ de: "Es gibt keine Heizung im Bad.", ar: "لا توجد مدفأة في الحمام." }],
  },
  "a1-04": {
    0: [{ de: "Er isst jeden Tag ein Ei zum Frühstück.", ar: "هو يأكل بيضة كل يوم في الفطور." }],
    1: [{ de: "Ich trinke morgens Tee mit Milch.", ar: "أشرب شايًا بالحليب صباحًا." }],
    2: [{ de: "Wir möchten heute Abend Pizza essen.", ar: "عايزين ناكل بيتزا اليوم ليلًا." }],
    3: [{ de: "Die Kinder haben großen Durst.", ar: "الأطفال عطشانين جداً." }],
  },
  "a1-05": {
    0: [{ de: "Was kostet das Kilo Tomaten?", ar: "كيلو الطماطم بكم؟" }],
    1: [{ de: "Der Supermarkt hier ist ziemlich günstig.", ar: "السوبرماركت ماركت الذي هنا رخيص قليلًا." }],
    2: [{ de: "Du musst die Rechnung morgen bezahlen.", ar: "لازم تدفع الفاتورة غدًا." }],
    3: [{ de: "Ich habe heute leider kein Geld dabei.", ar: "للأسف، ليس معي مال اليوم." }],
  },
  "a1-06": {
    0: [{ de: "Ich arbeite als Ingenieur bei einer großen Firma.", ar: "أنا أعمل مهندسًا في شركة كبيرة." }],
    1: [{ de: "Er lernt Deutsch bei einer Privatlehrerin.", ar: "هو يتعلم الألمانية عند مدرسة خصوصية." }],
    2: [{ de: "Darf ich Ihnen meine Chefin vorstellen?", ar: "ممكن أعرّف حضرتك بمديرتي؟" }],
    3: [{ de: "Kannst du mir bitte helfen?", ar: "هل يمكنك مساعدتي لو سمحت؟" }],
  },
  "a1-07": {
    0: [{ de: "Der Deutschkurs fängt nächste Woche an.", ar: "دورة الألمانية يبدأ الأسبوع القادم." }],
    1: [{ de: "Er liest jeden Abend die Zeitung.", ar: "هو يقرأ الجريدة كل ليلة." }],
    2: [{ de: "Sind das deine Hefte?", ar: "هل هذه دفاترك؟" }],
    3: [{ de: "Unser Lehrer erklärt die Grammatik sehr gut.", ar: "مدرسنا يشرح القواعد جيدًا جدًا." }],
  },
  "a1-08": {
    0: [{ de: "Können Sie mir bitte helfen?", ar: "ممكن حضرتك تساعدني؟" }],
    1: [{ de: "Ich gehe früh ins Bett, denn ich bin sehr müde.", ar: "سأنام مبكرًا لأنني متعب جدًا." }],
    2: [{ de: "Fotos sind hier leider nicht erlaubt.", ar: "الصور غير مسموحة هنا للأسف." }],
    3: [{ de: "Wir wissen noch nicht, wann der Termin ist.", ar: "نحن لا نعرف الموعد بعد." }],
  },
  "a1-09": {
    0: [{ de: "Wir fahren mit dem Bus zur Arbeit.", ar: "نحن نذهب إلى العمل بالحافلة." }],
    1: [{ de: "Der Zug fährt in fünf Minuten ab.", ar: "القطار يقوم بعد خمس دقائق." }],
    2: [{ de: "Ich gehe jetzt zur Post.", ar: "أنا ذاهب إلى مكتب البريد الآن." }],
    3: [{ de: "Der Abflug nach Kairo ist um zehn Uhr.", ar: "الإقلاع لمصر الساعة عشرة." }],
  },
  "a1-10": {
    0: [{ de: "Mein Rücken tut mir heute sehr weh.", ar: "ظهري يؤلمني جدًا اليوم." }],
    1: [{ de: "Ich habe starke Kopfschmerzen.", ar: "أشعر بصداع شديد." }],
    2: [{ de: "Seit einer Woche habe ich Husten.", ar: "أعاني من سعال منذ أسبوع." }],
    3: [{ de: "Diese Tabletten helfen schnell.", ar: "هذه الحبوب تساعد بسرعة." }],
  },
  "a1-11": {
    0: [{ de: "Um wie viel Uhr fängt der Kurs an?", ar: "متى يبدأ الدورة؟" }],
    1: [{ de: "Er trinkt oft Tee am Abend.", ar: "هو يشرب شايًا كثيرًا في الليل." }],
    2: [{ de: "Heute habe ich keine Zeit.", ar: "اليوم ليس لديّ وقت." }],
    3: [{ de: "Wir freuen uns auf das Wochenende.", ar: "نحن ننتظر عطلة نهاية الأسبوع بفارغ الصبر." }],
  },
  "a1-12": {
    0: [{ de: "Ich lese abends gern.", ar: "أحب أن أقرأ ليلًا." }],
    1: [{ de: "Wir sehen heute Abend fern.", ar: "سنشاهد التلفزيون الليلة." }],
    2: [{ de: "Sie spielt jeden Tag Tennis.", ar: "هي تلعب التنس كل يوم." }],
    3: [{ de: "Ich fahre mit dem Fahrrad zur Arbeit.", ar: "أذهب إلى العمل بالدراجة." }],
  },
  "a1-13": {
    0: [{ de: "Er zieht seine Jacke aus.", ar: "هو يخلع سترته." }],
    1: [{ de: "Das Hemd ist teuer, aber sehr schön.", ar: "القميص غالي، لكنه جميل جدًا." }],
    2: [{ de: "Diese Schuhe sind für den Sommer.", ar: "هذه الأحذية للصيف." }],
    3: [{ de: "Wo ist meine Jacke?", ar: "أين سترتي؟" }],
  },
  "a1-14": {
    0: [{ de: "Es regnet heute den ganzen Tag.", ar: "تمطر اليوم طوال اليوم." }],
    1: [{ de: "Wir laufen durch den Wald.", ar: "نحن نمشي في الغابة." }],
    2: [{ de: "Es schneit und die Kinder spielen draußen.", ar: "تتساقط الثلوج والأطفال يلعبون خارجًا." }],
    3: [{ de: "Wie wird das Wetter morgen?", ar: "كيف سيكون الجو غدًا؟" }],
  },
  "a1-15": {
    0: [{ de: "Gehen Sie hier rechts.", ar: "اتجه يمينًا من هنا." }],
    1: [{ de: "Die Toilette ist oben im ersten Stock.", ar: "الحمام فوق في الدور الأول." }],
    2: [{ de: "Das Café liegt zwischen dem Kino und der Schule.", ar: "المقهى بين السينما والمدرسة." }],
    3: [{ de: "Kannst du das bitte wiederholen?", ar: "هل يمكنك إعادتها لو سمحت؟" }],
  },
  "a1-16": {
    0: [{ de: "Bitte füllen Sie das Formular aus.", ar: "لو سمحت املأ الاستمارة." }],
    1: [{ de: "Du darfst hier nicht rauchen.", ar: "غير مسموح بالتدخين هنا." }],
    2: [{ de: "Ich bin noch nicht fertig.", ar: "أنا لم أنتهِ بعد." }],
    3: [{ de: "Der Film gefällt den Kindern sehr.", ar: "الفيلم عاجب الأطفال جداً." }],
  },
  "a1-17": {
    0: [{ de: "Kann ich bitte mit Karte zahlen?", ar: "ممكن أدفع بالبطاقة لو سمحت؟" }],
    1: [{ de: "Sie schreibt jeden Tag eine E-Mail.", ar: "هي تكتب بريدًا إلكترونيًا كل يوم." }],
    2: [{ de: "Die Katze schläft unter dem Bett.", ar: "القطة نايمة تحت السرير." }],
    3: [{ de: "Viele Leute zahlen heute mit Karte.", ar: "كثير من الناس يدفعون بالبطاقة اليوم." }],
  },
  "a1-18": {
    0: [{ de: "Wir wollen heute draußen essen.", ar: "نريد أن نأكل خارج المنزل اليوم." }],
    1: [{ de: "Die Antwort ist richtig.", ar: "الإجابة صح." }],
    2: [{ de: "Ich muss den Vertrag heute unterschreiben.", ar: "لازم أمضي العقد اليوم." }],
    3: [{ de: "Was für ein Getränk möchten Sie?", ar: "ماذا تريد أن تشرب؟" }],
  },
  "a1-19": {
    0: [{ de: "Wir gratulieren dir zur Hochzeit.", ar: "نهنئك على الزواج." }],
    1: [{ de: "Das Kleid sieht sehr schön aus.", ar: "الفستان شكله جميل جدًا." }],
    2: [{ de: "Ich überweise das Geld morgen.", ar: "سأحوّل النقود غدًا." }],
    3: [{ de: "Mir fehlt noch ein Löffel.", ar: "ما زلت ناقصًا ملعقة." }],
  },
  "a1-20": {
    0: [{ de: "Auf dem Brief steht kein Absender.", ar: "لا يوجد مُرسِل مكتوب على الخطاب." }],
    1: [{ de: "Die Blumen im Garten sind sehr schön.", ar: "الورد الذي في الحديقة جميل جدًا." }],
    2: [{ de: "Achtung, die Tür ist offen!", ar: "انتباه، الباب مفتوح!" }],
    3: [{ de: "Ich finde den Schlüssel nicht.", ar: "لا أجد المفتاح." }],
  },
  "a2-01": {
    0: [{ de: "Sie bewirbt sich um einen Platz im Kurs.", ar: "هي تتقدم على مقعد في الدورة." }],
    1: [{ de: "Wir haben den ganzen Tag gearbeitet.", ar: "عملنا طوال اليوم." }],
    2: [{ de: "Seit wann wohnst du in Berlin?", ar: "منذ متى تسكن في برلين؟" }],
    3: [{ de: "Ich bleibe zu Hause, weil ich krank bin.", ar: "سأجلس في البيت لأنني مريض." }],
  },
  "a2-02": {
    0: [{ de: "Wir haben die Wohnung für zwei Jahre gemietet.", ar: "استأجرنا الشقة لمدة سنتين." }],
    1: [{ de: "Ich brauche einen neuen Schrank.", ar: "أحتاج خزانة جديدة." }],
    2: [{ de: "Von Computern habe ich keine Ahnung.", ar: "أنا ماليش في الكمبيوتر." }],
    3: [{ de: "Das Badezimmer ist sehr klein.", ar: "الحمام صغير جداً." }],
  },
  "a2-03": {
    0: [{ de: "Er hat das Formular unterschrieben.", ar: "هو مضى الاستمارة." }],
    1: [{ de: "Er hat sich beim Kochen verletzt.", ar: "هو جرح نفسه وهو يطبخ." }],
    2: [{ de: "Die Lehrerin hat über die Hausaufgaben geschimpft.", ar: "المدرسة زعقت على الواجب." }],
    3: [{ de: "Ich hole die Tabletten aus der Apotheke.", ar: "سأحضر الحبوب من الصيدلية." }],
  },
  "a2-04": {
    0: [{ de: "Wir nehmen an einem Workshop teil.", ar: "نحن نشارك في ورشة." }],
    1: [{ de: "Ich kaufe zwei Brötchen und eine Banane.", ar: "سأشتري فطيرتين وموزة." }],
    2: [{ de: "Bitte gib mir bis morgen Bescheid.", ar: "بلّغني غدًا لو سمحت." }],
    3: [{ de: "Die Prüfungen beginnen nächste Woche.", ar: "الامتحانات تبدأ الأسبوع القادم." }],
  },
  "a2-05": {
    0: [{ de: "Bitte unterschreiben Sie das Formular.", ar: "لو سمحت امضي الاستمارة." }],
    1: [{ de: "Die Kantine ist im Erdgeschoss.", ar: "المقصف في الطابق الأرضي." }],
    2: [{ de: "Seine Ehefrau arbeitet bei einer Bank.", ar: "زوجته تعمل في بنك." }],
    3: [{ de: "Die Bücher stehen im Regal.", ar: "الكتب واقفة على الرف." }],
  },
  "a2-06": {
    0: [{ de: "Ich kaufe heute im Supermarkt ein.", ar: "سأشتري اليوم من السوبرماركت ماركت." }],
    1: [{ de: "Ich habe das Programm heruntergeladen.", ar: "أنا نزّلت البرنامج." }],
    2: [{ de: "Wir haben zwei Tickets bestellt.", ar: "طلبنا تذكرتين." }],
    3: [{ de: "Dieses Handy ist wirklich preiswert.", ar: "سعر هذا الهاتف جيد فعلًا." }],
  },
  "a2-07": {
    0: [{ de: "Ich habe den Termin reserviert.", ar: "أنا حجزت الموعد." }],
    1: [{ de: "Wir sind letzte Woche verreist.", ar: "سافرنا في إجازة الأسبوع الماضي." }],
    2: [{ de: "Der Flughafen liegt weit von der Stadt.", ar: "المطار بعيد عن المدينة." }],
    3: [{ de: "In den Ferien bleiben wir zu Hause.", ar: "في الإجازة سنجلس في البيت." }],
  },
  "a2-08": {
    0: [{ de: "Der Fahrplan hängt an der Haltestelle.", ar: "جدول المواعيد معلق في المحطة." }],
    1: [{ de: "Der Automat nimmt keine Karten.", ar: "الماكينة لا تأخذ بطاقات." }],
    2: [{ de: "Das Hotel ist zehn Minuten zu Fuß.", ar: "الفندق على عشر دقائق سيرًا على الأقدام." }],
    3: [{ de: "Der Fotoapparat liegt in der Tasche.", ar: "الكاميرا في الحقيبة." }],
  },
  "a2-09": {
    0: [{ de: "Wir haben einen Termin für Montag vereinbart.", ar: "اتفقنا على موعد يوم الاثنان." }],
    1: [{ de: "Ich zahle lieber bar.", ar: "أنا أُفضّل الدفع نقدًا." }],
    2: [{ de: "Der Film war furchtbar lang.", ar: "الفيلم كان طويل بشكل بشع." }],
    3: [{ de: "Die Fahrkarte kostet drei Euro.", ar: "تذكرة المواصلات تكلف ثلاثة يورو." }],
  },
  "a2-10": {
    0: [{ de: "Ich habe meine Mutter angerufen.", ar: "أنا كلمت أمي." }],
    1: [{ de: "Er telefoniert jeden Tag mit seinem Vater.", ar: "هو يكلم أباه كل يوم." }],
    2: [{ de: "Ich habe mein Passwort vergessen.", ar: "أنا نسيت كلمة المرور الخاصة بي." }],
    3: [{ de: "Der Herd in der Küche ist neu.", ar: "الموقد في المطبخ جديد." }],
  },
  "a2-11": {
    0: [{ de: "Ich habe das Rezept vergessen.", ar: "أنا نسيت الوصفة الطبية." }],
    1: [{ de: "Die Suppe schmeckt mir zu salzig.", ar: "الشوربة مالحة زيادة عليّ." }],
    2: [{ de: "Wir essen jeden Tag frisches Obst.", ar: "نحن نأكل فاكهة طازجة كل يوم." }],
    3: [{ de: "Wir haben heute Tee getrunken.", ar: "شربنا الشاي اليوم." }],
  },
  "a2-12": {
    0: [{ de: "Ich möchte deine Familie kennenlernen.", ar: "أريد أن أتعرف على عائلتك." }],
    1: [{ de: "Ich kenne den Weg nicht.", ar: "أنا لا أعرف الطريق." }],
    2: [{ de: "Sie hat im Sommer geheiratet.", ar: "هي اتجوزت في الصيف." }],
    3: [{ de: "Seine Freunde wohnen in der Nähe.", ar: "أصحابه يسكنون قريبًا." }],
  },
  "a2-13": {
    0: [{ de: "Der Kurs dauert drei Monate.", ar: "الدورة تستغرق ثلاثة أشهر." }],
    1: [{ de: "Der Bus hat heute fünf Minuten Verspätung.", ar: "الحافلة متأخر خمس دقائق اليوم." }],
    2: [{ de: "Welches Datum haben wir heute?", ar: "اليوم كم في الشهر؟" }],
    3: [{ de: "Ich habe heute keine Lust auf Sport.", ar: "ليست لديّ رغبة في الرياضة اليوم." }],
  },
  "a2-14": {
    0: [{ de: "Es ist heute sehr kalt draußen.", ar: "الجو برد جداً خارج اليوم." }],
    1: [{ de: "Der Himmel ist heute stark bewölkt.", ar: "السماء ممتلئة بالسحاب اليوم." }],
    2: [{ de: "Wie hat die Straße früher geheißen?", ar: "ما كان اسم الشارع قديمًا؟" }],
    3: [{ de: "Ich brauche ein scharfes Messer.", ar: "أحتاج سكينًا حادًا." }],
  },
  "a2-15": {
    0: [{ de: "Wir haben bis spät gefeiert.", ar: "احتفلنا حتى وقت متأخر." }],
    1: [{ de: "Sie sind im See geschwommen.", ar: "هم عاموا في البحيرة." }],
    2: [{ de: "Am Wochenende gehen wir ins Kino.", ar: "في عطلة نهاية الأسبوع سنذهب إلى السينما." }],
    3: [{ de: "Er hört gern klassische Musik.", ar: "هو يحب أن يسمع موسيقى كلاسيكية." }],
  },
  "a2-16": {
    0: [{ de: "Die Kirche steht im Zentrum der Stadt.", ar: "الكنيسة واقفة في وسط المدينة." }],
    1: [{ de: "Ich habe vor dem Haus geparkt.", ar: "أنا وقفت العربية قدام البيت." }],
    2: [{ de: "Der Ausgang ist am Ende des Gangs.", ar: "المخرج في آخر الممر." }],
    3: [{ de: "Ich schicke das Paket morgen.", ar: "سأرسل الطرد غدًا." }],
  },
  "a2-17": {
    0: [{ de: "Meine Augen sind heute müde.", ar: "عيني تعبانة اليوم." }],
    1: [{ de: "Du schläfst am Wochenende immer lange.", ar: "أنت تنام كثيرًا في عطلة نهاية الأسبوع." }],
    2: [{ de: "Ich habe heute kalt geduscht.", ar: "أنا استحميت بمياه باردة اليوم." }],
    3: [{ de: "Er hat sich am Arm verletzt.", ar: "هو جرح دراعه." }],
  },
  "a2-18": {
    0: [{ de: "Das Kind hat Angst vor dem Hund.", ar: "الطفل خائف من الكلب." }],
    1: [{ de: "Ich ärgere mich über den Lärm.", ar: "أنا متضايق من الضجيج." }],
    2: [{ de: "Sie ist heute sehr traurig.", ar: "هي حزينة جداً اليوم." }],
    3: [{ de: "Diese Prüfung ist wirklich schwierig.", ar: "هذا الامتحان صعب فعلًا." }],
  },
  "a2-19": {
    0: [{ de: "Wir sind gestern spät angekommen.", ar: "وصلنا متأخرين أمس." }],
    1: [{ de: "Ich habe die Rechnung schon abgegeben.", ar: "أنا سلّمت الفاتورة بالفعل." }],
    2: [{ de: "Er hat das Problem schnell erklärt.", ar: "هو شرح المشكلة بسرعة." }],
    3: [{ de: "Mach bitte das Licht aus.", ar: "اطفي النور لو سمحت." }],
  },
  "a2-20": {
    0: [{ de: "Mein Rucksack ist sehr schwer.", ar: "حقيبة ظهري ثقيلة جدًا." }],
    1: [{ de: "Das Salz steht neben dem Herd.", ar: "الملح جنب الموقد." }],
    2: [{ de: "Die Schere liegt in der Schublade.", ar: "المقص في الدرج." }],
    3: [{ de: "Die Schüler machen ihre Aufgaben.", ar: "الطلاب يعملون واجباتهم." }],
  },  "b1-07": {
    0: [
      { de: "Sie hat Angst vor der Prüfung.", ar: "هي تخاف من الامتحان." },
      { de: "Die Kinder haben Angst vor dem dunklen Keller.", ar: "الأطفال يخافون من القبو المظلم." },
    ],
    1: [
      { de: "Ich ärgere mich über den lauten Nachbarn.", ar: "أنا أتضايق من الجار الصاخب." },
      { de: "Wir ärgern uns über die laute Musik.", ar: "نحن نتضايق من الموسيقى الصاخبة." },
    ],
    2: [{ de: "Wir sind stolz auf die kleine Wohnung.", ar: "نحن فخورون بالشقة الصغيرة." }],
    3: [
      { de: "Mein Bruder gibt jeden Monat zu viel Geld aus.", ar: "أخي يصرف كل شهر مالًا أكثر من اللازم." },
      { de: "Wofür gibst du dein Geld aus?", ar: "فيم تصرف مالك؟" },
    ],
  },
  "b2-03": {
    0: [
      { de: "Das ist der Kollege, mit dem ich das Projekt leite.", ar: "هذا هو الزميل الذي أدير المشروع معه." },
      { de: "Die Firma, bei der ich arbeite, ist international.", ar: "الشركة التي أعمل بها عالمية." },
      { de: "Die Kollegin, deren Büro nebenan liegt, ist heute krank.", ar: "الزميلة التي يقع مكتبها بجانبنا مريضة اليوم." },
    ],
    1: [
      { de: "Das Gehalt ist niedrig, dennoch nehme ich die Stelle an.", ar: "الراتب منخفض، ومع ذلك أقبل الوظيفة." },
      { de: "Der Weg war weit, stattdessen habe ich online gearbeitet.", ar: "كان الطريق بعيدًا، فعملت بدلًا من ذلك عبر الإنترنت." },
    ],
    2: [
      { de: "Könnten Sie mir bitte den Vertrag vorher schicken?", ar: "هل يمكنكم أن ترسلوا لي العقد قبل ذلك من فضلكم؟" },
      { de: "Ich würde mich freuen, wenn wir das Gespräch verschieben könnten.", ar: "سأكون ممتنًا لو أمكننا تأجيل المحادثة." },
    ],
    3: [
      { de: "Die Bewerbung um die Ausbildung war erfolgreich.", ar: "كان التقدّم على التدريب المهني ناجحًا." },
      { de: "Die Freude auf die neue Stelle war groß.", ar: "كان الفرح بالوظيفة الجديدة كبيرًا." },
    ],
  },
  "b1-01": {
    1: [{ de: "Vor der Stadt gibt es einen langen Stau.", ar: "أمام المدينة زحام مرور طويل." }],
    2: [{ de: "Wir fahren mit dem Zug nach Berlin.", ar: "نسافر بالقطار إلى برلين." }],
  },
  "b1-04": {
    0: [{ de: "Die Firma hat alle Bewerbungen beantwortet.", ar: "أجابت الشركة على جميع طلبات التقدّم." }],
  },
  "b1-06": {
    0: [{ de: "Einerseits ist die Stelle nah, andererseits ist sie schlecht bezahlt.", ar: "من ناحية، الوظيفة قريبة، ومن ناحية أخرى، أجرها ضعيف." }],
  },
  "b1-09": {
    3: [{ de: "Er regt sich über den lauten Verkehr auf.", ar: "هو ينفعل بسبب الضجيج الشديد للمرور." }],
  },
  "b1-10": {
    0: [{ de: "Achten Sie auf die kleine Schrift.", ar: "انتبهوا إلى الخط الصغير." }],
  },
};
