import Link from 'next/link';

import { Icon } from '@/components/brand/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { Breadcrumbs } from '@/components/ui/navigation';
import { ButtonLink, Legend, Note, Section, SectionHeader, T } from '@/components/ui/primitives';
import { services, whenNotUs } from '@/content/services';
import { breadcrumbJsonLd, faqJsonLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Služby',
  description:
    'Restaurátorský průzkum, restaurování kamene, obnova historických omítek a štuku, kamenické repliky, konzervace zdiva a restaurátorská dokumentace. S orientačními cenami a dobou realizace.',
  path: '/sluzby',
});

const faq = [
  {
    question: 'Kolik stojí restaurátorský průzkum?',
    answer:
      'Od 45 000 Kč u drobného objektu. U rozsáhlé fasády nebo souboru se cena odvíjí od počtu sond a rozborů. U akcí, které následně realizujeme, odečítáme polovinu ceny průzkumu z ceny zásahu.',
  },
  {
    question: 'Musím mít závazné stanovisko, než vás oslovím?',
    answer:
      'Ne. Naopak — restaurátorský záměr, který je obvykle jeho podkladem, pro vás zpracujeme my. Jednání s orgánem památkové péče vedeme sami a vy u toho být nemusíte.',
  },
  {
    question: 'Děláte i objekty bez památkové ochrany?',
    answer:
      'Ano, pokud jde o historické materiály a technologie — vápenné omítky, kámen, štuk. U běžné fasády panelového nebo novostavbového objektu vám doporučíme stavební firmu, vyjde vás to levněji.',
  },
  {
    question: 'Jak dlouho dopředu se objednává?',
    answer:
      'Sezóna pro venkovní práce je od 15. dubna do 15. října a bývá plná zhruba osm měsíců dopředu. Průzkumy a dílenské práce zvládneme s výrazně kratším předstihem, často do čtyř týdnů.',
  },
  {
    question: 'Pracujete jako subdodávka pro generálního dodavatele?',
    answer:
      'Ano, tvoří to zhruba 12 % obratu. Podmínkou je, že restaurátorskou část vedeme technologicky my a máme právo zastavit práce, které by památku poškodily.',
  },
  {
    question: 'Jakou dáváte záruku?',
    answer:
      '60 měsíců na provedený zásah. Kontroly ale děláme po dvou, pěti a deseti letech, tedy i po uplynutí záruky — technologie, které používáme, se ověřují až v desetiletích.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Služby', path: '/sluzby' }])),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faq)) }}
      />

      <Section className="!pb-s7">
        <Breadcrumbs items={[{ name: 'Služby', href: '/sluzby' }]} className="mb-s7" />

        <div className="grid-sheet items-end">
          <Legend n="SL" label="Co děláme" className="col-legend lg:pb-s2" />
          <div className="col-main">
            <h1 className="heading-1 max-w-[14ch]">Služby</h1>
            <p className="lead mt-s5 max-w-[50ch]">
              <T>
                Šest věcí, které umíme dobře. U každé je napsáno, kdy ji potřebujete, co fyzicky
                dostanete a kolik to orientačně stojí — abyste si mohli udělat představu dřív, než
                nám zavoláte.
              </T>
            </p>
          </div>
        </div>

        {/* Kotevní navigace — na dlouhé stránce nutnost, ne ozdoba. */}
        <nav aria-label="Obsah stránky" className="border-rule mt-s8 border-t pt-s4">
          <ol className="flex flex-wrap gap-x-s5 gap-y-s2">
            {services.map((service) => (
              <li key={service.id}>
                <a href={`#${service.id}`} className="label-meta link-rule text-ink">
                  <span className="text-accent">{service.code}</span> {service.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Section>

      {/* Střídavé rozvržení — liché služby vlevo, sudé posunuté doprava. */}
      {services.map((service, index) => {
        const shifted = index % 2 === 1;
        return (
          <Section key={service.id} className="!py-s8" aria-labelledby={service.id}>
            <Reveal className="grid-sheet items-start">
              <div className="col-legend lg:pt-s2">
                <p className="label-meta">
                  <span className="text-accent">{service.code}</span>
                </p>
                <Icon name={service.icon} className="text-rule-strong mt-s3 size-8" />
              </div>

              <div className={shifted ? 'lg:col-start-5 lg:col-end-11' : 'col-main'}>
                <h2 id={service.id} className="heading-2 max-w-[20ch]">
                  <T>{service.title}</T>
                </h2>
                <p className="lead mt-s4 max-w-[48ch]">
                  <T>{service.claim}</T>
                </p>

                <div className="mt-s7 grid gap-s7 sm:grid-cols-2">
                  <div>
                    <h3 className="label-meta border-rule border-b pb-s2">Kdy to potřebujete</h3>
                    <ul className="mt-s3 flex flex-col gap-s2">
                      {service.when.map((item) => (
                        <li key={item} className="text-small text-muted flex gap-s3">
                          <span
                            aria-hidden="true"
                            className="bg-accent mt-[0.72em] h-px w-3 shrink-0"
                          />
                          <span>
                            <T>{item}</T>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="label-meta border-rule border-b pb-s2">Co dostanete</h3>
                    <ul className="mt-s3 flex flex-col gap-s2">
                      {service.deliverables.map((item) => (
                        <li key={item} className="text-small text-muted flex gap-s3">
                          <span
                            aria-hidden="true"
                            className="bg-support mt-[0.72em] h-px w-3 shrink-0"
                          />
                          <span>
                            <T>{item}</T>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {service.note && (
                  <Note title="Poznámka" className="mt-s6 max-w-[56ch]">
                    <T>{service.note}</T>
                  </Note>
                )}
              </div>

              <dl className="col-span-full mt-s5 flex gap-s7 lg:col-start-11 lg:col-end-13 lg:mt-0 lg:flex-col lg:gap-s5 lg:pt-s2">
                <div>
                  <dt className="label-meta">Orientačně</dt>
                  <dd className="text-ink mt-s1 text-small">
                    <T>{service.priceFrom}</T>
                  </dd>
                </div>
                <div>
                  <dt className="label-meta">Doba</dt>
                  <dd className="text-ink mt-s1 text-small">
                    <T>{service.duration}</T>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </Section>
        );
      })}

      {/* -------------------------------------------------- KDY NE MY */}
      <Section className="bg-surface grain" aria-labelledby="hranice">
        <SectionHeader
          id="hranice"
          n="07"
          legend="Hranice oboru"
          title={whenNotUs.title}
          lead={whenNotUs.intro}
        />

        <div className="mt-s8 grid gap-s8 lg:grid-cols-2">
          {[whenNotUs.us, whenNotUs.them].map((column, index) => (
            <Reveal key={column.label} delay={index * 0.08}>
              <h3
                className={`label-meta border-b pb-s2 ${index === 0 ? 'border-accent text-accent' : 'border-rule'}`}
              >
                {column.label}
              </h3>
              <ul className="mt-s4 flex flex-col gap-s3">
                {column.items.map((item) => (
                  <li key={item} className="text-small text-muted flex gap-s3">
                    <span
                      aria-hidden="true"
                      className={`mt-[0.72em] h-px w-4 shrink-0 ${index === 0 ? 'bg-accent' : 'bg-rule-strong'}`}
                    />
                    <span>
                      <T>{item}</T>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="text-small text-muted mt-s7 max-w-[62ch]">
          <T>{whenNotUs.outro}</T>
        </p>
      </Section>

      {/* ------------------------------------------------------------ FAQ */}
      <Section aria-labelledby="faq">
        <SectionHeader id="faq" n="08" legend="Časté dotazy" title="Na co se ptáte nejčastěji" />

        <div className="mt-s8">
          {faq.map((item, index) => (
            <details
              key={item.question}
              className="border-rule group border-t last:border-b"
              {...(index === 0 ? { open: true } : {})}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-s5 py-s4 [&::-webkit-details-marker]:hidden">
                <h3 className="heading-3 group-hover:text-accent max-w-[38ch] transition-colors duration-[--d-base]">
                  <T>{item.question}</T>
                </h3>
                <span
                  aria-hidden="true"
                  className="text-accent mt-s1 shrink-0 transition-transform duration-[--d-base] group-open:rotate-45 motion-reduce:transition-none"
                >
                  <svg viewBox="0 0 16 16" className="size-4">
                    <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.25" />
                  </svg>
                </span>
              </summary>
              <p className="text-muted max-w-[62ch] pb-s5 text-small">
                <T>{item.answer}</T>
              </p>
            </details>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------------------ CTA */}
      <Section className="!pt-0">
        <div className="border-rule grid-sheet items-end border-t pt-s7">
          <Legend label="Další krok" className="col-legend lg:pb-s2" />
          <div className="col-main">
            <p className="heading-2 max-w-[22ch]">
              <T>Nevíte, která z těch šesti věcí je vaše? Napište nám, co vidíte.</T>
            </p>
            <div className="mt-s6 flex flex-wrap items-center gap-s5">
              <ButtonLink href="/kontakt" size="lg" withArrow>
                Nezávazná poptávka
              </ButtonLink>
              <Link href="/remeslo" className="link-rule text-small text-ink">
                Nejdřív si přečíst metodiku
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
