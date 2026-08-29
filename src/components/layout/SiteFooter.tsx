import Link from 'next/link';

import { Logo } from '@/components/brand/Logo';
import { T } from '@/components/ui/primitives';
import { site } from '@/content/site';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { defaultLocale } from '@/lib/i18n/config';

const t = getDictionary(defaultLocale);

const columns = [
  {
    heading: 'Ateliér',
    links: [
      { href: '/atelier', label: 'O ateliéru' },
      { href: '/lide', label: 'Lidé a licence' },
      { href: '/remeslo', label: 'Řemeslo a metodika' },
      { href: '/kariera', label: 'Kariéra' },
    ],
  },
  {
    heading: 'Práce',
    links: [
      { href: '/realizace', label: 'Realizace' },
      { href: '/sluzby', label: 'Služby' },
      { href: '/zurnal', label: 'Žurnál' },
      { href: '/kontakt', label: 'Poptávka' },
    ],
  },
  {
    heading: 'Právní',
    links: [
      { href: '/ochrana-osobnich-udaju', label: 'Ochrana osobních údajů' },
      { href: '/cookies', label: 'Cookies' },
      { href: '/podminky-uziti', label: 'Podmínky užití' },
      { href: '/pristupnost', label: 'Přístupnost' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer
      data-print="hide"
      className="border-rule bg-sunken grain-block mt-s11 border-t"
      aria-label={t.nav.footer}
    >
      <div className="container-opuka py-s9 lg:py-s10">
        <div className="grid-sheet">
          <div className="col-legend lg:col-span-3">
            <Logo className="text-ink w-[168px]" />
            <p className="text-small text-muted mt-s5 max-w-[30ch]">
              <T>
                Restaurátorský a kamenický ateliér. Kámen, štuk, historické omítky a zdivo — s
                licencí, laboratoří a doloženým postupem.
              </T>
            </p>
            <p className="label-meta mt-s5">{site.claim.toUpperCase()}</p>
          </div>

          <div className="gap-s7 col-span-full grid sm:grid-cols-3 lg:col-start-5 lg:col-end-13">
            {columns.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <h2 className="label-meta border-rule pb-s2 border-b">{column.heading}</h2>
                <ul className="mt-s3 gap-s2 flex flex-col">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="link-rule text-small text-muted hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="border-rule mt-s9 gap-s6 pt-s6 grid border-t sm:grid-cols-2 lg:grid-cols-4">
          {site.workshops.map((workshop) => (
            <address key={workshop.id} className="text-small text-muted not-italic">
              <span className="label-meta text-ink block">{workshop.name}</span>
              <span className="mt-s2 block">
                {workshop.street}
                <br />
                {workshop.zip} {workshop.city}
              </span>
              <span className="text-faint mt-s2 text-micro block">{workshop.hours}</span>
            </address>
          ))}

          <div className="text-small text-muted">
            <span className="label-meta text-ink block">Kontakt</span>
            <a
              href={`tel:${site.contact.phoneHref}`}
              className="link-rule mt-s2 hover:text-ink block py-[3px]"
            >
              {site.contact.phone}
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="link-rule hover:text-ink block py-[3px]"
            >
              {site.contact.email}
            </a>
            <a
              href={`mailto:${site.contact.inquiryEmail}`}
              className="link-rule hover:text-ink block py-[3px]"
            >
              {site.contact.inquiryEmail}
            </a>
          </div>

          <div className="text-small text-muted">
            <span className="label-meta text-ink block">Firemní údaje</span>
            <span className="mt-s2 block">IČO {site.ico}</span>
            <span className="block">DIČ {site.dic}</span>
          </div>
        </div>

        <div className="border-rule mt-s6 gap-s3 pt-s5 flex flex-col border-t sm:flex-row sm:items-center sm:justify-between">
          <p className="label-meta">
            © {new Date().getFullYear()} {site.legalName}
          </p>
          <p className="label-meta">
            Web běží bez marketingových cookies. Analytika bez osobních údajů.
          </p>
        </div>

        {/* OPUKA je autorská studie. Poznámka je součástí webu, ne poznámkou
            v repozitáři — na veřejné adrese se nesmí nikdo splést. */}
        <div className="border-rule mt-s5 pt-s5 border-t">
          <p className="text-micro text-faint max-w-[78ch] leading-relaxed">
            <T>
              Autorská studie. OPUKA není existující firma — název, lidé, realizace i firemní údaje
              jsou vymyšlené a fotografie jsou ilustrační. Web vznikl jako ukázka práce; kontaktní
              údaje záměrně nikam nevedou.
            </T>
          </p>
        </div>
      </div>
    </footer>
  );
}
