import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Outfit, Nunito_Sans, Caveat } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { chamber } from "@/lib/chamber";

// Friendly geometric sans for headings + UI labels — civic, confident, warm.
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

// Highly legible sans for body copy — shared across the Mio family of sites.
const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
});

// Hand-painted brush script — mirrors the chamber's real flyers. Accents only.
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  metadataBase: new URL(chamber.siteUrl),
  applicationName: chamber.name,
  appleWebApp: { title: chamber.shortName },
  openGraph: { siteName: chamber.name, type: "website" },
  title: "Chamber of Commerce for Oscoda County — Mio, Michigan",
  description:
    "The Chamber of Commerce for Oscoda County connects visitors, businesses, and neighbors in Mio, Michigan — home of the AuSable River, Kirtland's Warbler, ORV trails, and a whole lot of small-town heart. Connect. Support. Grow.",
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1D3A5C",
};

// reCAPTCHA v3 runs invisibly on every page once its key is set (.env.local).
// The contact form asks it for a token; lib/recaptcha.ts checks that token.
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${nunito.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navigation />
        <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
        <Footer />
        {RECAPTCHA_SITE_KEY ? (
          <Script src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`} strategy="afterInteractive" />
        ) : null}
      </body>
    </html>
  );
}
