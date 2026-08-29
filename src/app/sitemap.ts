import type { MetadataRoute } from 'next';

import { articles } from '@/content/journal';
import { legalDocs } from '@/content/legal';
import { projects } from '@/content/projects';
import { absoluteUrl } from '@/lib/utils';

/** Priorita odráží obchodní cíle z BRIEF.md, ne velikost stránky. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = (
    [
      { url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1 },
      { url: absoluteUrl('/realizace'), changeFrequency: 'monthly', priority: 0.9 },
      { url: absoluteUrl('/sluzby'), changeFrequency: 'yearly', priority: 0.9 },
      { url: absoluteUrl('/remeslo'), changeFrequency: 'yearly', priority: 0.8 },
      { url: absoluteUrl('/kontakt'), changeFrequency: 'yearly', priority: 0.8 },
      { url: absoluteUrl('/atelier'), changeFrequency: 'yearly', priority: 0.7 },
      { url: absoluteUrl('/lide'), changeFrequency: 'monthly', priority: 0.7 },
      { url: absoluteUrl('/zurnal'), changeFrequency: 'monthly', priority: 0.7 },
      { url: absoluteUrl('/kariera'), changeFrequency: 'monthly', priority: 0.6 },
    ] satisfies MetadataRoute.Sitemap
  ).map((entry) => ({ ...entry, lastModified: now }));

  const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
    url: absoluteUrl(`/realizace/${project.slug}`),
    lastModified: new Date(project.year, 11, 31),
    changeFrequency: 'yearly',
    priority: 0.7,
  }));

  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: absoluteUrl(`/zurnal/${article.slug}`),
    lastModified: new Date(article.published),
    changeFrequency: 'yearly',
    priority: 0.6,
  }));

  const legalPages: MetadataRoute.Sitemap = legalDocs.map((doc) => ({
    url: absoluteUrl(`/${doc.slug}`),
    lastModified: new Date(doc.updated),
    changeFrequency: 'yearly',
    priority: 0.2,
  }));

  return [...staticPages, ...projectPages, ...articlePages, ...legalPages];
}
