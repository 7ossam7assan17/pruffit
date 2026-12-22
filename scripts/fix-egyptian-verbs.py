#!/usr/bin/env python3
"""Rewrite Egyptian present/future verb forms in Arabic strings to MSA.

Prefix rules cover the regular cases (بيحمي→يحمي، بتقلل→تقلل، هتوصل→ستوصل).
OVERRIDES holds the verbs the prefix alone gets wrong (hollow, defective,
first person). Only words the checker flags are touched.

Usage: python3 scripts/fix-egyptian-verbs.py [--dry-run] file.ts ...
"""
import importlib.util
import pathlib
import re
import sys

_spec = importlib.util.spec_from_file_location(
    "residue", pathlib.Path(__file__).with_name("check-fusha-residue.py")
)
_residue = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_residue)
ALLOW = _residue.VERB_ALLOW

PAT = re.compile(r"(?<![\u0621-\u064A])(?:و)?(بي|بت|بن|هي|هت|هن|هأ|ه|حي|حت)([\u0621-\u064A]{2,})(?![\u0621-\u064A])")

OVERRIDES = {
    "بياخد": "يأخذ", "بتاخد": "تأخذ", "هاخد": "سآخذ", "هأخذ": "سآخذ", "هناخد": "سنأخذ",
    "هتاخد": "ستأخذ", "هياخد": "سيأخذ", "بياخدش": "لا يأخذ", "بيجي": "يأتي", "بتيجي": "تأتي",
    "هتيجي": "ستأتي", "هييجي": "سيأتي", "بييجي": "يأتي", "بييجوا": "يأتون", "هيجي": "سيأتي",
    "هأجي": "سآتي", "هعمل": "سأفعل", "هنعمل": "سنفعل", "هعملها": "سأفعلها", "هقعد": "سأجلس",
    "هنقعد": "سنجلس", "هقضي": "سأقضي", "هقدم": "سأقدم", "هغيره": "سأغيره", "هشتري": "سأشتري",
    "هنشتري": "سنشتري", "هشارك": "سأشارك", "هساعدك": "سأساعدك", "هبعتلك": "سأرسل لك",
    "هبعت": "سأرسل", "هبدأ": "سأبدأ", "هنبدأ": "سنبدأ", "هبات": "سأبيت", "هنبات": "سنبيت",
    "هكون": "سأكون", "هفضل": "سأبقى", "هنفضل": "سنبقى", "هطلع": "سأصعد", "هنطلع": "سنصعد",
    "هنركب": "سنستقل", "هنكتب": "سنكتب", "هكتبها": "سأكتبها", "هخلص": "سأنتهي", "هحتاج": "سأحتاج",
    "هنحتاج": "سنحتاج", "هجرب": "سأجرب", "هستخدم": "سأستخدم", "هراجع": "سأراجع", "هنرجع": "سنعود",
    "هتكون": "ستكون", "هيبقى": "سيبقى", "هتبقى": "ستبقى", "هما": "هما", "هوا": "هو",
    "هايلة": "رائعة", "هدوم": "ملابس", "هدومه": "ملابسه", "هبة": "هبة", "هات": "أعطني",
    "هاتين": "هاتين", "هي": "هي", "حي": "حي", "حت": "حت", "بنستخدم": "نستخدم", "بنستخدمه": "نستخدمه", "بنستخدمها": "نستخدمها", "بنستخدمهم": "نستخدمها",
    "بنقول": "نقول", "بنحتاج": "نحتاج", "بنضيف": "نضيف", "بنجهز": "نجهز", "بنصحح": "نصحح",
    "بنروح": "نذهب", "بنشارك": "نشارك", "بنعبر": "نعبر", "بنوفر": "نوفر", "بنقرا": "نقرأ",
    "بنجيب": "نجلب", "بنأجر": "نستأجر", "بناكل": "نأكل", "بنطبع": "نطبع", "بنوصل": "نصل",
    "بنتكلم": "نتكلم", "بنشتري": "نشتري", "بنحمي": "نحمي", "بنحفظ": "نحفظ", "بننزل": "ننزل",
    "بنمشي": "نمشي", "بنشوف": "نرى", "بنقدم": "نقدم", "بندور": "نبحث", "بنزعق": "نصرخ",
    "بنتسوق": "نتسوق", "بنسافر": "نسافر", "بنكلم": "نكلم", "بننسى": "ننسى", "بنستغرق": "نستغرق",
    "بنركن": "نركن", "بننام": "ننام", "بنضايق": "نضايق", "بنباركلك": "نبارك لك", "بنطلع": "نُخرج",
    "بنجه": "نجه", "بنسج": "نسج", "بنفع": "نفع", "بنحم": "نحم", "بندو": "ندو",
    "بنوديك": "نأخذك", "بنتأكد": "نتأكد", "بنعرض": "نعرض", "بنسأل": "نسأل", "بياكل": "يأكل",
    "ياكل": "يأكل", "بيوف": "يوف", "بيتم": "يتم", "بنسجل": "نسجل", "بنجهّز": "نجهّز",
    "هوصل": "سأصل", "هادي": "هادئ", "هادية": "هادئة", "هاديين": "هادئين", "بيخلي": "يجعل", "بتخلي": "تجعل", "بيبقى": "يبقى", "بتاعه": "الخاص به", "بنعمل": "نعمل", "بنخطط": "نخطط", "بنطلب": "نطلب", "بنلعب": "نلعب", "بنشتري": "نشتري", "بنقعد": "نقعد", "بنفصل": "نفصل", "بناكل": "نأكل", "بنراجع": "نراجع", "بنلزق": "نلزق", "بنحط": "نضع", "بنقول": "نقول", "بنستخدم": "نستخدم", "بنحتاج": "نحتاج", "بنبدأ": "نبدأ", "هدومي": "ملابسي", "بتعب": "تتعب", "بيحم": "يحمي", "بيثب": "يثبت", "بيبي": "بيبي", "بينا": "بيننا", "بيها": "بها",
    "بيوم": "بيوم", "بيتي": "بيتي", "بتاع": "الخاص بـ",
}

FUTURE = {"هي": "سي", "هت": "ست", "هن": "سن", "هأ": "سأ", "ه": "س"}
PRESENT = {"بي": "ي", "بت": "ت", "حي": "ي", "حت": "ت"}


def to_msa(word):
    if word in OVERRIDES:
        return OVERRIDES[word]
    core = word[1:] if word.startswith("و") else word
    prefix = None
    for p in ("هي", "هت", "هن", "هأ", "بي", "بت", "بن", "حي", "حت", "ه"):
        if core.startswith(p) and len(core) - len(p) >= 3:
            prefix = p
            break
    if prefix is None:
        return None
    if prefix == "بن":
        return None
    rest = core[len(prefix):]
    table = FUTURE if prefix in FUTURE else PRESENT
    new = table[prefix] + rest
    if prefix == "هي" and rest.startswith("ي"):
        new = "س" + rest
    return ("و" if word.startswith("و") else "") + new


def main():
    dry = "--dry-run" in sys.argv
    files = [a for a in sys.argv[1:] if not a.startswith("--")]
    seen = {}
    for path in files:
        text = open(path, encoding="utf-8").read()
        out = []
        last = 0
        for m in PAT.finditer(text):
            word = m.group(0)
            if word in ALLOW or word.lstrip("و") in ALLOW:
                continue
            new = to_msa(word)
            if not new or new == word:
                continue
            seen.setdefault((word, new), 0)
            seen[(word, new)] += 1
            out.append(text[last:m.start()])
            out.append(new)
            last = m.end()
        out.append(text[last:])
        if not dry:
            open(path, "w", encoding="utf-8").write("".join(out))
    for (old, new), n in sorted(seen.items(), key=lambda kv: -kv[1]):
        print(f"{old} -> {new}  ({n})")
    print(f"{len(seen)} distinct, {sum(seen.values())} replacements")


if __name__ == "__main__":
    main()
