import Image from 'next/image';
import Link from 'next/link';

import heroPortal from '@/assets/img/hero-portal.jpg';
import atelierDilna from '@/assets/img/atelier-dilna.jpg';

import { CountUp } from '@/components/motion/CountUp';
import { DrawRule, Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { ProjectCard } from '@/components/projects/ProjectCard';
import {
  ButtonLink,
  Legend,
  PlateCaption,
  Section,
  SectionHeader,
  T,
  Tag,
} from '@/components/ui/primitives';
import { audiences, site } from '@/content/site';
import { featuredProjects } from '@/content/projects';
import { phases } from '@/content/process';
import { sortedArticles } from '@/content/journal';
import { formatDate } from '@/lib/typography';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: `${site.name} — ${site.tagline}`,
  description:
    'Restaurátorský a kamenický ateliér z Kutné Hory. Průzkumy, obnova kamene, historických omítek a štuku. 214 dokončených akcí, 9 licencí MK ČR, vlastní laboratoř.',
  path: '/',
});

export default function HomePage() {
  const featured = featuredProjects();
  const [lead, ...rest] = featured;
  const latest = sortedArticles().slice(0, 2);

  return (
    <>
      {/* ------------------------------------------------------------ HERO */}
      <section className="container-opuka pt-s7 lg:pt-s9">
        <div className="grid-sheet items-end">
          <div className="col-legend">
            <p className="label-meta">
              <span className="text-accent">AK</span> · Kutná Hora
              <span className="mt-s1 block">Est. {site.founded}</span>
            </p>
          </div>

          <div className="col-main-wide">
            <h1 className="display-1 max-w-[16ch]">
              Kámen si pamatuje
              <span className="text-accent"> každý</span> zásah.
            </h1>
          </div>
        </div>

        <div className="grid-sheet mt-s7 items-start lg:mt-s8">
          <div className="col-legend lg:pt-s2">
            <DrawRule className="border-accent mb-s4 hidden border-t lg:block" />
            <p className="label-meta">Restaurování je řemeslo s laboratoří</p>
          </div>

          <div className="col-main">
            <p className="lead max-w-[46ch]">
              <T>
                Restaurátorský a kamenický ateliér. Nejdřív zjistíme, z čeho památka je a co se s ní
                za staletí dělo — teprve pak sáhneme po nářadí. Dvacet let, 214 dokončených akcí,
                vlastní laboratoř.
              </T>
            </p>

            <div className="mt-s6 flex flex-wrap items-center gap-s4">
              <ButtonLink href="/kontakt" size="lg" withArrow>
                Nezávazná poptávka
              </ButtonLink>
              <ButtonLink href="/realizace" variant="quiet" size="lg">
                Projít 12 realizací
              </ButtonLink>
            </div>
          </div>

          <div className="col-aside lg:pt-s2">
            <p className="text-micro text-faint font-[family-name:--font-plex-mono] leading-relaxed">
              Licence MK&nbsp;ČR
              <span className="text-ink mt-s1 block">9×</span>
              <span className="mt-s3 block">Pojištění</span>
              <span className="text-ink block">30 mil. Kč</span>
              <span className="mt-s3 block">Záruka</span>
              <span className="text-ink block">{site.warrantyMonths} měsíců</span>
            </p>
          </div>
        </div>

        <Reveal as="figure" className="mt-s8 lg:mt-s9" y={1.25}>
          <div className="bg-sunken relative overflow-hidden">
            <Image
              src={heroPortal}
              alt="Detail kamenného gotického portálu s prořezávanou kružbou v šikmém světle"
              placeholder="blur"
              priority
              sizes="(min-width: 1320px) 1272px, 100vw"
              className="aspect-[16/9] w-full object-cover lg:aspect-[21/9]"
            />
          </div>
          <div className="grid-sheet mt-s3">
            <div className="col-legend">
              <p className="label-meta text-accent">AK-198</p>
            </div>
            <PlateCaption className="col-main-wide border-t-0 pt-0 lg:border-t lg:pt-s2">
              <T>
                Severní portál kostela sv. Jakuba, Kutná Hora. Stav po odkryvu polychromie z roku
                1497 — pod třemi vrstvami přemaleb z 19. a 20. století. Foto: archiv ateliéru, 2024.
              </T>
            </PlateCaption>
          </div>
        </Reveal>
      </section>

      {/* ----------------------------------------------------------- ČÍSLA */}
      <Section aria-labelledby="cisla" className="!py-s8 lg:!py-s9">
        <h2 id="cisla" className="sr-only">
          Ateliér v číslech
        </h2>
        <Stagger as="ul" className="border-rule grid grid-cols-2 gap-px border-t lg:grid-cols-4">
          {site.stats.map((stat) => (
            <StaggerItem as="li" key={stat.label} className="pt-s5">
              <p className="heading-1 text-accent tabular-nums">
                <CountUp value={stat.value} />
                {stat.suffix}
              </p>
              <p className="text-small text-ink mt-s2 max-w-[18ch]">{stat.label}</p>
              <p className="label-meta mt-s1">{stat.note}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* -------------------------------------------------------- MANIFEST */}
      <Section aria-labelledby="manifest" className="bg-surface grain !py-s10">
        <div className="grid-sheet items-start">
          <Legend n="I" label="Postoj" className="col-legend lg:pt-s3" />
          <div className="col-main">
            <h2 id="manifest" className="heading-1 max-w-[18ch]">
              <T>Zasahujeme tak málo, jak to jde. A tak přesně, jak to jde.</T>
            </h2>
            <div className="text-muted mt-s6 flex max-w-[54ch] flex-col gap-s4">
              <p>
                <T>
                  Každé odstranění původní hmoty je nevratné. Proto je naší výchozí volbou
                  konzervace, ne rekonstrukce — a když už doplňujeme, děláme to tak, aby to bylo
                  z dvou metrů poznat a v dokumentaci zaměřeno.
                </T>
              </p>
              <p>
                <T>
                  Nejsme stavební firma, která umí i památky. Jsme ateliér s devíti licencemi
                  Ministerstva kultury a vlastní laboratoří, kde si rozbor malty uděláme do pěti
                  dnů — a podle výsledku pak namícháme tu naši.
                </T>
              </p>
            </div>
            <p className="mt-s6">
              <Link href="/atelier" className="link-rule text-ink text-small">
                Jak ateliér pracuje
              </Link>
            </p>
          </div>

          <figure className="col-span-full mt-s6 lg:col-start-10 lg:col-end-13 lg:mt-0">
            <Image
              src={atelierDilna}
              alt="Ruce kameníka vedou dláto po hraně kamenného bloku"
              placeholder="blur"
              sizes="(min-width: 1024px) 25vw, 100vw"
              className="aspect-[3/4] w-full object-cover"
            />
            <PlateCaption>
              <T>Kamenická dílna Sedlec. Ruční opracování vysprávky z kutnohorského pískovce.</T>
            </PlateCaption>
          </figure>
        </div>
      </Section>

      {/* ------------------------------------------------------- REALIZACE */}
      <Section aria-labelledby="realizace">
        <SectionHeader
          id="realizace"
          n="II"
          legend="Realizace"
          title="Tři akce, na kterých je vidět, jak pracujeme"
          lead="Každou akci popisujeme tak, jak ji potřebujete opsat do referenčního listu: investor, rozsah, technologie, odpovědný restaurátor a číslo licence."
          action={
            <Link href="/realizace" className="link-rule label-meta text-ink">
              Všech 12 realizací
            </Link>
          }
        />

        {lead && (
          <Reveal className="mt-s8">
            <ProjectCard project={lead} size="wide" priority />
          </Reveal>
        )}

        <Stagger className="mt-s8 grid gap-s7 sm:grid-cols-2">
          {rest.map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* -------------------------------------------------------- SEGMENTY */}
      <Section aria-labelledby="segmenty" className="bg-surface grain">
        <SectionHeader
          id="segmenty"
          n="III"
          legend="Kde začít"
          title="Každý sem chodí s jinou otázkou"
        />

        <Stagger as="ul" className="mt-s8">
          {audiences.map((audience, index) => (
            <StaggerItem
              as="li"
              key={audience.id}
              className="border-rule hover:border-rule-strong group border-t transition-colors duration-[--d-base] last:border-b"
            >
              <Link href={audience.href} className="grid-sheet items-start py-s6">
                <p className="label-meta col-legend text-accent lg:pt-s2">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <div className="col-main lg:col-span-5">
                  <h3 className="heading-3 group-hover:text-accent transition-colors duration-[--d-base]">
                    <T>{audience.label}</T>
                  </h3>
                  <p className="text-small text-muted mt-s2 max-w-[42ch]">
                    <T>{audience.lead}</T>
                  </p>
                </div>
                <p className="text-small text-muted col-span-full max-w-[46ch] lg:col-start-9 lg:col-end-12">
                  <T>{audience.body}</T>
                </p>
                <span className="label-meta col-span-full flex items-center gap-s2 lg:col-start-12 lg:col-end-13 lg:justify-end lg:pt-s2">
                  <span className="text-ink group-hover:text-accent transition-colors">
                    {audience.cta}
                  </span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ---------------------------------------------------------- METODA */}
      <Section aria-labelledby="metoda">
        <SectionHeader
          id="metoda"
          n="IV"
          legend="Metodika"
          title="Sedm fází obnovy. První čtyři se dějí, než někdo objedná lešení."
          lead="Nejdražší chyby v oboru nevznikají na lešení, ale v přípravě. Proto máme postup napsaný a proto ho ukazujeme dřív, než se nás na něj někdo zeptá."
          action={
            <Link href="/remeslo" className="link-rule label-meta text-ink">
              Celá metodika
            </Link>
          }
        />

        <Stagger as="ol" className="mt-s8 grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {phases.slice(0, 4).map((phase) => (
            <StaggerItem as="li" key={phase.n} className="border-rule border-t pt-s4">
              <p className="label-meta text-accent">{phase.n}</p>
              <h3 className="heading-3 mt-s2">
                <T>{phase.title}</T>
              </h3>
              <p className="label-meta mt-s2">{phase.duration}</p>
              <p className="text-small text-muted mt-s3 max-w-[34ch]">
                <T>{phase.lead}</T>
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ---------------------------------------------------------- ŽURNÁL */}
      <Section aria-labelledby="zurnal" className="bg-surface grain">
        <SectionHeader
          id="zurnal"
          n="V"
          legend="Žurnál"
          title="Texty, které píšeme místo odpovídání na tytéž dotazy"
          action={
            <Link href="/zurnal" className="link-rule label-meta text-ink">
              Všechny texty
            </Link>
          }
        />

        <Stagger as="ul" className="mt-s8 grid gap-s7 lg:grid-cols-2">
          {latest.map((article) => (
            <StaggerItem as="li" key={article.slug} className="group">
              <Link href={`/zurnal/${article.slug}`} className="flex flex-col gap-s3">
                <div className="border-rule flex items-center gap-s3 border-b pb-s2">
                  <Tag tone="accent">{article.category}</Tag>
                  <span className="label-meta">
                    {formatDate(article.published)} · {article.readingMinutes} min
                  </span>
                </div>
                <h3 className="heading-3 group-hover:text-accent max-w-[24ch] transition-colors duration-[--d-base]">
                  <T>{article.title}</T>
                </h3>
                <p className="text-small text-muted max-w-[52ch]">
                  <T>{article.perex}</T>
                </p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* --------------------------------------------------------- KONTAKT */}
      <Section aria-labelledby="kontakt-cta">
        <div className="grid-sheet items-end">
          <Legend n="VI" label="Poptávka" className="col-legend lg:pb-s2" />
          <div className="col-main">
            <h2 id="kontakt-cta" className="heading-1 max-w-[16ch]">
              <T>Máte objekt a nevíte, co s ním. Napište nám.</T>
            </h2>
            <p className="lead mt-s5 max-w-[46ch]">
              <T>
                Ohledání je zdarma, i když z toho nakonec nic nebude. Ozveme se do dvou pracovních
                dnů a nabídku posíláme písemně, ne po telefonu.
              </T>
            </p>
            <div className="mt-s6 flex flex-wrap items-center gap-s5">
              <ButtonLink href="/kontakt" size="lg" withArrow>
                Nezávazná poptávka
              </ButtonLink>
              <a
                href={`tel:${site.contact.phoneHref}`}
                className="link-rule text-ink text-small"
              >
                {site.contact.phone}
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
