import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, Noto_Sans_Bengali, Noto_Serif_Bengali } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Navbar } from "@/components/layout/Navbar";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { site } from "@/content/site";
import { buildStructuredData } from "@/lib/structured-data";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
  display: "swap",
});

// Bengali glyphs for the /bn page and the language switch. Not preloaded: the browser
// fetches them only when Bengali text is on the page (unicode-range).
const notoSansBn = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-noto-bn",
  display: "swap",
  preload: false,
});

const notoSerifBn = Noto_Serif_Bengali({
  subsets: ["bengali"],
  variable: "--font-noto-serif-bn",
  display: "swap",
  preload: false,
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const title = "Dr. Asif Iqbal — Joint Replacement & Arthroscopic Surgeon in Malda | DMR Mercy Hospital";
const description =
  "Dr. Md Asif Iqbal, MBBS (WBUHS), MS Orthopaedics (Delhi), is a Joint Replacement & Arthroscopic Surgeon in Malda, West Bengal — Consultant & Operating Surgeon at DMR Mercy Hospital. Knee & hip replacement, arthroscopy, fracture and spine care. OPD chambers in Malda Town, Samsi and Chanchal.";

export const metadata: Metadata = {
  generator: "G Way Agency — https://gwayagency.com",
  other: {
    designer: "G Way Agency — https://gwayagency.com",
    "web-developer": "G Way Agency (https://gwayagency.com)",
  },
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description,
  applicationName: site.name,
  authors: [{ name: site.fullName, url: site.url }],
  keywords: [
    "Dr. Asif Iqbal",
    "Dr Md Asif Iqbal",
    "orthopaedic surgeon Malda",
    "orthopaedic doctor Malda",
    "bone doctor Malda",
    "fracture treatment Malda",
    "arthroscopy Malda",
    "knee replacement Malda",
    "joint replacement surgeon West Bengal",
    "spine specialist Malda",
    "orthopaedic doctor Samsi",
    "orthopaedic doctor Chanchal",
    "ACL surgery",
    "MS Orthopaedics",
    "joint replacement surgeon Malda",
    "arthroscopic surgeon Malda",
    "DMR Mercy Hospital orthopaedic",
    "হাড়ের ডাক্তার মালদা",
  ],
  category: "health",
  alternates: { canonical: "/", languages: { "en-IN": "/", "bn-IN": "/bn", "x-default": "/" } },
  formatDetection: { telephone: true },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title,
    description,
    firstName: "Asif",
    lastName: "Iqbal",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f2eb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable} ${notoSansBn.variable} ${notoSerifBn.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-bone"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteChrome>
            <Navbar />
          </SiteChrome>
          <main id="main">{children}</main>
          <SiteChrome>
            <Footer />
            <MobileActionBar />
          </SiteChrome>
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildStructuredData()).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
