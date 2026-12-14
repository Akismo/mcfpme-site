import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { ButtonLink } from '../../ui/ButtonLink.tsx';
import { SITE_CONFIG } from '../../../constants/site.ts';

export const Visit: React.FC = () => {
  return (
    <section aria-labelledby="visite-titre" className="mcf-dark-surface bg-brand py-20 lg:py-24">
      <Container>
        <div className="max-w-3xl">
          <h2
            id="visite-titre"
            className="mb-6 font-display text-4xl leading-[1.1] text-white md:text-5xl"
          >
            Rencontrer l’équipe
          </h2>
          <p className="mb-3 text-lg leading-relaxed text-white">{SITE_CONFIG.address}.</p>
          <p className="mb-10 text-base leading-relaxed text-white">
            {SITE_CONFIG.hours.week}. {SITE_CONFIG.hours.sat}.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <ButtonLink to="/contact" variant="light" className="px-8 py-4">
              Nous contacter
            </ButtonLink>
            <ButtonLink to="/telechargements" variant="outline-light" className="px-8 py-4">
              Préparer mon dossier
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
};
