import type { MetadataRoute } from 'next';

import { absoluteUrl } from '@/lib/utils';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Filtrované ani stránkované varianty nezakazujeme. Zakázaná URL se
        // nestáhne, takže by robot nikdy neviděl kanonický odkaz na ní —
        // a duplicitu by vyřešil hůř, než ji řeší kanonická URL sama.
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: absoluteUrl('/'),
  };
}
