import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Jsonld } from '@/components/Jsonld';
import { BRAND, DESCRIPTION, EMAIL, PARENT_SITE, PHONE_TEL, SITE_URL, TITLE } from '@/lib/site';
import '@fontsource/fraunces/latin-500.css';
import '@fontsource/fraunces/latin-600.css';
import '@fontsource/fraunces/latin-500-italic.css';
import '@fontsource/work-sans/latin-400.css';
import '@fontsource/work-sans/latin-500.css';
import '@fontsource/work-sans/latin-600.css';
import '@fontsource/work-sans/latin-700.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: '%s | Openink Hub' },
  description: DESCRIPTION,
  applicationName: BRAND,
  alternates: { canonical: '/' },
  keywords: ['AI SEO', 'AEO', 'GEO', 'answer engine optimization', 'generative engine optimization', 'SEO platform', 'backlinks', 'guest posts', 'business profile links'],
  authors: [{ name: BRAND, url: PARENT_SITE }],
  creator: BRAND,
  publisher: BRAND,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: {
    type: 'website', url: SITE_URL, siteName: BRAND, locale: 'en_IN', title: TITLE, description: DESCRIPTION,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Openink Hub: AI SEO, AEO and GEO platform' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og.png'] },
  formatDetection: { telephone: true, email: true },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffffff' };

// Site-wide entities: who the business is (Organization) and what the site is (WebSite). Helps search and AI engines tie pages to one brand.
const ENTITIES = [
  {
    '@context': 'https://schema.org', '@type': 'Organization', '@id': `${SITE_URL}/#organization`,
    name: BRAND, url: SITE_URL, logo: `${SITE_URL}/logo.png`, email: EMAIL, telephone: PHONE_TEL,
    description: DESCRIPTION, parentOrganization: { '@type': 'Organization', name: BRAND, url: PARENT_SITE },
    founder: { '@type': 'Person', name: 'Harish Neotia' },
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', email: EMAIL, telephone: PHONE_TEL, availableLanguage: ['English', 'Hindi'] }],
  },
  { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: BRAND, inLanguage: 'en', publisher: { '@id': `${SITE_URL}/#organization` } },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to main content</a>
        {children}
        <Jsonld data={ENTITIES} />
      </body>
    </html>
  );
}
