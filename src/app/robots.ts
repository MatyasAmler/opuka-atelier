import type { MetadataRoute } from 'next';

import { absoluteUrl } from '@/lib/utils';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Filtrované a stránkované varianty seznamu vedou na týž obsah —
        // kanonická URL je vždy základní cesta.
        disallow: ['/realizace?', '/zurnal?'],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: absoluteUrl('/'),
  };
}
