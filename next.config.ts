import type { NextConfig } from "next";

// Vercel builds keep the Next 16 caching features. The Cloudflare build (CF_BUILD=1)
// turns them off: the OpenNext worker hangs on workerd with them on, and the pages
// render fine without them.
const cfBuild = process.env.CF_BUILD === "1";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: !cfBuild,
  partialPrefetching: !cfBuild,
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
