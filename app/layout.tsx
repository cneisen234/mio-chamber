import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Outfit, Nunito_Sans, Caveat } from 'next/font/google';
import './globals.css';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { chamber } from '@/lib/chamber';
import { COLORS } from '@/lib/colors';
import { RECAPTCHA_SITE_KEY } from '@/lib/recaptcha-client';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });
const nunito = Nunito_Sans({ subsets: ['latin'], variable: '--font-nunito' });
const caveat = Caveat({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-caveat' });

const NAME = 'Oscoda County Chamber of Commerce';

export const metadata: Metadata = {
  metadataBase: new URL(chamber.siteUrl),
  applicationName: chamber.name,
  appleWebApp: { title: chamber.shortName },
  openGraph: { siteName: chamber.name, type: 'website' },
  title: { default: `${NAME} | Mio, Michigan`, template: `%s | ${NAME}` },
  description:
    "The Chamber of Commerce for Oscoda County connects visitors, businesses, and neighbors in Mio, Michigan — home of the AuSable River, Kirtland's Warbler, ORV trails, and a whole lot of small-town heart. Connect. Support. Grow.",
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: COLORS.navy };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${outfit.variable} ${nunito.variable} ${caveat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navigation />
        <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
        <Footer />
        {RECAPTCHA_SITE_KEY && <Script src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`} strategy="afterInteractive" />}
      </body>
    </html>
  );
}
