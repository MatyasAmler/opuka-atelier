import Image from 'next/image';

import procesVez from '@/assets/img/proces-vez.jpg';
import matVrstvy from '@/assets/img/mat-vrstvy.jpg';

import { Reveal, Stagger } from '@/components/motion/Reveal';
import { Breadcrumbs } from '@/components/ui/navigation';
import {
  ButtonLink,
  Legend,
  Note,
  PlateCaption,
  Section,
  SectionHeader,
  T,
} from '@/components/ui/primitives';
import { glossary, phases } from '@/content/process';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Řemeslo a metodika',
  description:
    'Sedm fází obnovy památky od prvního ohledání po následnou péči. Co se v každé fázi rozhoduje, co se v ní nejčastěji pokazí a kdo za ni odpovídá. Se slovníčkem pojmů.',
  path: '/remeslo',
});

export default function CraftPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Řemeslo', path: '/remeslo' }])),
        }}
      />

      <Section className="!pb-s7">
        <Breadcrumbs items={[{ name: 'Řemeslo', href: '/remeslo' }]} className="mb-s7" />

        <div className="grid-sheet items-end">
          <Legend n="ME" label="Metodika" className="col-legend lg:pb-s2" />
          <div className="col-main-wide">
            <h1 className="heading-1 max-w-[16ch]">
              Sedm fází obnovy a to, co se v každé z nich dá pokazit
            </h1>
            <p className="lead mt-s5 max-w-[52ch]">
              <T>
                Tuhle stránku píšeme hlavně pro architekty a projektanty. Ale je psaná tak, aby ji
                přečetl i vlastník, který dostal závazné stanovisko a neví, co bude dál. Pošlete ji
                dál — proto tu je.
              </T>
            </p>
          </div>
        </div>
      </Section>

      <div className="container-opuka">
        <Reveal as="figure" y={1}>
          <Image
            src={procesVez}
            alt="Gotická věž obestavěná lešením v průběhu restaurátorského zásahu"
            placeholder="blur"
            priority
            sizes="(min-width: 1416px) 1272px, (min-width: 1024px) calc(100vw - 6rem), (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
            className="aspect-[21/9] w-full object-cover"
          />
          <PlateCaption code="AK-201">
            <T>
              Vodárenská věž v Kolíně, 2023. Lešení stojí až od páté fáze — první čtyři se dějí v
              laboratoři, v archivu a u jednacího stolu.
            </T>
          </PlateCaption>
        </Reveal>
      </div>

      {/* ------------------------------------------------------------ FÁZE */}
      <Section aria-labelledby="faze" className="!pb-s8">
        <SectionHeader
          id="faze"
          n="01"
          legend="Postup"
          title="Od prvního ohledání po kontrolu za deset let"
          lead="Pořadí není libovolné. Každá fáze produkuje rozhodnutí, bez kterého ta další nemá o co se opřít."
        />
      </Section>

      <Stagger as="ol">
        {phases.map((phase, index) => (
          <li key={phase.n}>
            <Section className="border-rule !py-s8 border-t" aria-labelledby={`faze-${phase.n}`}>
              <div className="grid-sheet items-start">
                <div className="col-legend lg:pt-s2">
                  <p className="display-1 text-rule-strong !text-h1 leading-none">{phase.n}</p>
                  <p className="label-meta mt-s3">{phase.duration}</p>
                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-5 lg:col-end-11' : 'col-main'}>
                  <h3 id={`faze-${phase.n}`} className="heading-2 max-w-[20ch]">
                    <T>{phase.title}</T>
                  </h3>
                  <p className="lead mt-s4 max-w-[46ch]">
                    <T>{phase.lead}</T>
                  </p>
                  <div className="text-muted mt-s5 gap-s4 flex max-w-[58ch] flex-col">
                    {phase.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>
                        <T>{paragraph}</T>
                      </p>
                    ))}
                  </div>

                  <Note
                    title={`Nejčastější chyba — ${phase.risk.title}`}
                    className="mt-s6 max-w-[58ch]"
                  >
                    <T>{phase.risk.text}</T>
                  </Note>
                </div>

                <div className="mt-s5 lg:pt-s2 col-span-full lg:col-start-11 lg:col-end-13 lg:mt-0">
                  <p className="label-meta">Kdo za to odpovídá</p>
                  <p className="text-small text-ink mt-s1">
                    <T>{phase.who}</T>
                  </p>
                </div>
              </div>
            </Section>
          </li>
        ))}
      </Stagger>

      {/* -------------------------------------------------------- MATERIÁL */}
      <Section className="bg-surface grain-block" aria-labelledby="material">
        <div className="grid-sheet items-center">
          <div className="col-span-full lg:col-start-1 lg:col-end-6">
            <Image
              src={matVrstvy}
              alt="Odpadající vrstvy nátěru odkrývající starší vápennou omítku"
              placeholder="blur"
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-[3/2] w-full object-cover"
            />
            <PlateCaption>
              <T>
                Stratigrafie v řezu: pod novodobým nátěrem tři starší vrstvy. Podle nich se
                rozhoduje, na kterou etapu se obnova vrátí.
              </T>
            </PlateCaption>
          </div>

          <div className="mt-s7 col-span-full lg:col-start-7 lg:col-end-13 lg:mt-0">
            <h2 id="material" className="heading-2 max-w-[20ch]">
              <T>Proč vápno a proč skoro nikdy cement</T>
            </h2>
            <div className="text-muted mt-s5 gap-s4 flex max-w-[52ch] flex-col">
              <p>
                <T>
                  Historické zdivo nemá izolaci proti zemní vlhkosti. Voda do něj vzlíná a musí
                  někudy odejít — a v původní konstrukci k tomu slouží spára. Vápenná malta je měkčí
                  a propustnější než kámen, takže vlhkost odchází přednostně skrz ni.
                </T>
              </p>
              <p>
                <T>
                  Cementová malta má difuzní odpor několikanásobně vyšší. Vlhkost jí neprojde a
                  hledá si jinou cestu — a jediná zbývající vede skrz kámen. Sůl pak krystalizuje
                  těsně pod povrchem a odtrhává ho po vrstvách.
                </T>
              </p>
              <p>
                <T>
                  Je to stejná logika jako u pojistky v obvodu. Chcete, aby se v případě přetížení
                  zničil ten nejlevnější a nejsnáz vyměnitelný prvek. U zdiva je to spára.
                </T>
              </p>
            </div>
            <div className="mt-s6">
              <ButtonLink
                href="/zurnal/proc-se-vapenna-malta-neda-nahradit-cementem"
                variant="outline"
                withArrow
              >
                Celý text o vápně a cementu
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------------- SLOVNÍČEK */}
      <Section aria-labelledby="slovnicek">
        <SectionHeader
          id="slovnicek"
          n="02"
          legend="Slovníček"
          title="Pojmy, které uslyšíte na kontrolním dnu"
          lead="Odborný jazyk nemá být bariéra. Tady je osm pojmů, které v naší dokumentaci potkáte nejčastěji."
        />

        <dl className="border-rule mt-s8 gap-x-s8 grid border-t sm:grid-cols-2">
          {glossary.map((item) => (
            <div key={item.term} className="border-rule py-s5 border-b">
              <dt className="heading-3">{item.term}</dt>
              <dd className="text-small text-muted mt-s2 max-w-[46ch]">
                <T>{item.definition}</T>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section className="!pt-0">
        <div className="border-rule grid-sheet pt-s7 items-end border-t">
          <Legend label="Konzultace" className="col-legend lg:pb-s2" />
          <div className="col-main">
            <p className="heading-2 max-w-[24ch]">
              <T>
                Máte projekt od někoho jiného a chcete druhý názor? Přečteme ho a řekneme, co v něm
                nesedí.
              </T>
            </p>
            <div className="mt-s6">
              <ButtonLink href="/kontakt" size="lg" withArrow>
                Napsat nám
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
