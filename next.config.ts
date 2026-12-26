import type { NextConfig } from "next";

// Vercel builds keep the Next 16 caching features. The Cloudflare build (CF_BUILD=1)
// turns them off: the OpenNext worker hangs on workerd with them on, and the pages
// render fine without them.
const cfBuild = process.env.CF_BUILD === "1";

// Baseline protection for every response. The site frames nothing, is framed by
// nothing, and only ever needs the microphone on its own pages.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://vitals.vercel-insights.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

// Baseline protection for every response. The site frames nothing, is framed by
// nothing, and only ever needs the microphone on its own pages.
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "microphone=(self), camera=(), geolocation=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy", value: csp },
];

// Old lesson links stay alive, but they open the chapter that now owns the
// lesson: one lesson, one page, one set of numbers. Generated from the lesson
// and chapter data, so a renamed chapter cannot leave a dead link behind.
const ALT_ZU_KAPITEL: [string, string][] = [
    ["a1-00-alphabet-nachsprechen-zahlen", "a1-01-guten-tag"],
    ["a1-01-begruessung-und-person", "a1-01-guten-tag"],
    ["a1-02-familie-und-menschen", "a1-02-freunde-kollegen-und-ich"],
    ["a1-03-wohnen", "a1-09-meine-wohnung"],
    ["a1-04-essen-und-trinken", "a1-04-guten-appetit"],
    ["a1-05-einkaufen", "a1-11-die-jacke-gefaellt-mir"],
    ["a1-06-arbeit-und-beruf", "a1-07-arbeitsalltag"],
    ["a1-07-schule-und-kurs", "a1-10-studium-und-beruf"],
    ["a1-08-aemter-und-papiere", "a1-03-in-hamburg"],
    ["a1-09-reisen-und-verkehr", "a1-12-ab-in-den-urlaub"],
    ["a1-10-gesundheit-und-koerper", "a1-08-fit-und-gesund"],
    ["a1-11-zeit-und-tagesablauf", "a1-05-alltag-und-familie"],
    ["a1-12-freizeit-und-hobby", "a1-06-zeit-mit-freunden"],
    ["a1-13-kleidung", "a1-11-die-jacke-gefaellt-mir"],
    ["a1-14-wetter-und-jahreszeiten", "a1-12-ab-in-den-urlaub"],
    ["a1-15-stadt-und-wege", "a1-03-in-hamburg"],
    ["a1-16-telefon-und-medien", "a1-06-zeit-mit-freunden"],
    ["a1-17-geld-und-bank", "a1-11-die-jacke-gefaellt-mir"],
    ["a1-18-restaurant-und-café", "a1-04-guten-appetit"],
    ["a1-19-feste-und-einladungen", "a1-05-alltag-und-familie"],
    ["a1-20-verben-und-funktionswoerter", "a1-12-ab-in-den-urlaub"],
    ["a2-01-arbeit-und-beruf", "a2-02-nach-der-schulzeit"],
    ["a2-02-wohnen-und-miete", "a2-10-zusammen-leben"],
    ["a2-03-gesundheit", "a2-09-sportlich-sportlich"],
    ["a2-04-schule-und-kurse", "a2-02-nach-der-schulzeit"],
    ["a2-05-aemter-und-papiere", "a2-08-gelernt-ist-gelernt"],
    ["a2-06-einkaufen-und-service", "a2-05-leben-in-der-stadt"],
    ["a2-07-reisen", "a2-07-ganz-schoen-mobil"],
    ["a2-08-verkehr", "a2-05-leben-in-der-stadt"],
    ["a2-09-geld-und-bank", "a2-06-arbeitswelten"],
    ["a2-10-telefon-und-internet", "a2-03-immer-online"],
    ["a2-11-essen-und-restaurant", "a2-12-gute-unterhaltung"],
    ["a2-12-familie-und-beziehungen", "a2-04-grosse-und-kleine-gefuehle"],
    ["a2-13-zeit-und-termine", "a2-11-wie-die-zeit-vergeht"],
    ["a2-14-wetter", "a2-05-leben-in-der-stadt"],
    ["a2-15-freizeit", "a2-01-und-was-machst-du"],
    ["a2-16-stadt", "a2-05-leben-in-der-stadt"],
    ["a2-17-koerper-und-alltag", "a2-09-sportlich-sportlich"],
    ["a2-18-gefuehle-und-adjektive", "a2-04-grosse-und-kleine-gefuehle"],
    ["a2-19-verben-im-alltag", "a2-06-arbeitswelten"],
    ["a2-20-funktionswoerter", "a2-06-arbeitswelten"],
    ["b1-01-arbeit-und-beruf", "b1-03-veraenderungen"],
    ["b1-02-nachrichten-und-politik", "b1-12-geld-regiert-die-welt"],
    ["b1-03-medien-und-umwelt", "b1-05-umweltfreundlich"],
    ["b1-04-vereine-und-engagement", "b1-10-miteinander"],
    ["b1-05-gesundheit-und-stress", "b1-03-veraenderungen"],
    ["b1-06-studium-und-ausbildung", "b1-06-blick-nach-vorn"],
    ["b1-07-wohnen-und-anzeigen", "b1-11-stadt-land-fluss"],
    ["b1-08-reisen-und-ausfluege", "b1-01-gute-reise"],
    ["b1-09-einkaufen-und-preise", "b1-02-das-ist-ja-praktisch"],
    ["b1-10-computer-und-technik", "b1-02-das-ist-ja-praktisch"],
    ["b1-11-kultur-und-veranstaltungen", "b1-09-kunststuecke"],
    ["b1-12-feste-und-formalitaeten", "b1-12-geld-regiert-die-welt"],
    ["b1-13-beziehungen-und-gefuehle", "b1-07-zwischenmenschliches"],
    ["b1-14-aemter-und-aufenthalt", "b1-12-geld-regiert-die-welt"],
    ["b1-15-zeit-und-termine", "b1-04-arbeitswelt"],
    ["b1-16-essen-und-kochen", "b1-08-rund-um-koerper-und-geist"],
    ["b1-17-hobbys-und-sport", "b1-08-rund-um-koerper-und-geist"],
    ["b1-18-geld-und-rechnungen", "b1-12-geld-regiert-die-welt"],
    ["b1-19-natur-und-wuensche", "b1-11-stadt-land-fluss"],
    ["b1-20-land-und-gesellschaft", "b1-11-stadt-land-fluss"],
    ["b2-01-arbeit-und-beruf-1", "b2-01-heimat-ist"],
    ["b2-02-sprich-mit-mir-1", "b2-01-heimat-ist"],
    ["b2-03-sprich-mit-mir-1", "b2-08-das-macht-e-geschichte"],
    ["b2-04-sprich-mit-mir-2", "b2-08-das-macht-e-geschichte"],
    ["b2-05-arbeit-ist-das-halbe-leben-1", "b2-03-arbeit-ist-das-halbe-leben"],
    ["b2-06-zusammen-leben-1", "b2-02-sprich-mit-mir"],
    ["b2-07-zusammen-leben-2", "b2-09-mit-viel-gefuehl"],
    ["b2-08-wer-wissen-schafft-1", "b2-09-mit-viel-gefuehl"],
    ["b2-09-wer-wissen-schafft-2", "b2-07-kulturwelten"],
    ["b2-10-fit-fuer-1", "b2-07-kulturwelten"],
    ["b2-11-fit-fuer-2", "b2-05-wer-wissen-schafft-macht-wissenschaft"],
    ["b2-12-kulturwelten-1", "b2-05-wer-wissen-schafft-macht-wissenschaft"],
    ["b2-13-kulturwelten-2", "b2-04-zusammen-leben"],
    ["b2-14-das-macht-geschichte-1", "b2-09-mit-viel-gefuehl"],
    ["b2-15-das-macht-geschichte-2", "b2-06-fit-fuer"],
    ["b2-16-mit-viel-gefuehl-1", "b2-06-fit-fuer"],
    ["b2-17-mit-viel-gefuehl-2", "b2-04-zusammen-leben"],
    ["b2-18-ein-blick-in-die-zukunft-1", "b2-10-ein-blick-in-die-zukunft"],
    ["b2-19-ein-blick-in-die-zukunft-2", "b2-10-ein-blick-in-die-zukunft"],
    ["b2-20-ein-blick-in-die-zukunft-3", "b2-10-ein-blick-in-die-zukunft"],
];

const nextConfig: NextConfig = {
  /* The dev overlay badge is not part of the site: screenshots and reviews
     should show the page as a visitor sees it. Dev only; builds ignore it. */
  devIndicators: false,
  // الشيت بيتحط جوه الـHTML بدل ملف خارجي: أول رسم مبقاش مستني رحلة شبكة
  experimental: { inlineCss: true },
  cacheComponents: !cfBuild,
  partialPrefetching: !cfBuild,
  async redirects() {
    return ALT_ZU_KAPITEL.map(([alt, kapitel]) => ({
      source: `/kurs/${alt}`,
      destination: `/kurs/${kapitel}`,
      permanent: true,
    }));
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
