# نشر PrüfFit على Cloudflare

الريبو متجهّز للنشر على Cloudflare عن طريق OpenNext (`.open-next/worker.js` + أصول ثابتة).
فيرسل فاضل هو الأساس، والملفات دي زيادة عليه ومش بتأثر على بناء فيرسل.

## ليه Workers مش Pages
OpenNext بينشر Worker فيه الأصول الثابتة، وده المسار الرسمي لـ Next.js على Cloudflare.
`@cloudflare/next-on-pages` (اللي كان بينشر على Pages) مش بيدعم Next 16، وعشان كده مش مستخدم هنا.

## قبل أول نشر
1. `npm install`
2. `npx wrangler login`
3. الأسرار (مش في الريبو):
   - `npx wrangler secret put GEMINI_API_KEY`
4. المتغيرات العامة (بتتحط في `wrangler.jsonc` تحت `vars` أو في اللوحة):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## الأوامر
- بناء بس: `npm run cf:build` → الناتج في `.open-next/`
- تجربة محلية: `npm run cf:preview`
- نشر: `npm run cf:deploy`

## الدومين
بعد أول نشر: Workers & Pages → pruffit → Settings → Domains & Routes → Add custom domain.
الدومين الحالي على فيرسل يفضل شغال لحد ما التحويل يتم، والتحويل بيتم من DNS بس.

## فرق مهم عن فيرسل
بناء فيرسل بيشغّل `cacheComponents` و`partialPrefetching` بتوع Next 16، وبناء كلاودفلير بيقفلهم
(السكربتات بتحط `CF_BUILD=1`)، لأن الـWorker بيعلّق على workerd معاهم شغالين. الصفحات كلها بترجع
٢٠٠ من غيرهم — متشيّك محليًا على `/` و`/terms` و`/preise` و`/grader`.

## ملاحظات
- الملفات المتولدة (`.open-next/`, `.wrangler/`) مش بتتحفظ في الريبو.
- كل مسارات `/api/*` بقت شغالة على الـWorker؛ الاختبار الحقيقي بعد النشر إن تصحيح Schreiben بيرجع نتيجة فعلية.
