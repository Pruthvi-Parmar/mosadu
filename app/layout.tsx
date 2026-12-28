import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Gilda_Display, Outfit, Pinyon_Script, Tiro_Devanagari_Sanskrit } from "next/font/google";
import "./styles/base.css";
import "./styles/opening.css";
import "./styles/temple.css";
import "./styles/sections.css";
import "./styles/gateway.css";
import "./styles/celebrations.css";
import "./styles/finale.css";

const display = Gilda_Display({ weight: "400", subsets: ["latin"], variable: "--f-display", display: "swap" });
const script = Pinyon_Script({ weight: "400", subsets: ["latin"], variable: "--f-script", display: "swap" });
const sans = Outfit({ weight: ["300", "400", "500", "600"], subsets: ["latin"], variable: "--f-sans", display: "swap" });
const deva = Tiro_Devanagari_Sanskrit({ weight: "400", subsets: ["devanagari"], variable: "--f-deva", display: "swap", preload: false });
const serif = Cormorant_Garamond({ weight: ["500", "600"], style: ["italic"], subsets: ["latin"], variable: "--f-serif", display: "swap" });

const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://localhost:3001");

const title = "Mameru · Raj weds Hardi";
const description =
  "With love from the Mosal: the Chauhan family of Chapaldhara invites you to the Mameru celebrating the wedding of Raj & Hardi — February 2027, Navsari, Gujarat.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  alternates: { canonical: "/" },
  applicationName: "Mameru · Raj weds Hardi",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Mameru · Raj weds Hardi",
    title,
    description,
    locale: "en_IN",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Mameru invitation — Raj weds Hardi" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  robots: { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0e3326",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`is-sealed ${display.variable} ${script.variable} ${sans.variable} ${serif.variable} ${deva.variable}`}>
      <body>
        {children}
        <noscript>
          <style>{`.cover{display:none!important}.hero-paper{clip-path:none!important}.roller,.hero-reveal{opacity:1!important;visibility:visible!important}html.is-sealed,html.is-sealed body{overflow:auto!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
