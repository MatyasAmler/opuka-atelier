import Link from 'next/link';

import { Reveal, Stagger } from '@/components/motion/Reveal';
import { Breadcrumbs } from '@/components/ui/navigation';
import { ButtonLink, Legend, Section, T, Tag } from '@/components/ui/primitives';
import { PERSON_GROUPS, people } from '@/content/people';
import type { Person } from '@/content/people';
import { getProject } from '@/content/projects';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Lidé',
  description:
    'Devět lidí ateliéru OPUKA s uvedenými licencemi Ministerstva kultury, specializací a akcemi, na kterých pracovali. U restaurování se nekupuje firma, ale konkrétní člověk.',
  path: '/lide',
});

const groupOrder = ['vedeni', 'restauratori', 'dilna', 'provoz'] as const;

export default function PeoplePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Lidé', path: '/lide' }])),
        }}
      />

      <Section className="!pb-s8">
        <Breadcrumbs items={[{ name: 'Lidé', href: '/lide' }]} className="mb-s7" />

        <div className="grid-sheet items-end">
          <Legend n="LI" label="Devět jmen" className="col-legend lg:pb-s2" />
          <div className="col-main-wide">
            <h1 className="heading-1 max-w-[18ch]">
              U restaurování se nekupuje firma. Kupuje se konkrétní člověk.
            </h1>
            <p className="lead mt-s5 max-w-[52ch]">
              <T>
                Licence Ministerstva kultury je vázaná na fyzickou osobu, ne na firmu. V nabídce si
                proto vždy ověřte jméno a číslo odpovědného restaurátora — u nás je najdete rovnou
                tady, i s tím, na čem konkrétně dělal.
              </T>
            </p>
          </div>
        </div>
      </Section>

      {groupOrder.map((group, groupIndex) => {
        const members = people.filter((person) => person.group === group);
        if (members.length === 0) return null;

        return (
          <Section
            key={group}
            className={`!py-s8 ${groupIndex % 2 === 1 ? 'bg-surface grain-block' : ''}`}
            aria-labelledby={`skupina-${group}`}
          >
            <h2
              id={`skupina-${group}`}
              className="label-meta border-rule gap-s3 pb-s3 flex items-baseline border-b"
            >
              <span className="text-accent">{String(groupIndex + 1).padStart(2, '0')}</span>
              {PERSON_GROUPS[group]}
            </h2>

            <Stagger as="ul" className="mt-s7 gap-s8 flex flex-col">
              {members.map((person) => (
                <li key={person.slug}>
                  <PersonRow person={person} />
                </li>
              ))}
            </Stagger>
          </Section>
        );
      })}

      <Section>
        <Reveal className="border-rule grid-sheet pt-s7 items-end border-t">
          <Legend label="Chcete k nám?" className="col-legend lg:pb-s2" />
          <div className="col-main">
            <p className="heading-2 max-w-[24ch]">
              <T>
                Průměrný věk kameníka v ateliéru je 47 let. To je nejvážnější problém, který máme.
              </T>
            </p>
            <p className="text-muted mt-s4 max-w-[50ch]">
              <T>
                Hledáme kameníka, štukatéra a bereme dva studenty na praxi ročně. Mzdové rozpětí
                uvádíme rovnou v inzerátu, protože „podle dohody“ nikomu nepomůže.
              </T>
            </p>
            <div className="mt-s6">
              <ButtonLink href="/kariera" size="lg" withArrow>
                Otevřené pozice
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

function PersonRow({ person }: { person: Person }) {
  const initials = person.name
    .split(' ')
    .map((part) => part[0])
    .join('');

  return (
    <article className="grid-sheet items-start">
      {/* Monogramová deska místo portrétu — v ateliéru se fotí památky, ne lidi. */}
      <div className="col-legend">
        <div
          aria-hidden="true"
          className="border-rule bg-sunken text-rule-strong flex aspect-square w-20 items-center justify-center border lg:w-full"
        >
          <span className="display-1 !text-h2 leading-none">{initials}</span>
        </div>
        <p className="label-meta mt-s3">
          {person.group === 'provoz' || person.group === 'dilna' ? 'V ateliéru od' : 'Od'}{' '}
          <span className="text-accent">{person.since}</span>
        </p>
      </div>

      <div className="col-main">
        <h3 className="heading-2">{person.name}</h3>
        <p className="text-small text-muted mt-s2">
          <T>{person.role}</T>
        </p>

        {person.licence && (
          <p className="mt-s3">
            <Tag tone="accent">{person.licence}</Tag>
          </p>
        )}

        <p className="text-small text-ink mt-s4 max-w-[52ch]">
          <T>{person.focus}</T>
        </p>
        <p className="text-small text-muted mt-s3 max-w-[52ch] italic">
          <T>{person.personal}</T>
        </p>

        {(person.email || person.phone) && (
          <p className="label-meta mt-s4 gap-x-s5 gap-y-s1 flex flex-wrap">
            {person.email && (
              <a href={`mailto:${person.email}`} className="link-rule text-ink">
                {person.email}
              </a>
            )}
            {person.phone && (
              <a href={`tel:${person.phone.replace(/\s/g, '')}`} className="link-rule text-ink">
                {person.phone}
              </a>
            )}
          </p>
        )}
      </div>

      <div className="mt-s4 col-span-full lg:col-start-11 lg:col-end-13 lg:mt-0">
        <p className="label-meta">Dělal na</p>
        <ul className="mt-s2 gap-s1 flex flex-col">
          {person.projects.map((slug) => {
            const project = getProject(slug);
            if (!project) return null;
            return (
              <li key={slug}>
                <Link
                  href={`/realizace/${slug}`}
                  className="link-rule text-micro text-muted hover:text-ink"
                >
                  {project.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}
