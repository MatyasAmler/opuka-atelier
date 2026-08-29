import Link from 'next/link';

import { ButtonLink, Legend, Section, T } from '@/components/ui/primitives';
import { navItems } from '@/content/navigation';
import { site } from '@/content/site';

export const metadata = {
  title: 'Stránka nenalezena',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Section className="!py-s11">
      <div className="grid-sheet items-start">
        <Legend n="404" label="Chybí článek" className="col-legend lg:pt-s2" />

        <div className="col-main">
          <h1 className="heading-1 max-w-[18ch]">
            <T>Tady měl být kus stránky. Není — a my nevíme, kam se poděl.</T>
          </h1>
          <p className="lead mt-s5 max-w-[46ch]">
            <T>
              Stává se to i na fasádách. Když chybí článek, hledá se nejdřív v archivu, pak
              v deponii a nakonec se doplní podle nálezu. U webu je to jednodušší — zkuste některý
              z odkazů níž.
            </T>
          </p>

          <div className="mt-s7 flex flex-wrap items-center gap-s5">
            <ButtonLink href="/" size="lg" withArrow>
              Zpátky na začátek
            </ButtonLink>
            <a href={`tel:${site.contact.phoneHref}`} className="link-rule text-small text-ink">
              Nebo rovnou zavolejte: {site.contact.phone}
            </a>
          </div>
        </div>

        <nav aria-label="Rozcestník" className="col-span-full mt-s8 lg:col-start-11 lg:col-end-13 lg:mt-0">
          <p className="label-meta border-rule border-b pb-s2">Kam nejčastěji</p>
          <ul className="mt-s3 flex flex-col gap-s2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-rule text-small text-muted hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/kontakt" className="link-rule text-small text-accent">
                Poptávka
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </Section>
  );
}
