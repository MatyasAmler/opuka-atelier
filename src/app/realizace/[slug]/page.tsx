import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ReadingProgress } from '@/components/motion/ReadingProgress';
import { Reveal } from '@/components/motion/Reveal';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { Breadcrumbs } from '@/components/ui/navigation';
import { PrintButton } from '@/components/ui/PrintButton';
import {
  ButtonLink,
  DataList,
  Legend,
  PlateCaption,
  Section,
  T,
  Tag,
} from '@/components/ui/primitives';
import {
  MONUMENT_TYPES,
  TECHNOLOGIES,
  getProject,
  projects,
  relatedProjects,
} from '@/content/projects';
import { site } from '@/content/site';
import { breadcrumbJsonLd, pageMeta, projectJsonLd } from '@/lib/seo';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { defaultLocale } from '@/lib/i18n/config';

const t = getDictionary(defaultLocale);

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project)
    return pageMeta({
      title: 'Realizace nenalezena',
      description: '',
      path: '/realizace',
      noIndex: true,
    });

  return pageMeta({
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    path: `/realizace/${project.slug}`,
    image: project.image.src,
    type: 'article',
  });
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = relatedProjects(project);

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: 'Realizace', path: '/realizace' },
              { name: project.title, path: `/realizace/${project.slug}` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            projectJsonLd({
              title: project.title,
              description: project.summary,
              path: `/realizace/${project.slug}`,
              year: project.year,
              location: project.location,
              image: project.image.src,
            }),
          ),
        }}
      />

      <article>
        {/* ------------------------------------------------------ HLAVIČKA */}
        <Section className="!pb-s7">
          <Breadcrumbs
            items={[
              { name: 'Realizace', href: '/realizace' },
              { name: project.title, href: `/realizace/${project.slug}` },
            ]}
            className="mb-s7"
          />

          <div className="grid-sheet items-end">
            <div className="col-legend lg:pb-s2">
              <p className="label-meta">
                <span className="text-accent">{project.code}</span>
                <span className="mt-s1 block">{project.year}</span>
              </p>
            </div>

            <div className="col-main-wide">
              <p className="label-meta">
                {project.location} · {MONUMENT_TYPES[project.monumentType]}
              </p>
              <h1 className="heading-1 mt-s3 max-w-[18ch]">
                <T>{project.title}</T>
              </h1>
              <p className="lead mt-s4 max-w-[46ch]">
                <T>{project.subtitle}</T>
              </p>
            </div>
          </div>

          <div className="mt-s6 gap-s4 flex flex-wrap items-center">
            <ul className="gap-s2 flex flex-wrap">
              <li>
                <Tag tone="support">{project.protection}</Tag>
              </li>
              {project.technologies.map((tech) => (
                <li key={tech}>
                  <Tag>{TECHNOLOGIES[tech]}</Tag>
                </li>
              ))}
            </ul>
            <PrintButton label={t.actions.print} />
          </div>
        </Section>

        {/* --------------------------------------------------------- FOTO */}
        <div className="container-opuka">
          <Reveal as="figure" y={1}>
            <div className="bg-sunken overflow-hidden">
              <Image
                src={project.image}
                alt={project.imageAlt}
                placeholder="blur"
                priority
                sizes="(min-width: 1416px) 1272px, (min-width: 1024px) calc(100vw - 6rem), (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <PlateCaption code={project.code}>
              <T>{project.imageAlt}</T>. Foto: archiv ateliéru, {project.year}.
            </PlateCaption>
          </Reveal>
        </div>

        {/* ------------------------------------------------------- SHRNUTÍ */}
        <Section className="!py-s8">
          <div className="grid-sheet items-start">
            <Legend n="00" label="Shrnutí" className="col-legend lg:pt-s2" />
            <p className="col-main heading-3 max-w-[34ch] font-[family-name:--font-display]">
              <T>{project.summary}</T>
            </p>
          </div>
        </Section>

        {/* --------------------------------------------------------- FAKTA */}
        <Section className="bg-surface grain-block !py-s8" aria-labelledby="fakta">
          <div className="grid-sheet items-start">
            <Legend n="01" label="Fakta o akci" className="col-legend lg:pt-s2" />
            <div className="col-main-wide">
              <h2 id="fakta" className="sr-only">
                Fakta o akci
              </h2>
              <DataList items={project.facts} />
            </div>
          </div>
        </Section>

        {/* --------------------------------------------------------- PRŮBĚH */}
        {project.sections.map((section, index) => (
          <Section key={section.kicker} className="!py-s8" aria-labelledby={`sekce-${index}`}>
            <Reveal className="grid-sheet items-start">
              <Legend
                n={String(index + 2).padStart(2, '0')}
                label={section.kicker}
                className="col-legend lg:pt-s2"
              />
              <div className="col-main">
                <h2 id={`sekce-${index}`} className="heading-2 max-w-[22ch]">
                  <T>{section.title}</T>
                </h2>
                <div className="text-muted mt-s5 gap-s4 flex max-w-[58ch] flex-col">
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>
                      <T>{paragraph}</T>
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          </Section>
        ))}

        {/* -------------------------------------------------------- VÝSLEDEK */}
        <Section className="!py-s8" aria-labelledby="vysledek">
          <Reveal className="grid-sheet items-start">
            <Legend n="05" label="Výsledek" className="col-legend lg:pt-s2" />
            <div className="col-main-wide">
              <h2 id="vysledek" className="heading-2 max-w-[20ch]">
                Co po nás zůstalo
              </h2>
              <ul className="mt-s6 border-rule border-t">
                {project.outcome.map((item) => (
                  <li
                    key={item}
                    className="border-rule gap-s4 py-s3 text-small sm:gap-s5 flex border-b"
                  >
                    <span
                      aria-hidden="true"
                      className="text-accent mt-[0.7em] h-px w-6 shrink-0 bg-current"
                    />
                    <span>
                      <T>{item}</T>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Section>

        {/* ---------------------------------------------------------- CITACE */}
        {project.quote && (
          <Section className="bg-surface grain-block !py-s9">
            <Reveal className="grid-sheet items-start">
              <Legend n="06" label="Investor" className="col-legend lg:pt-s2" />
              <figure className="col-main-wide">
                <blockquote className="display-1 !text-h1 max-w-[20ch] -indent-[0.42em]">
                  <T>{`"${project.quote.text}"`}</T>
                </blockquote>
                <figcaption className="label-meta border-rule mt-s6 pt-s3 border-t">
                  {project.quote.author}
                  <span className="text-faint mt-s1 block tracking-normal normal-case">
                    {project.quote.role}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </Section>
        )}

        {/* ------------------------------------------------------------ CTA */}
        <Section className="!py-s9" data-print="hide">
          <div className="border-rule grid-sheet pt-s7 items-end border-t">
            <Legend label="Podobný objekt?" className="col-legend lg:pb-s2" />
            <div className="col-main">
              <p className="heading-3 max-w-[26ch]">
                <T>
                  Řešíte něco podobného? Přijedeme se podívat — ohledání je zdarma, i když z toho
                  nakonec nic nebude.
                </T>
              </p>
              <div className="mt-s5 gap-s5 flex flex-wrap items-center">
                <ButtonLink href="/kontakt" withArrow>
                  Nezávazná poptávka
                </ButtonLink>
                <a href={`tel:${site.contact.phoneHref}`} className="link-rule text-small text-ink">
                  {site.contact.phone}
                </a>
              </div>
            </div>
          </div>
        </Section>
      </article>

      {/* ------------------------------------------------------ SOUVISEJÍCÍ */}
      {related.length > 0 && (
        <Section aria-labelledby="souvisejici" className="!pt-0" data-print="hide">
          <h2 id="souvisejici" className="label-meta border-rule pb-s3 border-b">
            {t.misc.relatedProjects}
          </h2>
          <ul className="mt-s7 gap-s8 grid sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <ProjectCard project={item} />
              </li>
            ))}
          </ul>
          <p className="mt-s7">
            <Link href="/realizace" className="link-rule label-meta text-ink">
              {t.actions.allProjects}
            </Link>
          </p>
        </Section>
      )}
    </>
  );
}
