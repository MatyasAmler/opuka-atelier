import type { Metadata } from 'next';

import { site } from '@/content/site';
import { defaultLocale, localeMeta } from '@/lib/i18n/config';
import { absoluteUrl, siteUrl } from '@/lib/utils';
import { truncate } from '@/lib/typography';

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Cesta k obrázku pro OG; výchozí je generovaný `opengraph-image`. */
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  authors?: string[];
  noIndex?: boolean;
};

/**
 * Jediné místo, kde se skládají metadata. Každá stránka volá `pageMeta`,
 * takže kanonická URL, OG i Twitter karta nemůžou nikde chybět.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  type = 'website',
  publishedTime,
  authors,
  noIndex,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const desc = truncate(description, 158);
  const images = image
    ? [{ url: absoluteUrl(image), width: 1200, height: 630, alt: title }]
    : undefined;

  return {
    title,
    description: desc,
    alternates: {
      canonical: url,
      languages: { [localeMeta[defaultLocale].htmlLang]: url },
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type,
      url,
      title,
      description: desc,
      siteName: `${site.name} — ${site.tagline}`,
      locale: localeMeta[defaultLocale].ogLocale,
      ...(images ? { images } : {}),
      ...(publishedTime ? { publishedTime } : {}),
      ...(authors ? { authors } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: desc,
      ...(images ? { images: images.map((i) => i.url) } : {}),
    },
  };
}

/** Titulek stránky bez opakování názvu značky — ten doplní template v layoutu. */
export const brandTitleTemplate = `%s — ${site.name}`;

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl()}/#organizace`,
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url: siteUrl(),
    email: site.contact.email,
    telephone: site.contact.phone,
    foundingDate: String(site.founded),
    vatID: site.dic,
    taxID: site.ico,
    knowsLanguage: ['cs'],
    areaServed: { '@type': 'Country', name: 'Česká republika' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.workshops[0].street,
      addressLocality: site.workshops[0].city,
      postalCode: site.workshops[0].zip,
      addressCountry: 'CZ',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.workshops[0].geo.lat,
      longitude: site.workshops[0].geo.lng,
    },
    sameAs: [site.social.instagram, site.social.linkedin],
    makesOffer: [
      'Restaurátorský průzkum',
      'Restaurování kamene',
      'Obnova historických omítek a štuku',
      'Kamenické práce a repliky',
      'Konzervace zdiva',
    ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl()}/#web`,
    url: siteUrl(),
    name: `${site.name} — ${site.tagline}`,
    inLanguage: 'cs-CZ',
    publisher: { '@id': `${siteUrl()}/#organizace` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  published: string;
  author: string;
  image: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    datePublished: input.published,
    dateModified: input.published,
    inLanguage: 'cs-CZ',
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(input.path) },
    author: { '@type': 'Person', name: input.author },
    publisher: { '@id': `${siteUrl()}/#organizace` },
    image: absoluteUrl(input.image),
  };
}

export function projectJsonLd(input: {
  title: string;
  description: string;
  path: string;
  year: number;
  location: string;
  image: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: input.title,
    description: input.description,
    dateCreated: String(input.year),
    inLanguage: 'cs-CZ',
    locationCreated: { '@type': 'Place', name: input.location },
    creator: { '@id': `${siteUrl()}/#organizace` },
    url: absoluteUrl(input.path),
    image: absoluteUrl(input.image),
  };
}

export function jobJsonLd(input: {
  title: string;
  description: string;
  path: string;
  workshop: string;
  employmentType: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: input.title,
    description: input.description,
    employmentType: input.employmentType,
    hiringOrganization: { '@id': `${siteUrl()}/#organizace` },
    jobLocation: {
      '@type': 'Place',
      address: { '@type': 'PostalAddress', addressLocality: input.workshop, addressCountry: 'CZ' },
    },
    directApply: true,
    url: absoluteUrl(input.path),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
