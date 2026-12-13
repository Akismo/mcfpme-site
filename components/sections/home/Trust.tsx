import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { Reveal } from '../../ui/Reveal.tsx';

const SEGMENTS = [
  { name: 'PME mutualistes', details: 'SARL, SA, entreprises individuelles' },
  { name: 'Collectifs sociaux', details: 'Coopératives et associations' },
  { name: 'Auto-entrepreneurs', details: 'Artisans et indépendants' },
];

export const Trust: React.FC = () => {
  return (
    <section className="py-24 lg:py-28 bg-surface border-y border-line">
      <Container>
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl text-brand leading-[1.1] mb-5">
              Qui nous accompagnons
            </h2>
            <p className="text-[#4B5563] text-lg leading-relaxed">
              Nos produits sont conçus pour trois profils d'emprunteurs, avec des conditions
              adaptées à leur cycle d'activité.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEGMENTS.map((seg, index) => (
            <Reveal key={seg.name} className="h-full" delay={index * 80}>
              <article className="mcf-card mcf-card-hover h-full flex flex-col p-7 sm:p-8">
                <span className="block h-0.5 w-6 bg-[#B45309] mb-6" aria-hidden="true" />
                <h3 className="font-display text-2xl text-ink leading-snug mb-2">{seg.name}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{seg.details}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
