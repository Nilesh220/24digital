import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Bricolage_Grotesque, Inter_Tight } from 'next/font/google';
import ContactProvider from '@/components/contact/ContactProvider';
import Effects from '@/components/fx/Effects';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import QuickContact from '@/components/layout/QuickContact';
import CookieConsent from '@/components/layout/CookieConsent';
import Analytics from '@/components/layout/Analytics';
import { phones, services, site } from '@/lib/content';
import './globals.css';
import './sections.css';

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' });
const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    '24digital',
    'digital agency Mumbai',
    'app development Mumbai',
    'Flutter app development India',
    'web development Mumbai',
    'admin panel development',
    'cloud hosting Mumbai',
    'bulk SMS Mumbai',
    'email marketing India',
    'performance marketing agency',
    'Meta ads agency',
    'Google ads Mumbai',
    'college activations Mumbai',
    'branding agency India',
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image', title: `${site.name} — ${site.tagline}`, description: site.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/brand/24digital-app-icon-1024.png', sizes: '1024x1024', type: 'image/png' },
    ],
    apple: [{ url: '/brand/24digital-app-icon-1024.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#F4F1EA',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

// Both numbers are listed the same way — neither is the "main" one.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  email: site.email,
  logo: `${site.url}/brand/24digital-logo-primary.png`,
  image: `${site.url}/brand/24digital-og.png`,
  description: site.description,
  priceRange: '₹₹',
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: 'Maharashtra', addressCountry: 'IN' },
  areaServed: { '@type': 'Country', name: 'India' },
  telephone: phones.map((p) => p.tel),
  contactPoint: phones.map((p) => ({
    '@type': 'ContactPoint',
    telephone: p.tel,
    contactType: 'customer service',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi'],
  })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: '24digital services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, description: s.desc, url: `${site.url}/services/${s.slug}` },
    })),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${interTight.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Lets the CSS hide scroll-reveal elements before first paint (only when JS runs). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <ContactProvider>
          <a className="skip" href="#main">Skip to content</a>
          <div className="page">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
          <QuickContact />
          <CookieConsent />
          <Effects />
        </ContactProvider>
        <Analytics />
      </body>
    </html>
  );
}
