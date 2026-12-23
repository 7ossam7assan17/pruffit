import type { Metadata, Viewport } from "next";
import { Cairo, Geist } from "next/font/google";
import "./globals.css";
import SiteFooter from "./components/SiteFooter";
import PageviewBeacon from "./components/PageviewBeacon";
import ThemeScript from "./components/ThemeScript";
import AppChrome from "./components/AppChrome";

// Latin text only. Not preloaded: the Arabic hero text is what paints first,
// so the Cairo file gets the bandwidth and this one arrives right after.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
  display: "swap",
});

// Arabic body font. Geist has no Arabic glyphs, so Arabic text falls back to Cairo.
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
  display: "swap",
});

// The preview card says what the platform is in one line: the exam, the four
// levels, and the three things a learner actually does here. No claim of any
// kind of official approval; the course order only follows the Klett book.
const siteDescription =
  "منصة عربية للتدريب على امتحان جوته من A1 إلى B2: تصحيح فوري لمواضيع Schreiben بالعربيةة، ونماذج Lesen تفاعلية، وخطة يومية على ٤٦ فصلًا من كتاب Netzwerk neu.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf9f4" },
    { media: "(prefers-color-scheme: dark)", color: "#16241e" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://pruffit.vercel.app"),
  title: {
    default: "PrüfFit — تدريب امتحان جوته B1 و B2",
    template: "%s | PrüfFit",
  },
  description: siteDescription,
  applicationName: "PrüfFit",
  keywords: ["جوته", "Goethe", "B1", "B2", "Schreiben", "Lesen", "امتحان ألماني"],
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: "https://pruffit.vercel.app",
    siteName: "PrüfFit",
    title: "PrüfFit — تدريب امتحان جوته B1 و B2",
    description: siteDescription,
    images: [
      {
        url: "/og-card.png",
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "PrüfFit — منصة تدريب لامتحان جوته B1 و B2",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PrüfFit — تدريب امتحان جوته B1 و B2",
    description: siteDescription,
    images: ["/og-card.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeScript />
        <AppChrome />
        {children}
        <SiteFooter />
        <PageviewBeacon />
      </body>
    </html>
  );
}
