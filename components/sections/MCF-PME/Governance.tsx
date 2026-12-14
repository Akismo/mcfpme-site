import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';

const ORGANES = [
  'L’Assemblée générale',
  'Le Conseil d’administration',
  'Le Comité de crédit',
  'Le Comité de surveillance et de contrôle',
];

/** Les quatre organes statutaires, tels que publiés par la MCF-PME. */
export const Governance: React.FC = () => {
  return (
    <section aria-labelledby="gouvernance-titre" className="bg-white py-20 lg:py-24">
      <Container>
        <div className="max-w-3xl">
          <SectionHeading id="gouvernance-titre" title="Gouvernance">
            <p>La MCF-PME est composée de quatre organes.</p>
          </SectionHeading>

          <ul className="mt-10 border-y border-line">
            {ORGANES.map((organe) => (
              <li key={organe} className="border-b border-line py-5 last:border-b-0">
                <p className="font-display text-2xl leading-snug text-ink md:text-3xl">{organe}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
};
