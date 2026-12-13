import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';

const VALUES = [
  {
    title: 'Transparence',
    description: 'Des informations claires et des conditions connues avant tout engagement.',
  },
  {
    title: 'Responsabilité',
    description: 'Des financements adaptés à chaque situation et des engagements tenus.',
  },
  {
    title: 'Proximité',
    description: "Une institution à l’écoute des réalités locales, qui reçoit ses membres à Cocody.",
  },
  {
    title: 'Engagement',
    description: 'Un soutien constant au développement économique des PME ivoiriennes.',
  },
];

export const Values: React.FC = () => {
  return (
    <section
      aria-labelledby="valeurs-titre"
      className="border-y border-line bg-surface py-20 lg:py-24"
    >
      <Container>
        <SectionHeading id="valeurs-titre" title="Nos valeurs">
          <p>Quatre principes guident les relations avec les membres.</p>
        </SectionHeading>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <li key={value.title}>
              <article className="mcf-card h-full p-7">
                <h3 className="mb-3 font-display text-2xl leading-snug text-ink">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-body">{value.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};
