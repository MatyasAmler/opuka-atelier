import Image from 'next/image';
import Link from 'next/link';

import atelierNaradi from '@/assets/img/atelier-naradi.jpg';
import atelierSochar from '@/assets/img/atelier-sochar.jpg';
import matKamen from '@/assets/img/mat-kamen.jpg';

import { CountUp } from '@/components/motion/CountUp';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { Breadcrumbs } from '@/components/ui/navigation';
import {
  ButtonLink,
  DataList,
  Legend,
  PlateCaption,
  Section,
  SectionHeader,
  T,
} from '@/components/ui/primitives';
import { certifications, equipment, labMethods, timeline, values } from '@/content/atelier';
import { site } from '@/content/site';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Ateliér',
  description:
    'Restaurátorský ateliér OPUKA od roku 2006. Dvě dílny, vlastní laboratoř průzkumů, 26 lidí a 214 dokončených akcí. Historie, vybavení, hodnoty a certifikace.',
  path: '/atelier',
});

export default function AtelierPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Ateliér', path: '/atelier' }])),
        }}
      />

      <Section className="!pb-s7">
        <Breadcrumbs items={[{ name: 'Ateliér', href: '/atelier' }]} className="mb-s7" />

        <div className="grid-sheet items-end">
          <Legend n="AT" label={`Est. ${site.founded}`} className="col-legend lg:pb-s2" />
          <div className="col-main-wide">
            <h1 className="heading-1 max-w-[18ch]">
              Dvacet let, dvě dílny a laboratoř, která rozhodne dřív než nářadí
            </h1>
            <p className="lead mt-s5 max-w-[52ch]">
              <T>
                Začínali jsme ve třech v pronajaté kůlně se zakázkou za 84 tisíc. Dnes je nás 26,
                máme dvě dílny, vlastní laboratoř a 214 dokončených akcí. To, co se za tu dobu
                nezměnilo, je pořadí: nejdřív zjistit, pak sáhnout.
              </T>
            </p>
          </div>
        </div>
      </Section>

      <div className="container-opuka">
        <Reveal as="figure" y={1}>
          <Image
            src={atelierNaradi}
            alt="Sada kamenických dlát a palic rozložená na pracovním stole"
            placeholder="blur"
            priority
            sizes="(min-width: 1320px) 1272px, 100vw"
            className="aspect-[21/9] w-full object-cover"
          />
          <PlateCaption>
            <T>
              Kamenická dílna Sedlec. Ruční nářadí je pořád základ — strojní opracování hrany
              kvádru zvládne za minutu to, co pak nikdo nespraví.
            </T>
          </PlateCaption>
        </Reveal>
      </div>

      {/* ---------------------------------------------------------- ČÍSLA */}
      <Section className="!py-s8" aria-labelledby="cisla-atelier">
        <h2 id="cisla-atelier" className="sr-only">
          Ateliér v číslech
        </h2>
        <Stagger as="ul" className="border-rule grid grid-cols-2 gap-s6 border-t pt-s5 lg:grid-cols-4">
          {site.stats.map((stat) => (
            <StaggerItem as="li" key={stat.label}>
              <p className="heading-1 text-accent tabular-nums">
                <CountUp value={stat.value} />
              </p>
              <p className="text-small text-ink mt-s2 max-w-[18ch]">{stat.label}</p>
              <p className="label-meta mt-s1">{stat.note}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* -------------------------------------------------------- HISTORIE */}
      <Section aria-labelledby="historie" className="bg-surface grain">
        <SectionHeader
          id="historie"
          n="01"
          legend="Historie"
          title="Sedm okamžiků, po kterých ateliér pracoval jinak"
        />

        <Stagger as="ol" className="mt-s8 border-rule border-t">
          {timeline.map((milestone) => (
            <StaggerItem
              as="li"
              key={milestone.year}
              className="border-rule grid-sheet items-start border-b py-s5"
            >
              <p className="label-meta col-legend text-accent lg:pt-s2">{milestone.year}</p>
              <h3 className="heading-3 col-main lg:col-span-4">
                <T>{milestone.title}</T>
              </h3>
              <p className="text-small text-muted col-span-full max-w-[54ch] lg:col-start-8 lg:col-end-13">
                <T>{milestone.text}</T>
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ------------------------------------------------------ LABORATOŘ */}
      <Section aria-labelledby="laborator">
        <div className="grid-sheet items-start">
          <Legend n="02" label="Laboratoř" className="col-legend lg:pt-s2" />
          <div className="col-main">
            <h2 id="laborator" className="heading-2 max-w-[20ch]">
              <T>Rozbor do pěti dnů, ne do tří týdnů</T>
            </h2>
            <div className="text-muted mt-s5 flex max-w-[54ch] flex-col gap-s4">
              <p>
                <T>
                  Do roku 2012 jsme každý rozbor zadávali externě a čekali tři týdny. Když se
                  během zásahu objevila nálezová situace, znamenalo to zastavení prací na
                  neurčito. Proto máme laboratoř vlastní.
                </T>
              </p>
              <p>
                <T>
                  Není to velké pracoviště a nedělá všechno — na elektronovou mikroskopii nebo
                  radiokarbonové datování spolupracujeme s VŠCHT. Zvládne ale to, co při obnově
                  potřebujeme každý týden.
                </T>
              </p>
            </div>
          </div>

          <figure className="col-span-full mt-s6 lg:col-start-10 lg:col-end-13 lg:mt-0">
            <Image
              src={matKamen}
              alt="Plocha ručně opracovaného kamene v šikmém světle"
              placeholder="blur"
              sizes="(min-width: 1024px) 25vw, 100vw"
              className="aspect-square w-full object-cover"
            />
            <PlateCaption>
              <T>Vzorek kutnohorského pískovce pro petrografické určení.</T>
            </PlateCaption>
          </figure>
        </div>

        <ul className="border-rule mt-s8 grid border-t sm:grid-cols-2 lg:grid-cols-3">
          {labMethods.map((method) => (
            <li key={method.name} className="border-rule border-b py-s5 pr-s5">
              <h3 className="heading-3 max-w-[20ch]">{method.name}</h3>
              <p className="text-small text-muted mt-s2 max-w-[34ch]">
                <T>{method.what}</T>
              </p>
              <p className="label-meta text-accent mt-s3">{method.time}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* --------------------------------------------------------- DÍLNY */}
      <Section className="bg-surface grain" aria-labelledby="dilny">
        <div className="grid-sheet items-start">
          <Legend n="03" label="Zázemí" className="col-legend lg:pt-s2" />
          <div className="col-main">
            <h2 id="dilny" className="heading-2 max-w-[20ch]">
              <T>Dvě dílny, deponie a všechno, co se nedá udělat na lešení</T>
            </h2>
            <p className="lead mt-s4 max-w-[46ch]">
              <T>
                Modelace, formy, repliky a příprava vysprávek probíhají pod střechou. Na stavbu se
                veze až hotový prvek.
              </T>
            </p>
          </div>
          <figure className="col-span-full mt-s6 lg:col-start-9 lg:col-end-13 lg:mt-0">
            <Image
              src={atelierSochar}
              alt="Štukatér modeluje sádrový model ornamentu"
              placeholder="blur"
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="aspect-[4/5] w-full object-cover"
            />
            <PlateCaption>
              <T>Štukatérská dílna Holešovice. Modelace rozety podle otisku v původní maltě.</T>
            </PlateCaption>
          </figure>
        </div>

        <div className="mt-s8 grid gap-s7 sm:grid-cols-2 lg:grid-cols-4">
          {equipment.map((group) => (
            <div key={group.group}>
              <h3 className="label-meta border-rule border-b pb-s2">{group.group}</h3>
              <ul className="mt-s3 flex flex-col gap-s2">
                {group.items.map((item) => (
                  <li key={item} className="text-small text-muted">
                    <T>{item}</T>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* -------------------------------------------------------- HODNOTY */}
      <Section aria-labelledby="hodnoty">
        <SectionHeader
          id="hodnoty"
          n="04"
          legend="Zásady"
          title="Šest pravidel, podle kterých se rozhodujeme"
          lead="Nejsou to hodnoty na zeď. Je to seznam, podle kterého se v ateliéru řeší spory o to, jak daleko zajít."
        />

        <Stagger as="ol" className="mt-s8 grid gap-s7 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <StaggerItem as="li" key={value.title} className="border-rule border-t pt-s4">
              <p className="label-meta text-accent">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="heading-3 mt-s2 max-w-[18ch]">
                <T>{value.title}</T>
              </h3>
              <p className="text-small text-muted mt-s3 max-w-[38ch]">
                <T>{value.text}</T>
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* --------------------------------------------------- CERTIFIKACE */}
      <Section className="bg-surface grain" aria-labelledby="certifikace">
        <div className="grid-sheet items-start">
          <Legend n="05" label="Doklady" className="col-legend lg:pt-s2" />
          <div className="col-main-wide">
            <h2 id="certifikace" className="heading-2 max-w-[22ch]">
              <T>Co si můžete ověřit, než nás pustíte k památce</T>
            </h2>
            <DataList items={certifications} className="mt-s6" />
            <p className="text-small text-muted mt-s5 max-w-[54ch]">
              <T>
                Kopie licencí, pojistné smlouvy i certifikátu ISO posíláme na vyžádání obratem —
                stejně jako referenční listy k jednotlivým akcím.
              </T>
            </p>
            <div className="mt-s6 flex flex-wrap items-center gap-s5">
              <ButtonLink href="/kontakt" withArrow>
                Vyžádat doklady
              </ButtonLink>
              <Link href="/lide" className="link-rule text-small text-ink">
                Lidé a jejich licence
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
