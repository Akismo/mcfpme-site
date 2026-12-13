import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { ButtonLink } from '../../ui/ButtonLink.tsx';

export const Mission: React.FC = () => {
  return (
    <section aria-labelledby="mission-titre" className="bg-white py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2
            id="mission-titre"
            className="font-display text-4xl leading-[1.1] text-brand-dark md:text-5xl"
          >
            Notre mission
          </h2>
          <div>
            <p className="font-display text-3xl leading-snug text-ink md:text-4xl">
              Accompagner durablement les PME ivoiriennes grâce à des solutions financières
              accessibles, responsables et adaptées.
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-body">
              Cette mission se traduit par trois familles de services : des crédits, des
              formules d’épargne et des comptes mutualistes.
            </p>
            <ButtonLink to="/produits" variant="outline" className="mt-8">
              Voir nos solutions
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
};
