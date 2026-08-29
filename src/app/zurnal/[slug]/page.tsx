import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ReadingProgress } from '@/components/motion/ReadingProgress';
import { Reveal } from '@/components/motion/Reveal';
import { Breadcrumbs } from '@/components/ui/navigation';
import {
  ButtonLink,
  Legend,
  Note,
  PlateCaption,
  Section,
  T,
  Tag,
} from '@/components/ui/primitives';
import { articles, getArticle, sortedArticles } from '@/content/journal';
import type { Block } from '@/content/journal';
import { formatDate } from '@/lib/typography';
import { articleJsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { defaultLocale } from '@/lib/i18n/config';

const t = getDictionary(defaultLocale);

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article)
    return pageMeta({ title: 'Text nenalezen', description: '', path: '/zurnal', noIndex: true });

  return pageMeta({
    title: article.title,
    description: article.perex,
    path: `/zurnal/${article.slug}`,
    image: article.image.src,
    type: 'article',
    publishedTime: article.published,
    authors: [article.author],
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const others = sortedArticles()
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: 'Žurnál', path: '/zurnal' },
              { name: article.title, path: `/zurnal/${article.slug}` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              title: article.title,
              description: article.perex,
              path: `/zurnal/${article.slug}`,
              published: article.published,
              author: article.author,
              image: article.image.src,
            }),
          ),
        }}
      />

      <article>
        <Section className="!pb-s7">
          <Breadcrumbs
            items={[
              { name: 'Žurnál', href: '/zurnal' },
              { name: article.title, href: `/zurnal/${article.slug}` },
            ]}
            className="mb-s7"
          />

          <div className="grid-sheet items-end">
            <div className="col-legend lg:pb-s2">
              <Tag tone="accent">{article.category}</Tag>
            </div>
            <div className="col-main">
              <h1 className="heading-1 max-w-[20ch]">
                <T>{article.title}</T>
              </h1>
              <p className="lead mt-s5 max-w-[48ch]">
                <T>{article.perex}</T>
              </p>
            </div>
            <dl className="col-aside label-meta mt-s5 gap-s6 lg:gap-s3 lg:pb-s2 flex lg:mt-0 lg:flex-col">
              <div>
                <dt>{t.meta.published}</dt>
                <dd className="text-ink mt-s1">
                  <time dateTime={article.published}>{formatDate(article.published)}</time>
                </dd>
              </div>
              <div>
                <dt>{t.meta.author}</dt>
                <dd className="text-ink mt-s1">{article.author}</dd>
              </div>
              <div>
                <dt>{t.meta.readingTime}</dt>
                <dd className="text-ink mt-s1">
                  {article.readingMinutes} {t.meta.minutes}
                </dd>
              </div>
            </dl>
          </div>
        </Section>

        <div className="container-opuka">
          <Reveal as="figure" y={1}>
            <Image
              src={article.image}
              alt={article.imageAlt}
              placeholder="blur"
              priority
              sizes="(min-width: 1416px) 1272px, (min-width: 1024px) calc(100vw - 6rem), (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
              className="aspect-[16/9] w-full object-cover"
            />
            <PlateCaption>
              <T>{article.imageAlt}</T>
            </PlateCaption>
          </Reveal>
        </div>

        <Section className="!py-s9">
          <div className="grid-sheet items-start">
            <Legend label={article.category} className="col-legend lg:pt-s1 lg:sticky lg:top-32" />
            <div className="col-main prose-opuka">
              {article.body.map((block, index) => (
                <BlockView key={index} block={block} />
              ))}
            </div>
          </div>
        </Section>

        <Section className="!pt-0">
          <div className="border-rule grid-sheet pt-s7 items-end border-t">
            <Legend label="Máte dotaz?" className="col-legend lg:pb-s2" />
            <div className="col-main">
              <p className="heading-2 max-w-[24ch]">
                <T>
                  Tenhle text vznikl z dotazu v poptávce. Když máte další, zeptejte se — třeba z
                  toho bude článek.
                </T>
              </p>
              <div className="mt-s6">
                <ButtonLink href="/kontakt" withArrow>
                  Napsat nám
                </ButtonLink>
              </div>
            </div>
          </div>
        </Section>
      </article>

      <Section className="!pt-0">
        <h2 className="label-meta border-rule pb-s3 border-b">{t.misc.relatedArticles}</h2>
        <ul className="mt-s7 gap-s7 grid lg:grid-cols-3">
          {others.map((other) => (
            <li key={other.slug} className="group">
              <Link href={`/zurnal/${other.slug}`} className="gap-s3 flex flex-col">
                <div className="border-rule gap-s3 pb-s2 flex items-center border-b">
                  <Tag>{other.category}</Tag>
                  <span className="label-meta">{other.readingMinutes} min</span>
                </div>
                <h3 className="heading-3 group-hover:text-accent max-w-[24ch] transition-colors duration-[--d-base]">
                  <T>{other.title}</T>
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case 'h2':
      return (
        <h2>
          <T>{block.text}</T>
        </h2>
      );
    case 'p':
      return (
        <p>
          <T>{block.text}</T>
        </p>
      );
    case 'ul':
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>
              <T>{item}</T>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>
              <T>{item}</T>
            </li>
          ))}
        </ol>
      );
    case 'quote':
      return (
        <figure>
          <blockquote>
            <T>{`"${block.text}"`}</T>
          </blockquote>
          {block.cite && (
            <figcaption>
              <T>{block.cite}</T>
            </figcaption>
          )}
        </figure>
      );
    case 'note':
      return (
        <Note title={block.title}>
          <T>{block.text}</T>
        </Note>
      );
  }
}
