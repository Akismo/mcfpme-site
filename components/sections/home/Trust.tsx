import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../../layout/Container.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';

/** Les trois profils correspondent aux trois types de comptes du catalogue. */
const SEGMENTS = [
  {
    name: 'Particuliers et auto-entrepreneurs',
    details: 'Artisans et indépendants exerçant une activité licite.',
    image: '/assets/media/segment-auto-entrepreneurs.jpg',
  },
  {
    name: 'PME et entreprises',
    details: 'SARL, SA et entreprises individuelles légalement constituées.',
    image: '/assets/media/compte-entreprises.jpg',
  },
  {
    name: 'Associations et coopératives',
    details: 'Sociétés coopératives et ONG gérant des fonds collectifs.',
    image: '/assets/media/segment-collectifs.jpg',
  },
];

const [PRINCIPAL, ...AUTRES] = SEGMENTS;

export const Trust: React.FC = () => {
  return (
    <section
      aria-labelledby="trust-titre"
      className="border-y border-line bg-surface py-20 lg:py-24"
    >
      <Container>
        <SectionHeading id="trust-titre" title="Qui nous accompagnons">
          <p>Trois profils de membres, chacun avec son type de compte et ses conditions.</p>
        </SectionHeading>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
          <Link
            to="/produits?tab=comptes"
            className="mcf-card mcf-card-hover group flex flex-col overflow-hidden"
          >
            <img
              src={PRINCIPAL.image}
              alt=""
              width={640}
              height={360}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
            <span className="flex flex-1 flex-col p-6 sm:p-8">
              <span className="mb-2 font-display text-3xl leading-snug text-ink">
                {PRINCIPAL.name}
              </span>
              <span className="text-base leading-relaxed text-body">{PRINCIPAL.details}</span>
              <span className="mt-6 text-sm font-semibold text-brand-dark underline-offset-4 group-hover:underline">
                Voir les comptes mutualistes
              </span>
            </span>
          </Link>

          <ul className="flex flex-col justify-center divide-y divide-ink/15 border-y border-ink/15">
            {AUTRES.map((seg) => (
              <li key={seg.name}>
                <Link
                  to="/produits?tab=comptes"
                  className="group flex items-center gap-5 py-6 sm:gap-6"
                >
                  <img
                    src={seg.image}
                    alt=""
                    width={640}
                    height={360}
                    loading="lazy"
                    className="aspect-square w-24 shrink-0 rounded-md object-cover sm:w-32"
                  />
                  <span className="flex flex-col">
                    <span className="mb-1.5 font-display text-2xl leading-snug text-ink">
                      {seg.name}
                    </span>
                    <span className="text-sm leading-relaxed text-body">{seg.details}</span>
                    <span className="mt-3 text-sm font-semibold text-brand-dark underline-offset-4 group-hover:underline">
                      Voir les comptes mutualistes
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
};
