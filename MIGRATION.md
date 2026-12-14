# نقل PrüfFit من Vercel إلى Cloudflare — خطة جاهزة، مش منفّذة

القرار (14 ديسمبر 2026): **المنصة تفضل على Vercel دلوقتي**. النقل يتأجل لحد ما المنصة تخلص ويكون فيه بيع فعلي. الدومين `.com` مؤجل كمان.

سبب النقل مش تقني: باقة Vercel المجانية (Hobby) للاستخدام الشخصي أو غير التجاري فقط — القسم 4 من شروط الخدمة: "You shall only use the Services under a Hobby plan for your personal or non-commercial use." (https://vercel.com/legal/terms). أول ما يبدأ بيع اشتراكات، البقاء على Hobby مخالف.

البديل: **Cloudflare Workers + Workers Static Assets** عن طريق **OpenNext** (`@opennextjs/cloudflare`). خطة Workers المجانية مفيهاش شرط "غير تجاري".

---

## 1. القيود اللي لازم تتأكد منها قبل النقل

من https://developers.cloudflare.com/workers/platform/limits/ (خطة Workers Free):

| البند | الحد | الخطر عندنا |
| --- | --- | --- |
| الطلبات | 100,000 في اليوم (بترجع الساعة 12 بالليل UTC) | مقبول في البداية؛ لو زاد، الترقية مدفوعة |
| CPU time | **10 مللي ثانية** للطلب | أخطر بند. مسارات الذكاء الاصطناعي بتقضي وقتها مستنية الشبكة (مش CPU)، لكن تحويل WAV كبير لـbase64 وقراءة صور في `grade-photo` بيستهلكوا CPU حقيقي |
| الذاكرة | 128 ميجا | صورة امتحان مكتوب بخط اليد + base64 ممكن تقرّب من الحد |
| حجم الـWorker | **3 ميجا مضغوطة** (Free) / 10 ميجا (Paid) | Next.js + supabase-js قريبين من الحد. OpenNext نفسها بتحذر منه |
| Subrequests | 50 للطلب | مش مشكلة عندنا |

من https://opennext.js.org/cloudflare — حجم الـWorker المضغوط هو اللي بيتحسب.

لو أي بند من دول وقف في الطريق، البديل المجاني التاني هو Netlify (خطة مجانية مفيهاش منع تجاري)، ومش Vercel Pro.

---

## 2. شكل الريبو دلوقتي (اللي بيتنقل)

- Next.js 16 + React 19، App Router، كل الصفحات client components تقريبًا.
- **10 مسارات API**: `ask`, `dict`, `gespraech`, `grade`, `grade-photo`, `paymob`, `paymob/webhook`, `sprechen`, `sprechen-teil2`, `tts`.
- **Supabase** للداتابيز والـauth: الاتصال client-side بـ`@supabase/supabase-js` من `lib/supabase.ts`. مفيش SSR cookies ولا middleware بيعتمد على جلسة السيرفر — ده بيبسّط النقل كثير.
- **ملفات ثابتة**: `public/audio/hoeren/*.mp3` (31 ملف، ~12 ميجا) + `public/og.png` و`icon.svg`.
- **مفيش cron** ولا `vercel.json`. لا مهام مجدولة على السيرفر.

### استخدامات Node APIs (اللي محتاجة `nodejs_compat`)

| الملف | الاستخدام |
| --- | --- |
| `app/api/tts/route.ts` | `node:crypto` (sha256 لمفتاح الكاش) + `Buffer.alloc/concat/from` لبناء هيدر WAV |
| `app/api/paymob/webhook/route.ts` | `node:crypto` للتحقق من توقيع HMAC |
| `app/api/grade-photo/route.ts` | `arrayBuffer()` → base64 (Web API، مش Node) |
| `app/api/sprechen/route.ts`, `sprechen-teil2`, `gespraech` | `arrayBuffer()` → base64 (Web API) |

`nodejs_compat` بيغطي `node:crypto` و`Buffer` على Workers. مش محتاجين `fs` ولا `child_process` في أي مكان.

### المتغيرات المطلوبة

| المتغير | النوع | ملاحظة |
| --- | --- | --- |
| `GEMINI_API_KEY` | سر | `wrangler secret put` |
| `NEXT_PUBLIC_SUPABASE_URL` | عام | بيتحط وقت البناء (`vars` في wrangler أو `.env`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | عام | نفس الحكاية؛ القيمة موجودة كـfallback في `lib/supabase-config.ts` |
| `PAYMOB_API_KEY` | سر | مش مستخدم دلوقتي (stub) |
| `PAYMOB_ENABLED` | عام | `"false"` |
| `PAYMOB_HMAC_SECRET` | سر | للـwebhook لما يتفعّل |

المتغيرين `NEXT_PUBLIC_*` بيتحوّلوا وقت البناء، فتغييرهم بعد النشر مش بيسري من غير إعادة بناء.

---

## 3. خطوات النقل (بالترتيب، وقت التنفيذ)

1. **فرع منفصل**: `git checkout -b migrate/cloudflare`. مفيش لمس لـ`main` لحد ما كل حاجة تعدّي.
2. **إضافة OpenNext**:
   - `npm i -D @opennextjs/cloudflare wrangler`
   - `npx opennextjs-cloudflare build` يتأكد إن Next.js بيتبني.
3. **`wrangler.jsonc`**:
   - `compatibility_flags: ["nodejs_compat"]`
   - `compatibility_date` بتاريخ حديث
   - `assets.directory: ".open-next/assets"` لخدمة الملفات الثابتة (منها الـ31 mp3) من Workers Static Assets مش من الـWorker نفسه — دي اللي بتخرج الـ12 ميجا بره حد الـ3 ميجا.
   - `main: ".open-next/worker.js"`
4. **الأسرار**: `wrangler secret put GEMINI_API_KEY` (والـPaymob لاحقًا). المتغيرين العامّين في `vars`.
5. **مراجعة الكود اللي بيعتمد على حالة في الذاكرة**: حدود المعدل في `ask` و`dict` و`gespraech` و`tts` كلها `new Map()` في الذاكرة. على Workers الـisolate بيتغير، فالحد بيبقى أضعف. الحل: نقل العدّاد لجدول في Supabase (زي `tts_events` اللي اتعمل بالفعل) أو Cloudflare KV — وخد بالك KV المجاني **1,000 كتابة في اليوم**، فمش مناسب لحد معدل.
6. **الملفات الثابتة والـcache**: `Cache-Control` للملفات الصوتية موجود في `public` عن طريق Next؛ على Cloudflare يتظبط في `assets` config أو headers.
7. **النشر التجريبي**: `npx opennextjs-cloudflare deploy` على `workers.dev`، ومتغيرات البيئة مضبوطة.
8. **تحديث العناوين في الكود** بعد ما الدومين النهائي يتحدد:
   - `BASE` في `app/sitemap.ts`
   - `sitemap` في `app/robots.ts`
   - `metadataBase` في `app/layout.tsx`
   - **Supabase → Authentication → URL Configuration**: Site URL + Redirect URLs
9. **النقل النهائي**: تحويل الدومين، وسيب Vercel شغال أسبوع كخطة رجوع.

---

## 4. إزاي نتأكد إن كل حاجة شغالة بعد النقل

كل بند ده بيتنفذ على الرابط الجديد قبل ما الدومين يتحول:

- [ ] **١٨ صفحة** كلها 200 وعنوانها صح: `/`, `/pruefung`, `/lesen`, `/hoeren`, `/grader`, `/sprechen`, `/gespraech`, `/pruefer`, `/plan`, `/tagesaufgabe`, `/karten`, `/woerterbuch`, `/preise`, `/einloesen`, `/terms`, `/privacy`, `/login`, `/signup`.
- [ ] **`/robots.txt` و`/sitemap.xml`** بيرجعوا 200 وفيهم العنوان الجديد.
- [ ] **صوت الاستماع**: `curl -I /audio/hoeren/m2-b2-2.mp3` → 200 و`content-type: audio/mpeg`، والمشغّل بيشتغل على موبايل.
- [ ] **`POST /api/tts`** بنص قصير → 200 WAV؛ ونفس النص تاني → كاش (أسرع ومن غير طلب للمزوّد).
- [ ] **`POST /api/grade`** بموضوع كتابة → رد فيه تصحيح؛ والتأكد إن الـrate limit بيرد 429 لما يتعدى.
- [ ] **`POST /api/grade-photo`** بصورة → تصحيح (ده أخطر مسار على حد الـCPU والذاكرة).
- [ ] **`/api/sprechen` و`/api/sprechen-teil2` و`/api/gespraech`** بتسجيل صوتي قصير → رد.
- [ ] **تسجيل حساب جديد** → تأكيد الإيميل → دخول → `/karten` بتفتح.
- [ ] **تفعيل كود**: توليد كود من `/panel`، تفعيله من `/einloesen`، والتأكد إن الباقة ظهرت وإن الكود مايتفعّلش تاني.
- [ ] **`/panel`** بتفتح للمؤلف وبتعرض الأكواد والزيارات وعدّاد الصوت.
- [ ] **موبايل 390×844**: الرئيسية، الامتحان الكامل، التفعيل — سكرين شوت لكل واحدة.
- [ ] **قياس الـCPU**: من Cloudflare dashboard → Workers → Metrics، نتأكد إن المسارات التقيلة مش بتضرب الحد (10ms).
- [ ] **حجم الـWorker** بعد البناء أقل من 3 ميجا مضغوطة (`wrangler` بيطبعه).

---

## 5. حاجات مش هتتنقل زي ما هي

- **Vercel Analytics / Speed Insights** لو اتضافوا: مش موجودين على Cloudflare؛ البديل المجاني Workers Analytics أو عدّاد داخلي في Supabase (زي `pageviews` الموجود).
- **حدود المعدل في الذاكرة**: لازم تتحول لعداد مشترك (شوف خطوة 5).
- **الصور المولّدة على السيرفر (next/image)**: محتاجة ضبط `images` في OpenNext أو استخدام `unoptimized` — الصور عندنا قليلة (og + icon) فالموضوع بسيط.
