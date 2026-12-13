import React from 'react';
import { Container } from '../../layout/Container.tsx';

const SEGMENTS = [
  { name: 'PME mutualistes', details: 'SARL, SA, entreprises individuelles' },
  { name: 'Collectifs sociaux', details: 'Coopératives et associations' },
  { name: 'Auto-entrepreneurs', details: 'Artisans et indépendants' },
];

export const Trust: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50 border-y border-gray-200">
      <Container>
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-[#267C3C] mb-4">Qui nous accompagnons</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Nos produits sont conçus pour trois profils d'emprunteurs, avec des conditions adaptées à
            leur cycle d'activité.
          </p>
        </div>

        <dl className="mt-10 divide-y divide-gray-200 border-t border-gray-200">
          {SEGMENTS.map((seg) => (
            <div key={seg.name} className="py-5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
              <dt className="font-bold text-gray-900 sm:w-64">{seg.name}</dt>
              <dd className="text-gray-600">{seg.details}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
};
