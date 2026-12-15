import type { NextConfig } from "next";

// Vercel builds keep the Next 16 caching features. The Cloudflare build (CF_BUILD=1)
// turns them off: the OpenNext worker hangs on workerd with them on, and the pages
// render fine without them.
const cfBuild = process.env.CF_BUILD === "1";

// Baseline protection for every response. The site frames nothing, is framed by
// nothing, and only ever needs the microphone on its own pages.
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "microphone=(self), camera=(), geolocation=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  /* config options here */
  // الشيت بيتحط جوه الـHTML بدل ملف خارجي: أول رسم مبقاش مستني رحلة شبكة
  experimental: { inlineCss: true },
  cacheComponents: !cfBuild,
  partialPrefetching: !cfBuild,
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
