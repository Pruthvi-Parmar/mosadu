import type { Metadata, Viewport } from "next";
import { Amita, Great_Vibes, Noto_Sans_Gujarati, Nunito } from "next/font/google";
import { meta } from "./content";
import "./reel.css";

const script = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--f-script", display: "swap" });
const sans = Nunito({ weight: ["300", "400", "600", "700", "800"], subsets: ["latin"], variable: "--f-sans", display: "swap" });
const gu = Noto_Sans_Gujarati({ weight: ["400", "500"], subsets: ["gujarati"], variable: "--f-gu", display: "swap" });
const deva = Amita({ weight: ["400", "700"], subsets: ["devanagari"], variable: "--f-deva", display: "swap" });

const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://localhost:3220");

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/" },
  applicationName: meta.title,
  openGraph: {
    type: "website",
    url: "/",
    siteName: meta.title,
    title: meta.title,
    description: meta.description,
    locale: "en_IN",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: meta.title }],
  },
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: ["/og.jpg"] },
  robots: { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f6efe2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`is-sealed ${script.variable} ${sans.variable} ${gu.variable} ${deva.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {children}
        <noscript>
          <style>{`html.is-sealed,html.is-sealed body{overflow:auto!important}.open-btn{display:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
