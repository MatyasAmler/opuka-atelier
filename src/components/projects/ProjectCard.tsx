import Image from 'next/image';
import Link from 'next/link';

import { T, Tag } from '@/components/ui/primitives';
import { MONUMENT_TYPES, TECHNOLOGIES } from '@/content/projects';
import type { Project } from '@/content/projects';
import { cn } from '@/lib/utils';

/**
 * Karta realizace. Nese přesně ta pole, která investor potřebuje opsat
 * do referenčního listu — investor, rok, rozsah, technologie (cíl C3).
 */
export function ProjectCard({
  project,
  priority,
  size = 'default',
  className,
}: {
  project: Project;
  priority?: boolean;
  size?: 'default' | 'wide';
  className?: string;
}) {
  const scope = project.facts.find((f) => f.label === 'Rozsah')?.value;

  return (
    <article className={cn('group relative flex flex-col', className)}>
      <div className="bg-sunken relative overflow-hidden">
        <Image
          src={project.image}
          alt={project.imageAlt}
          placeholder="blur"
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          sizes={
            size === 'wide'
              ? '(min-width: 1024px) 66vw, 100vw'
              : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
          }
          className={cn(
            'w-full object-cover transition-transform duration-[--d-slow] ease-[--e-out] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100',
            size === 'wide' ? 'aspect-[16/10]' : 'aspect-[4/3]',
          )}
        />
        <span className="label-meta bg-ground/90 text-accent absolute left-0 top-0 px-s2 py-s1 backdrop-blur-sm">
          {project.code}
        </span>
      </div>

      <div className="border-rule group-hover:border-rule-strong mt-s3 flex flex-1 flex-col border-t pt-s3 transition-colors duration-[--d-base]">
        <p className="label-meta flex flex-wrap items-center gap-x-s3 gap-y-s1">
          <span>{project.year}</span>
          <span aria-hidden="true" className="text-rule-strong">
            ·
          </span>
          <span>{project.location}</span>
          <span aria-hidden="true" className="text-rule-strong">
            ·
          </span>
          <span>{MONUMENT_TYPES[project.monumentType]}</span>
        </p>

        <h3 className={cn('mt-s2', size === 'wide' ? 'heading-2' : 'heading-3')}>
          <Link
            href={`/realizace/${project.slug}`}
            className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent transition-colors duration-[--d-base]"
          >
            <T>{project.title}</T>
          </Link>
        </h3>

        <p className="text-small text-muted mt-s2 max-w-[46ch]">
          <T>{project.subtitle}</T>
        </p>

        {size === 'wide' && (
          <p className="text-muted mt-s3 max-w-[54ch]">
            <T>{project.summary}</T>
          </p>
        )}

        <dl className="text-micro text-faint mt-s4 flex flex-wrap gap-x-s4 gap-y-s1 font-[family-name:--font-plex-mono]">
          <div className="flex gap-s2">
            <dt className="sr-only">Investor</dt>
            <dd>{project.client}</dd>
          </div>
          {scope && (
            <div className="flex gap-s2">
              <dt className="sr-only">Rozsah</dt>
              <dd>
                <T>{scope}</T>
              </dd>
            </div>
          )}
        </dl>

        <ul className="mt-s3 flex flex-wrap gap-s2">
          {project.technologies.map((tech) => (
            <li key={tech}>
              <Tag>{TECHNOLOGIES[tech]}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** Skeleton pro stav načítání seznamu. */
export function ProjectCardSkeleton() {
  return (
    <div className="flex flex-col" aria-hidden="true">
      <div className="skeleton aspect-[4/3] w-full" />
      <div className="border-rule mt-s3 border-t pt-s3">
        <div className="skeleton h-3 w-2/5" />
        <div className="skeleton mt-s3 h-6 w-4/5" />
        <div className="skeleton mt-s2 h-4 w-3/5" />
        <div className="mt-s4 flex gap-s2">
          <div className="skeleton h-5 w-24" />
          <div className="skeleton h-5 w-20" />
        </div>
      </div>
    </div>
  );
}
