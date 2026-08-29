import Link from 'next/link';

import { InquiryForm } from '@/components/forms/InquiryForm';
import { Icon } from '@/components/brand/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { Breadcrumbs } from '@/components/ui/navigation';
import { DataList, Legend, Section, SectionHeader, T } from '@/components/ui/primitives';
import { contactRoutes, people } from '@/content/people';
import { site } from '@/content/site';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Kontakt a poptávka',
  description:
    'Napište nám o objektu, který řešíte. Ozveme se do dvou pracovních dnů, ohledání je zdarma. Kutná Hora a Praha, kontakty na konkrétní lidi podle agendy.',
  path: '/kontakt',
});

const invoicing = [
  { label: 'Obchodní firma', value: site.legalName },
  {
    label: 'Sídlo',
    value: `${site.workshops[0].street}, ${site.workshops[0].zip} ${site.workshops[0].city}`,
  },
  { label: 'IČO', value: site.ico },
  { label: 'DIČ', value: site.dic },
  { label: 'Datová schránka', value: site.dataBox },
  { label: 'Bankovní spojení', value: site.bank },
  { label: 'Zápis', value: 'Obchodní rejstřík vedený u Městského soudu v Praze, oddíl C' },
  { label: 'Pojištění odpovědnosti', value: site.insurance },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Kontakt', path: '/kontakt' }])),
        }}
      />

      <Section className="!pb-s8">
        <Breadcrumbs items={[{ name: 'Kontakt', href: '/kontakt' }]} className="mb-s7" />

        <div className="grid-sheet items-end">
          <Legend n="KO" label="Poptávka" className="col-legend lg:pb-s2" />
          <div className="col-main">
            <h1 className="heading-1 max-w-[16ch]">Napište nám o objektu, který řešíte</h1>
            <p className="lead mt-s5 max-w-[48ch]">
              <T>
                Formulář je delší, než bývá zvykem. Je to schválně — tři otázky uprostřed nám ušetří
                první schůzku a vám dají odpověď rychleji.
              </T>
            </p>
          </div>
          <div className="col-aside label-meta mt-s5 gap-s3 lg:pb-s2 flex flex-col lg:mt-0">
            <a
              href={`tel:${site.contact.phoneHref}`}
              className="link-rule text-ink gap-s2 flex items-center"
            >
              <Icon name="telefon" className="size-4" />
              {site.contact.phone}
            </a>
            <a
              href={`mailto:${site.contact.inquiryEmail}`}
              className="link-rule text-ink gap-s2 flex items-center"
            >
              <Icon name="obalka" className="size-4" />
              {site.contact.inquiryEmail}
            </a>
            <span className="gap-s2 flex items-center">
              <Icon name="hodiny" className="size-4" />
              Odpověď do 2 pracovních dnů
            </span>
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------------- FORMULÁŘ */}
      <Section className="bg-surface grain-block" aria-labelledby="formular">
        <h2 id="formular" className="sr-only">
          Poptávkový formulář
        </h2>
        <InquiryForm />
      </Section>

      {/* ---------------------------------------------------------- LIDÉ */}
      <Section aria-labelledby="komu-psat">
        <SectionHeader
          id="komu-psat"
          n="01"
          legend="Komu psát"
          title="Když víte, co potřebujete, pište rovnou konkrétnímu člověku"
        />

        <ul className="border-rule mt-s8 grid border-t sm:grid-cols-2">
          {contactRoutes.map((route) => {
            const person = people.find((p) => p.slug === route.person);
            if (!person) return null;

            return (
              <li key={route.agenda} className="border-rule py-s5 pr-s5 border-b">
                <h3 className="heading-3">{route.agenda}</h3>
                <p className="text-small text-muted mt-s2 max-w-[36ch]">
                  <T>{route.note}</T>
                </p>
                <p className="label-meta mt-s4">
                  <Link href="/lide" className="link-rule text-ink">
                    {person.name}
                  </Link>
                  <span className="text-faint mt-s1 block tracking-normal normal-case">
                    {person.role}
                  </span>
                </p>
                <p className="label-meta mt-s2 gap-s1 flex flex-col">
                  {person.email && (
                    <a href={`mailto:${person.email}`} className="link-rule text-ink">
                      {person.email}
                    </a>
                  )}
                  {person.phone && (
                    <a
                      href={`tel:${person.phone.replace(/\s/g, '')}`}
                      className="link-rule text-ink"
                    >
                      {person.phone}
                    </a>
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* --------------------------------------------------------- DÍLNY */}
      <Section className="bg-surface grain-block" aria-labelledby="dilny-kontakt">
        <SectionHeader
          id="dilny-kontakt"
          n="02"
          legend="Kde nás najdete"
          title="Dvě dílny. Návštěvu si předem domluvte — bývá plno."
        />

        <div className="mt-s8 gap-s8 grid lg:grid-cols-2">
          {site.workshops.map((workshop) => (
            <Reveal key={workshop.id}>
              <address className="border-rule pt-s5 border-t not-italic">
                <h3 className="heading-3">{workshop.name}</h3>
                <p className="text-small text-ink mt-s3">
                  {workshop.street}
                  <br />
                  {workshop.zip} {workshop.city}
                </p>
                <p className="text-small text-muted mt-s3 max-w-[36ch]">
                  <T>{workshop.note}</T>
                </p>
                <p className="label-meta mt-s3">{workshop.hours}</p>
                <p className="mt-s4">
                  <a
                    href={`https://mapy.cz/zakladni?q=${encodeURIComponent(`${workshop.street}, ${workshop.city}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-rule label-meta text-ink gap-s2 inline-flex items-center"
                  >
                    <Icon name="mapa" className="size-4" />
                    Zobrazit na mapě
                    <span className="sr-only">(otevře se v novém panelu)</span>
                  </a>
                </p>
              </address>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------------- FAKTURACE */}
      <Section aria-labelledby="fakturacni">
        <div className="grid-sheet items-start">
          <Legend n="03" label="Fakturační údaje" className="col-legend lg:pt-s2" />
          <div className="col-main-wide">
            <h2 id="fakturacni" className="heading-2 max-w-[22ch]">
              <T>Údaje pro smlouvu, objednávku a zadávací řízení</T>
            </h2>
            <DataList items={invoicing} className="mt-s6" />
            <p className="text-small text-muted mt-s5 max-w-[54ch]">
              <T>
                Kopie licencí MK ČR, pojistné smlouvy, certifikátu ISO 9001 a referenční listy k
                jednotlivým akcím posíláme obratem na vyžádání — obvykle do dvou hodin v pracovní
                den.
              </T>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
