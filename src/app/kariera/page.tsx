import Image from 'next/image';

import atelierPrace from '@/assets/img/atelier-prace.jpg';

import { Reveal, Stagger } from '@/components/motion/Reveal';
import { Breadcrumbs } from '@/components/ui/navigation';
import {
  ButtonLink,
  Legend,
  PlateCaption,
  Section,
  SectionHeader,
  T,
  Tag,
} from '@/components/ui/primitives';
import { jobs } from '@/content/jobs';
import { site } from '@/content/site';
import { breadcrumbJsonLd, jobJsonLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Kariéra',
  description:
    'Hledáme kameníka, štukatéra a dva studenty na praxi. Mzdové rozpětí uvádíme rovnou, nářadí a školení platíme, mistra máte od prvního dne. Kutná Hora a Praha.',
  path: '/kariera',
});

export default function CareersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Kariéra', path: '/kariera' }])),
        }}
      />
      {jobs.map((job) => (
        <script
          key={job.slug}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              jobJsonLd({
                title: job.title,
                description: job.lead,
                path: `/kariera#${job.slug}`,
                workshop: job.workshop,
                employmentType: job.type,
              }),
            ),
          }}
        />
      ))}

      <Section className="!pb-s7">
        <Breadcrumbs items={[{ name: 'Kariéra', href: '/kariera' }]} className="mb-s7" />

        <div className="grid-sheet items-end">
          <Legend n="KA" label="Do dílny" className="col-legend lg:pb-s2" />
          <div className="col-main-wide">
            <h1 className="heading-1 max-w-[18ch]">
              Průměrný věk kameníka u nás je 47 let. To je problém, který neumíme vyřešit inzerátem.
            </h1>
            <p className="lead mt-s5 max-w-[52ch]">
              <T>
                Tak to zkusíme popisem toho, jak to u nás vypadá. Mzdové rozpětí uvádíme rovnou —
                „podle dohody“ nikomu nepomůže. Nabídku dáváme písemně po první schůzce.
              </T>
            </p>
          </div>
        </div>
      </Section>

      <div className="container-opuka">
        <Reveal as="figure" y={1}>
          <Image
            src={atelierPrace}
            alt="Kameník opracovává blok pískovce na volném prostranství"
            placeholder="blur"
            priority
            sizes="(min-width: 1416px) 1272px, (min-width: 1024px) calc(100vw - 6rem), (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
            className="aspect-[21/9] w-full object-cover"
          />
          <PlateCaption>
            <T>
              Zaučení trvá roky, ne měsíce. Za dvacet let prošlo dílnou jedenáct učňů, sedm z nich v
              oboru zůstalo.
            </T>
          </PlateCaption>
        </Reveal>
      </div>

      <Section aria-labelledby="pozice" className="!pb-s7">
        <SectionHeader
          id="pozice"
          n="01"
          legend="Otevřené pozice"
          title="Tři místa, na která teď hledáme lidi"
          lead="Bereme málo lidí a dlouho. Když se ozvete a zrovna není místo, ozveme se, až bude."
        />
      </Section>

      <Stagger>
        {jobs.map((job, index) => (
          <div key={job.slug}>
            <Section
              id={job.slug}
              className={`border-rule !py-s8 border-t ${index % 2 === 1 ? 'bg-surface grain-block' : ''}`}
              aria-labelledby={`pozice-${job.slug}`}
            >
              <div className="grid-sheet items-start">
                <div className="col-legend lg:pt-s2">
                  <p className="label-meta text-accent">{String(index + 1).padStart(2, '0')}</p>
                  <p className="label-meta mt-s3">{job.workshop}</p>
                </div>

                <div className="col-main">
                  <h3 id={`pozice-${job.slug}`} className="heading-2 max-w-[18ch]">
                    {job.title}
                  </h3>
                  <p className="lead mt-s4 max-w-[46ch]">
                    <T>{job.lead}</T>
                  </p>

                  <ul className="mt-s5 gap-s2 flex flex-wrap">
                    <li>
                      <Tag tone="accent">{job.salary}</Tag>
                    </li>
                    <li>
                      <Tag>{job.type}</Tag>
                    </li>
                    <li>
                      <Tag tone="support">Nástup: {job.start}</Tag>
                    </li>
                  </ul>

                  <div className="mt-s7 gap-s7 grid sm:grid-cols-2">
                    <JobList title="Jak vypadá den" items={job.day} accent />
                    <JobList title="Co potřebujeme" items={job.need} />
                    <JobList title="Co potěší" items={job.nice} />
                    <JobList title="Co nabízíme" items={job.offer} accent />
                  </div>

                  <p className="border-rule text-small text-muted mt-s7 pt-s4 border-t">
                    <span className="label-meta text-ink">Kdo tě povede</span>
                    <span className="mt-s2 block">
                      <T>{job.mentor}</T>
                    </span>
                  </p>

                  <div className="mt-s6">
                    {/* Poptávkový formulář se ptá na typ objektu a stupeň
                        památkové ochrany — pro uchazeče nedává smysl.
                        Nábor proto vede rovnou na dílnu, s předvyplněnou věcí. */}
                    <ButtonLink
                      href={`mailto:${site.contact.careersEmail}?subject=${encodeURIComponent(
                        `Reakce na pozici: ${job.title}`,
                      )}`}
                      withArrow
                    >
                      Ozvat se na tuhle pozici
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </Section>
          </div>
        ))}
      </Stagger>

      <Section aria-labelledby="jak-to-chodi">
        <SectionHeader
          id="jak-to-chodi"
          n="02"
          legend="Výběr"
          title="Jak u nás probíhá přijímání"
          lead="Čtyři kroky, žádné assessment centrum a žádná otázka na to, kde se vidíte za pět let."
        />

        <ol className="border-rule mt-s8 grid border-t sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Napíšete',
              text: 'Stačí pár vět o tom, co jste dělali. Fotky vlastní práce pomůžou víc než životopis.',
            },
            {
              title: 'Sejdeme se v dílně',
              text: 'Ne v kanceláři. Uvidíte, kde by se pracovalo, a poznáte lidi, se kterými.',
            },
            {
              title: 'Zkušební den',
              text: 'Placený. Kameník dostane kus kamene, štukatér kus hlíny. Uvidíme se navzájem při práci.',
            },
            {
              title: 'Nabídka písemně',
              text: 'Do tří pracovních dnů, s konkrétní částkou. Když to nevyjde, řekneme proč.',
            },
          ].map((step, index) => (
            <li key={step.title} className="border-rule py-s5 pr-s5 border-b">
              <p className="label-meta text-accent">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="heading-3 mt-s2">{step.title}</h3>
              <p className="text-small text-muted mt-s2 max-w-[30ch]">
                <T>{step.text}</T>
              </p>
            </li>
          ))}
        </ol>

        <p className="text-small text-muted mt-s7 max-w-[60ch]">
          <T>
            Nenašli jste svoji pozici? Napište stejně. Ateliér roste pomalu a nová místa vznikají
            spíš podle lidí než podle plánu.
          </T>
        </p>
        <p className="label-meta mt-s3">
          <a href={`mailto:${site.contact.careersEmail}`} className="link-rule text-ink">
            {site.contact.careersEmail}
          </a>
        </p>
      </Section>
    </>
  );
}

function JobList({ title, items, accent }: { title: string; items: string[]; accent?: boolean }) {
  return (
    <div>
      <h4 className="label-meta border-rule pb-s2 border-b">{title}</h4>
      <ul className="mt-s3 gap-s2 flex flex-col">
        {items.map((item) => (
          <li key={item} className="text-small text-muted gap-s3 flex">
            <span
              aria-hidden="true"
              className={`mt-[0.72em] h-px w-3 shrink-0 ${accent ? 'bg-accent' : 'bg-rule-strong'}`}
            />
            <span>
              <T>{item}</T>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
