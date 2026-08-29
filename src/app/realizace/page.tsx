import Link from 'next/link';

import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectFilters } from '@/components/projects/ProjectFilters';
import { Breadcrumbs, Pagination } from '@/components/ui/navigation';
import { ButtonLink, Legend, Section, T } from '@/components/ui/primitives';
import { MONUMENT_TYPES, PROJECTS_PER_PAGE, TECHNOLOGIES, projects } from '@/content/projects';
import type { MonumentType, Technology } from '@/content/projects';
import { EMPTY_FILTER, filterProjects, isFilterActive, paginate, parsePage } from '@/lib/filters';
import type { ProjectFilter } from '@/lib/filters';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { defaultLocale } from '@/lib/i18n/config';

const t = getDictionary(defaultLocale);

const DESCRIPTION =
  'Dvanáct dokončených akcí ateliéru OPUKA — kostely, zámky, sousoší i hradní zdivo. Filtrovatelné podle typu památky, technologie a roku. U každé akce investor, rozsah, technologie a odpovědný restaurátor.';

/**
 * Metadata se řídí stavem výpisu:
 * stránka 2 a dál má vlastní titulek i kanonickou URL, aby se v indexu
 * nepřekrývala s první; filtrované pohledy jsou fasety — neindexují se,
 * ale odkazy z nich se sledují dál na detaily.
 */
export async function generateMetadata({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const filter = parseFilter(params);
  const active = isFilterActive(filter);
  const page = parsePage(params.strana);

  return pageMeta({
    title: page > 1 ? `Realizace — strana ${page}` : 'Realizace',
    description: DESCRIPTION,
    path: page > 1 ? `/realizace?strana=${page}` : '/realizace',
    noIndex: active,
  });
}

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

function parseFilter(params: Awaited<SearchParams>): ProjectFilter {
  const typ = first(params.typ);
  const technologie = first(params.technologie);
  const rok = Number.parseInt(first(params.rok) ?? '', 10);

  return {
    type: typ && typ in MONUMENT_TYPES ? (typ as MonumentType) : EMPTY_FILTER.type,
    technology:
      technologie && technologie in TECHNOLOGIES
        ? (technologie as Technology)
        : EMPTY_FILTER.technology,
    year: Number.isFinite(rok) ? rok : EMPTY_FILTER.year,
  };
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ProjectsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const filter = parseFilter(params);
  const active = isFilterActive(filter);

  const filtered = filterProjects(projects, filter).sort((a, b) => b.year - a.year);
  const page = paginate(filtered, parsePage(params.strana), PROJECTS_PER_PAGE);

  const query = {
    typ: filter.type,
    technologie: filter.technology,
    rok: filter.year,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Realizace', path: '/realizace' }])),
        }}
      />

      <Section className="!pb-s7">
        <Breadcrumbs items={[{ name: 'Realizace', href: '/realizace' }]} className="mb-s7" />

        <div className="grid-sheet items-end">
          <Legend n="AK" label="Archiv akcí" className="col-legend lg:pb-s2" />
          <div className="col-main">
            <h1 className="heading-1 max-w-[14ch]">Realizace</h1>
            <p className="lead mt-s5 max-w-[50ch]">
              <T>
                Dvanáct akcí z 214 dokončených. Vybrali jsme ty, na kterých je vidět rozhodování —
                ne jen výsledek. U každé najdete investora, rozsah, technologii a jméno odpovědného
                restaurátora s číslem licence.
              </T>
            </p>
          </div>
          <p className="col-aside text-micro text-faint mt-s4 lg:pb-s2 font-[family-name:--font-plex-mono] lg:mt-0">
            Stránka je připravená k tisku. Referenční list vytisknete přímo z detailu akce.
          </p>
        </div>
      </Section>

      <Section as="div" className="!pt-0">
        <ProjectFilters value={filter} resultCount={filtered.length} isActive={active} />

        {page.items.length === 0 ? (
          <div className="border-rule mt-s8 py-s10 border-b text-center">
            <p className="label-meta text-accent">Prázdný výsledek</p>
            <h2 className="heading-2 mt-s3 mx-auto max-w-[20ch]">
              <T>{t.filters.emptyTitle}</T>
            </h2>
            <p className="text-muted mt-s4 mx-auto max-w-[46ch]">
              <T>{t.filters.emptyBody}</T>
            </p>
            <div className="mt-s6 gap-s4 flex flex-wrap items-center justify-center">
              <ButtonLink href="/realizace" variant="outline">
                Zrušit filtr
              </ButtonLink>
              <ButtonLink href="/kontakt" variant="quiet">
                Napsat nám
              </ButtonLink>
            </div>
          </div>
        ) : (
          <ul className="mt-s8 gap-s8 grid sm:grid-cols-2 lg:grid-cols-3">
            {page.items.map((project, index) => (
              <li key={project.slug}>
                <ProjectCard project={project} priority={index < 3} />
              </li>
            ))}
          </ul>
        )}

        <Pagination page={page} basePath="/realizace" query={query} className="mt-s9" />

        <div className="border-rule mt-s10 pt-s6 border-t">
          <div className="grid-sheet items-start">
            <Legend label="Nenašli jste svůj typ objektu?" className="col-legend" />
            <p className="col-main text-small text-muted max-w-[54ch]">
              <T>
                V přehledu je dvanáct akcí, ale za dvacet let jich bylo 214. Když řešíte objekt,
                který se sem nevešel — napište nám a pošleme referenční listy k podobným zakázkám.
              </T>
            </p>
            <div className="col-aside lg:text-right">
              <Link href="/kontakt" className="link-rule label-meta text-ink">
                Vyžádat reference
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
