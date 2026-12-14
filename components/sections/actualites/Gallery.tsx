import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';
import { ACTIVITES } from '../../../constants/content.ts';

/** Galerie des activités, alimentée par le CMS (/admin). */
export const Gallery: React.FC = () => {
  if (ACTIVITES.length === 0) return null;

  return (
    <section aria-labelledby="galerie-titre" className="bg-white py-20 lg:py-24">
      <Container>
        <SectionHeading id="galerie-titre" title="Nos activités en images">
          <p>Rencontres, ateliers et temps forts de la MCF-PME.</p>
        </SectionHeading>

        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {ACTIVITES.map((activite) => (
            <li key={activite.image}>
              <figure>
                <img
                  src={activite.image}
                  alt={activite.legende || 'Activité de la MCF-PME'}
                  width={600}
                  height={600}
                  loading="lazy"
                  className="aspect-square w-full rounded border border-line object-cover"
                />
                {activite.legende && (
                  <figcaption className="mt-2 text-sm leading-snug text-body">
                    {activite.legende}
                  </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};
