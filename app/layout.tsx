import type { Metadata, Viewport } from "next";
import { Cairo, Geist } from "next/font/google";
import "./globals.css";
import SiteFooter from "./components/SiteFooter";
import PageviewBeacon from "./components/PageviewBeacon";
import ThemeScript from "./components/ThemeScript";
import AppChrome from "./components/AppChrome";
import ScrollToTop from "@/app/components/ScrollToTop";
import AudioFocus from "@/app/components/AudioFocus";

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

// The preview card says what the platform is in one line: the exam, the five
// levels, and the three things a learner actually does here. No claim of any
// kind of official approval; the course order only follows the Klett book.
const siteDescription =
  "بروفيت PrüFit (PrufFit · بروفت) منصة عربية لتعلم الألماني من A1 إلى C1: دروس مرتبة، كلمات بصوتها، تمارين وامتحانات مستوى، وتدريب على امتحان جوته Goethe بشرح عربي.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8f1" },
    { media: "(prefers-color-scheme: dark)", color: "#16241e" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://pruffit.vercel.app"),
  title: {
    default: "بروفيت PrüFit — منصة تعلم الألماني وامتحان جوته A1–C1",
    template: "%s | PrüFit",
  },
  description: siteDescription,
  applicationName: "PrüFit (بروفيت)",
  keywords: [
    "بروفيت",
    "بروفت",
    "PrüFit",
    "PrufFit",
    "منصة تعلم الألماني",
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
    "كورس ألماني",
  ],
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: "https://pruffit.vercel.app",
    siteName: "PrüFit",
    title: "بروفيت PrüFit — منصة تعلم الألماني وامتحان جوته A1–C1",
    description: siteDescription,
    images: [
      {
        url: "/og-card.png",
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "PrüFit — منصة تعلم الألماني من A1 إلى C1 مع تدريب على امتحان جوته",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "بروفيت PrüFit — منصة تعلم الألماني وامتحان جوته A1–C1",
    description: siteDescription,
    images: ["/og-card.png"],
  },
  robots: { index: true, follow: true },
  // Google Search Console ownership check for the whole site.
  verification: { google: "A_fNLElXJcHth3pkeJU9Bj57xFsYGKZesau7HAKiRHM" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      // The theme script sets data-theme on this element before React hydrates,
      // so the first frame is already in the right theme. React does not manage
      // that attribute, and the difference is the point.
      suppressHydrationWarning
      className={`${geistSans.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeScript />
        <AudioFocus />
        <AppChrome />
        <ScrollToTop />
        {children}
        <SiteFooter />
        <PageviewBeacon />
      </body>
    </html>
  );
}
