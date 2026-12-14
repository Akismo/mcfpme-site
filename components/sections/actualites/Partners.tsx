import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';
import { PARTENAIRES } from '../../../constants/content.ts';

/** Partenaires affichés uniquement lorsqu’un logo et un nom sont fournis. */
export const Partners: React.FC = () => {
  if (PARTENAIRES.length === 0) return null;

  return (
    <section
      aria-labelledby="partenaires-titre"
      className="border-y border-line bg-surface py-20 lg:py-24"
    >
      <Container>
        <SectionHeading id="partenaires-titre" title="Partenaires">
          <p>Les organisations qui accompagnent les PME aux côtés de la MCF-PME.</p>
        </SectionHeading>

        <ul className="mt-12 flex flex-wrap items-center gap-6">
          {PARTENAIRES.map((partenaire) => {
            const logo = partenaire.logo && (
              <img
                src={partenaire.logo}
                alt={partenaire.nom}
                height={80}
                loading="lazy"
                className="h-20 w-auto"
              />
            );

            return (
              <li key={partenaire.nom}>
                {partenaire.url ? (
                  <a
                    href={partenaire.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mcf-target inline-flex items-center rounded border border-line bg-white px-6 py-4"
                  >
                    {logo}
                    <span className="sr-only"> (s’ouvre dans un nouvel onglet)</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded border border-line bg-white px-6 py-4">
                    {logo}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
};
