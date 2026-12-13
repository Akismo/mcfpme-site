import React from 'react';
import { Container } from '../../layout/Container.tsx';

export const Team: React.FC = () => {
  return (
    <section className="pb-32">
      <Container>
        <div className="bg-[#F4F4F4] rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
          <h3 className="text-3xl font-black text-gray-900 mb-8">L'Équipe Opérationnelle</h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Portée par des experts du financement et de l'entrepreneuriat, notre équipe travaille
            quotidiennement pour transformer vos défis en opportunités de croissance.
          </p>
        </div>
      </Container>
    </section>
  );
};
