import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { ButtonLink } from '../../ui/ButtonLink.tsx';
import { SITE_CONFIG } from '../../../constants/site.ts';

export const CTA: React.FC = () => {
  return (
    <section aria-labelledby="cta-titre" className="mcf-dark-surface bg-brand py-20 lg:py-24">
      <Container>
        <div className="max-w-3xl">
          <h2
            id="cta-titre"
            className="mb-6 font-display text-4xl leading-[1.1] text-white md:text-5xl"
          >
            Parlez-nous de votre projet
          </h2>
          <p className="mb-3 text-lg leading-relaxed text-white">
            Appelez ou passez nous voir au siège, à Cocody. Pour gagner du temps, consultez avant
            votre visite les pièces à fournir.
          </p>
          <p className="mb-10 flex flex-col gap-1 text-base leading-relaxed text-white sm:flex-row sm:flex-wrap sm:gap-x-6">
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="font-semibold underline underline-offset-4 tabular-nums"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
            <span>{SITE_CONFIG.hours.week}</span>
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <ButtonLink to="/contact" variant="light" className="px-8 py-4">
              Prendre contact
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
