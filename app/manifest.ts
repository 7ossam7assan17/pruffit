import type { MetadataRoute } from "next";

// The installable-app card on a phone: same cream paper and deep green as the
// site, so the home-screen icon and the splash screen never flash the old look.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PrüfFit — تدريب امتحان جوته",
    short_name: "PrüfFit",
    description: "تدريب على امتحان جوته من A1 لـ B2 بالعربي: تصحيح Schreiben، ونماذج Lesen، وخطة يومية.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf9f4",
    theme_color: "#0f3d2e",
    lang: "ar",
    dir: "rtl",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
