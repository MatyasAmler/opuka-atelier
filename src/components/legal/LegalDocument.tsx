import Link from 'next/link';

import { Breadcrumbs } from '@/components/ui/navigation';
import { Legend, Note, Section, T } from '@/components/ui/primitives';
import type { LegalDoc } from '@/content/legal';
import { legalDocs } from '@/content/legal';
import type { Block } from '@/content/journal';
import { formatDate } from '@/lib/typography';
import { cn } from '@/lib/utils';

/** Jednotné vysázení právních dokumentů. Obsah je v `src/content/legal.ts`. */
export function LegalDocument({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <Section className="!pb-s7">
        <Breadcrumbs items={[{ name: doc.title, href: `/${doc.slug}` }]} className="mb-s7" />

        <div className="grid-sheet items-end">
          <Legend n="PR" label="Právní dokument" className="col-legend lg:pb-s2" />
          <div className="col-main">
            <h1 className="heading-1 max-w-[18ch]">{doc.title}</h1>
            <p className="lead mt-s5 max-w-[48ch]">
              <T>{doc.perex}</T>
            </p>
          </div>
          <p className="col-aside label-meta mt-s4 lg:mt-0 lg:pb-s2">
            Aktualizováno
            <time dateTime={doc.updated} className="text-ink mt-s1 block">
              {formatDate(doc.updated)}
            </time>
          </p>
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="grid-sheet items-start">
          <nav
            aria-label="Právní dokumenty"
            className="col-legend border-rule border-t pt-s4 lg:sticky lg:top-32"
          >
            <ul className="flex flex-col gap-s2">
              {legalDocs.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/${item.slug}`}
                    aria-current={item.slug === doc.slug ? 'page' : undefined}
                    className={cn(
                      'label-meta link-rule',
                      item.slug === doc.slug ? 'text-accent' : 'text-muted',
                    )}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-main prose-opuka border-rule border-t pt-s4">
            {doc.body.map((block, index) => (
              <LegalBlock key={index} block={block} />
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}

function LegalBlock({ block }: { block: Block }) {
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
        <blockquote>
          <T>{block.text}</T>
        </blockquote>
      );
    case 'note':
      return (
        <Note title={block.title}>
          <T>{block.text}</T>
        </Note>
      );
  }
}
