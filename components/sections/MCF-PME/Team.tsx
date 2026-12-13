import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';

export const Team: React.FC = () => {
  return (
    <section
      aria-labelledby="equipe-titre"
      className="border-y border-line bg-surface py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <SectionHeading id="equipe-titre" title="L’équipe opérationnelle" />
          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed text-body">
              Portée par des experts du financement et de l’entrepreneuriat, notre équipe travaille
              quotidiennement pour transformer vos défis en opportunités de croissance.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
