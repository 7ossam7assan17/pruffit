#!/usr/bin/env python3
"""Scan the Arabic strings on the platform for Egyptian-colloquial residue.

Two kinds of findings:
  * words: colloquial words that survived the conversion (word-boundary match).
  * grammar: patterns a mechanical conversion can break, e.g. «هذا» with a
    feminine noun, or a doubled definite article.

Usage: python3 scripts/check-fusha-residue.py [--quiet]
Exit code 1 when anything is found, so it can run in CI.
"""
import glob
import json
import re
import sys

WORDS = re.compile(
    r"(?<![\u0621-\u064A\u064B-\u0652])(?:[وف])?("
    r"مش|كده|كدا|دلوقتي|أوي|بحب|بشوف|باكل|بلعب|بجيب|بقول|بستنى|بحس|بشتري|بقرأ|بعمل|بشرب|بذاكر|بصحى|بعرف|بقدر|بنام|بخاف|بنسى|بتكلم|بفكر|بحاول|بحضر|بتشتغل|بتفكر|بيحاول|بيسأل|بتسأل|قصاد|برّه|محدش|فمينفعش|مذكرتش|كاوتش|الكاوتش|مية|المية|إزازة|نضافة|مظبوط|إمبارح|خمستاشر|تمانين|ميتين|أربعتاشر|تسعتاشر|تلاتاشر|جامد|تلاتين|ببلاش|جابوش|التالت|تالت|ياخد|فياخد|دايمًا|كفاية|خليك|حوالين|الميعاد|الفلوس|إزيك|أتوبيس|الأتوبيس|المرء|المفروض|الحيطة|محطوطة|فاضية|يتعمل|الغلطة|اشكره|اشكرها|جاية|الباص|يتحط|ليهم|الميه|شايفة|نايم|الأسانسير|البوتاجاز|الروشتة|يتلغي|التليفون|الفطار|هادية|البلكونة|اوصف|معاها|عفش|طازة|جراج|عشان|أيوه|أيوة|أيوا|كشكول|معلش|بجد|يلا|يالا|علشان|لأ|إحنا|احنا|إنت|انت|إنتو|انتو|كويس|فاتحين|ميعاد|التلات|لاتناشر|متفقين|التقيل|تاخد|بتحب|بتيجي|جاي|رايح|شايف|عاوز|ست بيت|ليك|إيميل|ايميل|جايين|رايحين|الجاية|تانيين|بنزل|مفيش|مافيش|حاجة|حاجات|جوه|بره|النهاردة|النهارده|"
    r"امبارح|بكرة|لسه|لسا|بتاع|بتاعة|بتوع|عايز|عايزة|عاوز|اللي|ده|دي|دول|برضو|برضه|"
    r"يعني|بقى|بقت|بقوا|خلاص|خالص|شوية|كتير|أكتر|اكتر|التخين|عزم|استنى|ميعاد|محتاج|"
    r"محتاجة|الجاي|بكتير|بدري|فلوس|عربية|أوضة|شنطة|الشنطة|كوباية|مكنة|التمن|لحد|ورا|"
    r"عادي|نضيف|نضيفة|دافي|دافية|بيضا|الصح|بعدين|فيه|طب|يلا|أهو|أهي|"
    r"اتنين|اتناشر|تلات|تلاتة|تمن|تمانية|حداشر|ستاشر|سبعتاشر|تمنتاشر|تلاتين|"
    r"كارت|الكارت|بيورو|موبايل|تليفون|باسوورد|باسورد|أونلاين|الأونلاين|كارنيه|"
    r"بيشتغل|بيشتغلوا|بياخد|بياخدوا|بتاخد|بيقول|بتقول|بيقولوا|بيعمل|بتعمل|بيروح|"
    r"بتروح|بيقدر|بتقدر|بيحب|بتحب|بيجيب|بتجيب|بيفضل|بتفضل|بيفضلوا|بيحضر|بتحضر|"
    r"بيحصل|بيعرف|بيشوف|بيرجع|بيسيب|بيقعد|بيخلص|بيبدأ|بيبقى|بيدخل|بيخرج|بيكلم|"
    r"بيساعد|بيوقف|بينام|بيلعب|بيطبخ|بيزور|بيسأل|بيقرأ|بيكتب|بيسمع|بيشرب|بيأكل|"
    r"بيلبس|بيفتح|بيقفل|بيدفع|بيبيع|بيشتري|بيستخدم|بتستخدم|بتسيب|بتترك|بتضم|بيضم|"
    r"بيتقابل|بيتك حينهالم|بيتودي|بتتودي|بتتعلم|بتتشال|بيتبعت|بتتبعت|بتتطفي|بتتحط|بتوفر|"
    r"بيوفر|بيثري|بتجذب|بتقوي|بتخلي|ميزيدش|هيقول|هتقول|هيعمل|هتعمل|هيروح|هتروح|"
    r"هيجيب|هتجيب|هيبقى|هتبقى|هياخد|هتاخد|هيفضل|هتفضل|هيحضر|هتحضر|هيعدي|هتعدي|"
    r"هيخلص|هتخلص|هيبدأ|هتبدأ|هيتعمل|هيتحول|هتيجي|هتكون|هيكون|هيدفع|هتدفع|هيبعت|"
    r"هتبعت|هحضر|هنروح|هنسافر|هقعد|هستنى|هسيب|هشرح|هجيب|هعمل|هروح|هسأل|هستلم|"
    r"مكنش|مقدروش|ماكانش|مقدرتش|محصلش|مبقاش|مبيبقاش|اتحسنت|اتأجلت|اتقال"
    r")(?![\u0621-\u064A\u064B-\u0652])"
)
FEM_NOUNS = "صيغة|نهاية|أداة|درجة|كلمة|حالة|جملة|صفة|مقارنة|قاعدة|حاجة"
THIS_FEM = re.compile(r"هذا (" + FEM_NOUNS + ")")
DOUBLE_AL = re.compile(r"(?<![\u0621-\u064A])ال\s+ال(?![\u0621-\u064A])")
# Egyptian verb forms the fixed word list cannot enumerate (بيحمي، بتقلل، هتوصل…).
# Prefix-driven so new conjugations are caught; ALLOW holds MSA words that share
# the same shape and must not be flagged.
EGY_VERB = re.compile(
    r"(?<![\u0621-\u064A])(?:و)?(?:بي|بت|بن|هي|هت|هن|حي|حت|ه)([\u0621-\u064A]{2,})(?![\u0621-\u064A])"
)
VERB_ALLOW = set("""
حينها حينه حينهم حينك
وهذا وهذه وهذاك بينهم وبينهم بينكم بنفسك بنفس بنفسهم بنفسها بنمط بنسبة بنحو بنهاية بنعومة بنسيونات بنزينة بنباتات بناصية بنود بنوك هواة هوت بيورو بترا هواة وهواة هير هما بنعل هانا هرمون هجينة هانا بيرند بيدرو هدر هبة بنطال بنطالي بنطلون بيبي بتلو بيوم بنظام بنقص بنصف دهّان فورًا فوراً بنطلونات وهادئة هادئة هادئين بناء بنية بنك بنكي بنكية بنت بنات بنزين بنفسجي بنى هذا هذه هذان هاتان هؤلاء هنا وهنا هكذا هنالك وهناك هذي هناك هاتف وهاتف هاتفي هاتفك هواتف وهواتف همبرغر هامبرغر هادئين هادئون هاتفه هاتفها هاتفهم هاتفين هاتفية هدية وهبة هدايا هدوء وهدوء هادئ هادية هادئة
هامة هام هامش هوية هويات هيئة هيئات هيكل هياكل هدف أهداف هجوم هجرة هطول هبوط هرم هرمي
بيان بيانات بيانك بيضة بيض بيضاء بيرة بيانو بيئة بيئي بيئية بيورو بيتزا بيسك بينما
حيوان حيوانات بتوقيت بتقديم بتصوير بتدريب بتأخير بتأجيل بتحديد بتجديد بتطبيق بتفعيل بتصنيف بتصريح بتخفيض
بتكلفة بتوفير بتعليم بتعويض بتقليص بتقارير بتقرير بترجمة بتراكيب بتركيب بتجربة بتجارب بتذكرة
بتسليم بتسعين بتسعة بتلاتة بتمانية بتلاتين بتمانتاشر بتقد بتحديث بتجهيز بتجميع بتشكيل بتغطية
بتخزين بتحويل بتسجيل بتصرف بتعامل بتعبير بتحليل بتقييم بتخطيط بتطوير بتقليل بتوسيع بتقدير
بتأمين بتوزيع بتدريس بتصنيع بتبسيط بتعميم بتوصيل بتسويق بتحضير بتغليف
هدفي هدفك هدفه هدفنا هدفهم أهداف هواء هوائي هواية هوايتك هوايتي هواة هيكل هياكل هندسة هندسي
هليون هامستر هامبرجر هانوفر هايكي هايكنج هيو هوفمان هورست هريس هارد حياة حياته حياتك حياتها
حياتي حيوي حيوية حيادية بيولوجي بيومترية بيولي بياض بياتة بيجاما بيكنج بيطري بيطرية
بيروقراطية بيضة بيوض بيته بيتنا بيتها بيتهم بيوت هوايات هيمنة هيكلية هيمنة هاتفيًا بيتهوفن بتاء بترخيص هامبورج هامبورغ هدوءها هاتفهم هيلمان بيتك هيو هيئة
""".split())
ALLOW_ANY = {"بنها", "بنقاط", "حتسب", "بنفي", "فنضيف", "بنون", "هاء", "بنعم", "بنقل", "بينه", "هيا", "وبيئية", "ويعني", "بنجاح", "وهانا", "وهادئ", "وبيروقراطية", "وبيانات", "وبناء", "حتفظ", "بيرج", "وبترا", "بيورو", "بترا", "وهما", "بيلو", "بترك", "بيعي", "بنطالين", "هواة", "وهواة", "حاجة", "دهّان", "فوراً", "فورا", "عادي", "ودي", "بنزل", "بنسل", "بنشاط", "بنفسه", "بيتي", "بيقف", "بيكم", "بيوز", "هاتين", "هسج", "بنتيجتك", "بنطلونين", "وبنطلونين", "بياناتك", "بياناتي", "بياناته", "بياناتها", "بياناتهم", "بياناتنا", "بيروقراطي", "بيروقراطيًا", "بيروقراطية", "بينهما", "بينهم", "بينكم", "بيننا", "بتعب", "بتعبه", "بتعبك"}
ARABIC = re.compile(r"[\u0621-\u064A]")


def arabic_strings(obj):
    if isinstance(obj, str):
        if ARABIC.search(obj):
            yield obj
    elif isinstance(obj, list):
        for v in obj:
            yield from arabic_strings(v)
    elif isinstance(obj, dict):
        for v in obj.values():
            yield from arabic_strings(v)


MSA_AFTER_DOUL = {"أخرى", "كثيرة", "مختلفة", "عربية", "أوروبية", "أجنبية", "العالم", "أعضاء"}
MSA_BEFORE_NADIF = {"مع", "لا", "ف", "ثم", "أن", "و", "نحن"}
CAR_AFTER = {"جديدة", "قديمة", "كبيرة", "صغيرة", "تانية", "واحدة", "سريعة", "غالية", "رخيصة", "جميلة"}
AMBIGUOUS = {"فيه", "دول", "نضيف", "يعني", "عربية"}


def msa_use(text, m):
    """True when the hit is the ordinary MSA word, not Egyptian usage of the same letters."""
    w = m.group(0)
    if len(w) > 2 and w[0] in "وف" and w[1:] in AMBIGUOUS:
        w = w[1:]
    if w not in AMBIGUOUS:
        return False
    before = text[: m.start()].rstrip()
    after = text[m.end():].lstrip()
    prev_word = re.search(r"([\u0621-\u064A]+)$", before)
    prev_word = prev_word.group(1) if prev_word else ""
    next_word = re.match(r"([\u0621-\u064A]+)", after)
    next_word = next_word.group(1) if next_word else ""
    if w == "فيه":
        # MSA: pronoun «in it» attached to a preceding noun. Egyptian existential has no host.
        return bool(prev_word) or bool(re.search(r"[A-Za-z0-9]$", before))
    if w == "دول":
        return next_word in MSA_AFTER_DOUL or prev_word in {"من", "بين", "تجارب", "مدن"}
    if w == "نضيف":
        return prev_word in MSA_BEFORE_NADIF or bool(re.match(r"[A-Za-z-]", after))
    if w == "يعني":
        return bool(prev_word) or bool(re.search(r"[A-Za-z]$", before))
    if w == "عربية":
        return next_word not in CAR_AFTER
    return False


def main():
    quiet = "--quiet" in sys.argv
    findings = []
    paths = (
        sorted(glob.glob("lib/**/*.ts", recursive=True))
        + sorted(glob.glob("app/**/*.tsx", recursive=True))
        + sorted(glob.glob("app/**/*.ts", recursive=True))
    )
    for path in paths:
        try:
            lines = open(path, encoding="utf-8").read().splitlines()
        except OSError:
            continue
        for no, line in enumerate(lines, 1):
            stripped = line.strip().rstrip(",")
            if stripped.startswith('{"id"'):
                try:
                    payload = json.loads(stripped)
                except ValueError:
                    payload = stripped
            else:
                payload = stripped
            for text in arabic_strings(payload):
                for pattern, kind in (
                    (WORDS, "word"),
                    (EGY_VERB, "verb"),
                    (THIS_FEM, "grammar"),
                    (DOUBLE_AL, "grammar"),
                ):
                    m = pattern.search(text)
                    if not m:
                        continue
                    if kind == "verb" and m.group(0) in VERB_ALLOW:
                        continue
                    if m.group(0) in ALLOW_ANY:
                        continue
                    if kind == "word" and msa_use(text, m):
                        continue
                    findings.append((path, no, kind, m.group(0), text[:120]))
                    break
    for path, no, kind, hit, text in findings:
        if not quiet:
            print(f"{path}:{no} [{kind}] {hit!r} :: {text}")
    print(f"{len(findings)} findings")
    return 1 if findings else 0


if __name__ == "__main__":
    sys.exit(main())
