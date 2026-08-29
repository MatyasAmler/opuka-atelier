import type { MetadataRoute } from 'next';

import { site } from '@/content/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.tagline}`,
    short_name: site.name,
    description: site.description,
    lang: 'cs',
    start_url: '/',
    display: 'standalone',
    background_color: '#efeae0',
    theme_color: '#efeae0',
    icons: [{ src: '/icon', sizes: '512x512', type: 'image/png' }],
  };
}
