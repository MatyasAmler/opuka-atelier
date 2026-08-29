import Image from 'next/image';
import Link from 'next/link';

import { Stagger } from '@/components/motion/Reveal';
import { Breadcrumbs, Pagination } from '@/components/ui/navigation';
import { Legend, Section, T, Tag } from '@/components/ui/primitives';
import { ARTICLES_PER_PAGE, sortedArticles } from '@/content/journal';
import type { Article } from '@/content/journal';
import { buildQuery, paginate, parsePage } from '@/lib/filters';
import { formatDate } from '@/lib/typography';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { cn } from '@/lib/utils';

const DESCRIPTION =
  'Odborné texty restaurátorského ateliéru OPUKA. Proč vápno a ne cement, co je restaurátorský průzkum, jak číst restaurátorskou zprávu a co skutečně pomáhá na zasolené omítky.';

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const rubrika = Array.isArray(params.rubrika) ? params.rubrika[0] : params.rubrika;
  const category = categories.find((c) => c === rubrika);
  const page = parsePage(params.strana);

  return pageMeta({
    title: category ? `Žurnál — ${category}` : page > 1 ? `Žurnál — strana ${page}` : 'Žurnál',
    description: DESCRIPTION,
    path: page > 1 && !category ? `/zurnal?strana=${page}` : '/zurnal',
    noIndex: Boolean(category),
  });
}

const categories = ['Technologie', 'Proces', 'Mýty', 'Z dílny'] as const;

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function JournalPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const rawCategory = Array.isArray(params.rubrika) ? params.rubrika[0] : params.rubrika;
  const category = categories.find((c) => c === rawCategory);

  const all = sortedArticles();
  const filtered = category ? all.filter((a) => a.category === category) : all;
  const page = paginate(filtered, parsePage(params.strana), ARTICLES_PER_PAGE);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Žurnál', path: '/zurnal' }])),
        }}
      />

      <Section className="!pb-s7">
        <Breadcrumbs items={[{ name: 'Žurnál', href: '/zurnal' }]} className="mb-s7" />

        <div className="grid-sheet items-end">
          <Legend n="ZU" label="Odborné texty" className="col-legend lg:pb-s2" />
          <div className="col-main">
            <h1 className="heading-1 max-w-[14ch]">Žurnál</h1>
            <p className="lead mt-s5 max-w-[50ch]">
              <T>
                Texty, které píšeme místo toho, abychom pořád dokola odpovídali na tytéž dotazy z
                poptávek. Bez marketingu, se jmény technologií a s čísly.
              </T>
            </p>
          </div>
        </div>

        <nav aria-label="Rubriky" className="border-rule mt-s8 pt-s4 border-t">
          <ul className="gap-x-s5 gap-y-s2 flex flex-wrap">
            <li>
              <Link
                href="/zurnal"
                aria-current={!category ? 'true' : undefined}
                className={cn('label-meta link-rule', category ? 'text-muted' : 'text-accent')}
              >
                Vše ({all.length})
              </Link>
            </li>
            {categories.map((item) => {
              const count = all.filter((a) => a.category === item).length;
              if (count === 0) return null;
              return (
                <li key={item}>
                  <Link
                    href={`/zurnal${buildQuery({ rubrika: item })}`}
                    aria-current={category === item ? 'true' : undefined}
                    className={cn(
                      'label-meta link-rule',
                      category === item ? 'text-accent' : 'text-muted',
                    )}
                  >
                    {item} ({count})
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Section>

      <Section as="div" className="!pt-0">
        <Stagger as="ul" className="border-rule border-t">
          {page.items.map((article, index) => (
            <li
              key={article.slug}
              className="border-rule hover:border-rule-strong group border-b transition-colors duration-[--d-base]"
            >
              <ArticleRow article={article} priority={index === 0} />
            </li>
          ))}
        </Stagger>

        <Pagination
          page={page}
          basePath="/zurnal"
          query={{ rubrika: category }}
          className="mt-s8"
        />
      </Section>
    </>
  );
}

function ArticleRow({ article, priority }: { article: Article; priority?: boolean }) {
  return (
    <article className="grid-sheet py-s6 relative items-start">
      <div className="col-legend">
        <p className="label-meta">
          <time dateTime={article.published}>{formatDate(article.published)}</time>
          <span className="mt-s1 block">
            {article.readingMinutes} min · {article.author}
          </span>
        </p>
      </div>

      <div className="col-main lg:col-span-5">
        <Tag tone="accent">{article.category}</Tag>
        <h2 className="heading-2 mt-s3 max-w-[22ch]">
          <Link
            href={`/zurnal/${article.slug}`}
            className="group-hover:text-accent transition-colors duration-[--d-base] after:absolute after:inset-0 after:content-['']"
          >
            <T>{article.title}</T>
          </Link>
        </h2>
        <p className="text-small text-muted mt-s3 max-w-[50ch]">
          <T>{article.perex}</T>
        </p>
      </div>

      <div className="mt-s5 col-span-full lg:col-start-9 lg:col-end-13 lg:mt-0">
        <Image
          src={article.image}
          alt={article.imageAlt}
          placeholder="blur"
          priority={priority}
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="aspect-[3/2] w-full object-cover transition-transform duration-[--d-slow] ease-[--e-out] group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    </article>
  );
}
