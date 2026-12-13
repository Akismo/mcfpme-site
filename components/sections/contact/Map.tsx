import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { SITE_CONFIG } from '../../../constants/site.ts';

export const Map: React.FC = () => {
  return (
    <section aria-labelledby="trouver-titre" className="border-y border-line bg-surface py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-14">
          <h2
            id="trouver-titre"
            className="font-display text-4xl leading-[1.1] text-brand-dark md:text-5xl"
          >
            Nous trouver
          </h2>
          <div>
            <address className="not-italic text-lg leading-relaxed text-body">
              {SITE_CONFIG.address}.
              <br />
              Repère : {SITE_CONFIG.plusCode}.
            </address>
            <a
              href={SITE_CONFIG.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mcf-target mt-6 inline-flex items-center text-sm font-semibold text-brand-dark underline underline-offset-4 hover:text-brand"
            >
              Ouvrir l’itinéraire
              <span className="sr-only"> (s’ouvre dans un nouvel onglet)</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
