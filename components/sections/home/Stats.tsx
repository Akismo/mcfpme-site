import React from 'react';
import { Container } from '../../layout/Container.tsx';

export const Stats: React.FC = () => {
  return (
    <section className="py-24 bg-[#267C3C] text-white relative overflow-hidden">
      <div className="absolute inset-0 mcf-diagonal-stripes opacity-10"></div>
      <Container className="relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-16 text-center">
          <div className="space-y-3">
            <div className="text-6xl font-black text-[#EC7E2F] mb-1">10+</div>
            <div className="text-[#BEDBC8] font-bold uppercase tracking-widest text-[10px]">Années d'expertise</div>
          </div>
          <div className="space-y-3">
            <div className="text-6xl font-black text-[#EC7E2F] mb-1">5k+</div>
            <div className="text-[#BEDBC8] font-bold uppercase tracking-widest text-[10px]">Membres Actifs</div>
          </div>
          <div className="space-y-3">
            <div className="text-6xl font-black text-[#EC7E2F] mb-1">100%</div>
            <div className="text-[#BEDBC8] font-bold uppercase tracking-widest text-[10px]">Engagement Local</div>
          </div>
          <div className="space-y-3">
            <div className="text-6xl font-black text-[#EC7E2F] mb-1">50B</div>
            <div className="text-[#BEDBC8] font-bold uppercase tracking-widest text-[10px]">FCFA de Crédits</div>
          </div>
        </div>
      </Container>
    </section>
  );
};