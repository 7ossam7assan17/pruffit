import type { Metadata } from "next";
import Link from "next/link";

const BASE = "https://pruffit.vercel.app";

const TITLE = "عن المنصة — بروفيت PrüFit: تعلّم الألماني وامتحان جوته";
const DESCRIPTION =
  "بروفيت PrüFit (وتُكتب PrufFit وبروفت) منصة عربية لتعلّم الألماني من A1 إلى C1: دروس مرتبة، كلمات بصوتها، حوارات، تمارين وامتحانات مستوى، وتدريب على أقسام امتحان جوته الأربعة بشرح عربي.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${BASE}/about` },
  keywords: [
    "بروفيت",
    "بروفت",
    "PrüFit",
    "PrufFit",
    "منصة تعلم الألماني",
    "منصة الألماني",
    "تعلم الألمانية",
    "Deutsch lernen",
    "امتحان جوته",
    "Goethe",
    "Goethe-Zertifikat",
    "A1",
    "A2",
    "B1",
    "B2",
    "C1",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE}/about`,
    type: "article",
  },
};

// Entity markup for the platform itself, so a search engine reads the three
// spellings of the name as one thing: the Arabic بروفيت, the way many people
// type it بروفت, and the Latin PrüFit without the umlaut.
const ORGANISATION = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "PrüFit",
  alternateName: ["بروفيت", "بروفت", "PrufFit"],
  url: BASE,
  description:
    "منصة عربية لتعلّم اللغة الألمانية من A1 إلى C1 والتحضير لامتحان جوته بشرح عربي.",
  email: "hossam.h.abdullah@gmail.com",
  telephone: "+201027806877",
  areaServed: "EG",
};

export default function AboutPage() {
  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-10 leading-8 text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANISATION) }}
      />
      <h1 className="text-2xl font-bold">عن المنصة</h1>
      <p className="mt-2 text-sm text-[var(--ink-soft)]">آخر تحديث: ٢ يناير ٢٠٢٧</p>

      <p className="mt-4">
        بروفيت (PrüFit) منصة عربية لتعلّم اللغة الألمانية والتحضير لامتحان جوته، من مستوى A1
        حتى C1. هذه الصفحة تشرح ما تجده فيها، ولمن هي، وكيف تبدأ.
      </p>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">ما هي بروفيت؟</h2>
        <p className="mt-2">
          بروفيت منصة تعليمية عربية مستقلة لتعلّم اللغة الألمانية. تبدأ من الحروف والأصوات
          والتحيات في المستوى A1، وتنتهي عند نصوص ومناقشات مستوى C1. الاسم مأخوذ من كلمتين
          ألمانيتين: <span dir="ltr">Prüfung</span> أي الامتحان، و<span dir="ltr">fit</span> أي
          جاهز، فيكون المعنى «جاهز للامتحان».
        </p>
        <p className="mt-2">
          يُكتب الاسم بالعربية «بروفيت»، ويبحث عنه كثير من الدارسين باسم «بروفت»، وباللاتينية
          <span dir="ltr"> PrüFit </span> وأحيانًا <span dir="ltr">PrufFit</span>. الصيغ الثلاث
          تعني المنصة نفسها.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">لمن هذه المنصة؟</h2>
        <ul className="mt-3 list-disc space-y-2 pr-6">
          <li>لمن يبدأ من الصفر ولا يعرف من أين يبدأ، ويريد طريقًا مرتبًا من أول حرف.</li>
          <li>لمن يدرس بالفعل ويريد أن يفهم القواعد بالعربي بدل الشرح بالألمانية.</li>
          <li>لمن عنده موعد امتحان جوته ويحتاج تدريبًا على شكل الامتحان وأسئلته.</li>
          <li>لمن يريد أن يعرف مستواه الحقيقي قبل أن يدفع رسوم الامتحان.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">ماذا يوجد داخل المنصة؟</h2>
        <ul className="mt-3 list-disc space-y-2 pr-6">
          <li>مسار دروس من A1 إلى C1، كل مستوى مقسوم إلى فصول مرتبة، وكل فصل فيه كلمات وحوار وقواعد وتمارين.</li>
          <li>كل كلمة لها نطق مسموع وترجمة عربية، ومعظمها له صورة.</li>
          <li>حوارات مترجمة، يمكن سماعها كاملة ثم سماع كل سطر وحده.</li>
          <li>خريطة قواعد تجمع قواعد المستويات في صفحة واحدة.</li>
          <li>تمارين وامتحانات مستوى، بتصحيح فوري وشرح لكل إجابة.</li>
          <li>
            تدريب على أقسام امتحان جوته الأربعة: القراءة (<span dir="ltr">Lesen</span>)،
            الاستماع (<span dir="ltr">Hören</span>)، الكتابة (<span dir="ltr">Schreiben</span>)،
            والمحادثة (<span dir="ltr">Sprechen</span>).
          </li>
          <li>تصحيح موضوعات الكتابة بالعربي وفق معايير التقييم، مع بيان الأخطاء وإعادة صياغة تناسب مستواك.</li>
          <li>خطة يومية تُحسب من مستواك ومن الوقت الذي تستطيع الدراسة فيه كل يوم، أو من تاريخ امتحانك.</li>
          <li>أدوات مساعدة: قاموس ألماني عربي، بطاقات كلمات للمراجعة، دفتر أخطاء، ومكتبة جمل جاهزة.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">المستويات</h2>
        <ul className="mt-3 list-disc space-y-2 pr-6">
          <li>
            <span dir="ltr">A1</span> — البداية: الحروف والأصوات، التحيات، التعريف بالنفس، الأرقام، والأسرة.
          </li>
          <li>
            <span dir="ltr">A2</span> — الحياة اليومية: التسوق، السكن، المواعيد، والحديث عن الماضي.
          </li>
          <li>
            <span dir="ltr">B1</span> — الاستقلال في اللغة: العمل، السفر، الرسائل، والتعبير عن الرأي.
          </li>
          <li>
            <span dir="ltr">B2</span> — لغة الدراسة والعمل: نصوص أطول، مناقشة، وكتابة منظمة.
          </li>
          <li>
            <span dir="ltr">C1</span> — الإتقان: نصوص صحفية وأدبية، أسلوب أدق، ومناقشة موضوعات مركبة.
          </li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">هل المنصة تابعة لمعهد جوته؟</h2>
        <p className="mt-2">
          لا. بروفيت منصة مستقلة، وليست تابعة لمعهد جوته ولا معتمدة منه. النصوص والتمارين
          مكتوبة على نمط الامتحان، وليست نسخًا من امتحانات رسمية، والدرجات التي تعطيها المنصة
          تقدير للتدريب وليست درجة رسمية.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">كيف تبدأ؟</h2>
        <ol className="mt-3 list-decimal space-y-2 pr-6">
          <li>
            ابدأ بدروس المستوى A1 من <Link href="/kurs/stufe/a1" className="text-[var(--green)] underline">صفحة الدروس</Link>،
            والبداية مجانية.
          </li>
          <li>
            إن لم تكن تعرف مستواك، ابدأ بـ
            <Link href="/einstufung" className="text-[var(--green)] underline"> اختبار تحديد المستوى</Link>.
          </li>
          <li>ثم اختر خطتك، وستتغير الخطة كل يوم بحسب تقدمك.</li>
        </ol>
        <p className="mt-3">
          الأسعار والباقات في <Link href="/preise" className="text-[var(--green)] underline">صفحة الباقات</Link>،
          والحساب يُفتح بالبريد الإلكتروني.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">التواصل</h2>
        <p className="mt-2">
          لأي سؤال أو مشكلة:{" "}
          <a dir="ltr" href="mailto:hossam.h.abdullah@gmail.com" className="text-[var(--green)] underline">
            hossam.h.abdullah@gmail.com
          </a>{" "}
          أو{" "}
          <a dir="ltr" href="tel:+201027806877" className="text-[var(--green)] underline">
            01027806877
          </a>
          ، وهناك أيضًا <Link href="/support" className="text-[var(--green)] underline">صفحة الدعم</Link> داخل المنصة.
        </p>
      </section>
    </main>
  );
}
