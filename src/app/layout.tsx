import type { Metadata, Viewport } from 'next';
import { Archivo, Fraunces, IBM_Plex_Mono } from 'next/font/google';

import './globals.css';

import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SkipLink } from '@/components/layout/SkipLink';
import { themeScript } from '@/components/layout/ThemeToggle';
import { site } from '@/content/site';
import { defaultLocale, localeMeta } from '@/lib/i18n/config';
import { brandTitleTemplate, organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import { siteUrl } from '@/lib/utils';

/**
 * Displayové písmo. Osa WONK dává patkám ostrou, mírně nepravidelnou kresbu,
 * osa opsz mění kontrast podle velikosti — u displaye je proto řezanější
 * než u podnadpisů. Osu SOFT nepoužíváme (všude 0), a tak ji nestahujeme.
 *
 * `preload: false` je záměr: variabilní Fraunces váží v obou podmnožinách
 * přes 200 kB a jeho přednačtení odsouvalo vykreslení textu v perexu —
 * LCP prvku domovské stránky — o víc než dvě sekundy. Nadpisy se do doby
 * načtení sázejí náhradní patkovou kresbou, kterou `next/font` metricky
 * dorovnává, takže výměna neposouvá layout (CLS zůstává 0).
 */
const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  axes: ['WONK', 'opsz'],
  display: 'swap',
  variable: '--font-fraunces',
  preload: false,
});

/** Textové písmo. Nese většinu obsahu včetně LCP prvku — přednačítá se. */
const archivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-archivo',
  preload: true,
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-plex-mono',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: brandTitleTemplate,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  formatDetection: { telephone: false, address: false, email: false },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: localeMeta[defaultLocale].ogLocale,
    siteName: `${site.name} — ${site.tagline}`,
    url: siteUrl(),
  },
  twitter: { card: 'summary_large_image' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#efeae0' },
    { media: '(prefers-color-scheme: dark)', color: '#15120f' },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={localeMeta[defaultLocale].htmlLang}
      className={`${fraunces.variable} ${archivo.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Motiv se musí nastavit před prvním paintem, jinak blikne. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
      </head>
      <body className="grain antialiased">
        <SkipLink />
        <SiteHeader />
        <main id="obsah" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
