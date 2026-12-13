import React from 'react';
import { Container } from '../../layout/Container.tsx';

export const Governance: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute left-0 top-0 w-1/2 h-full bg-[#267C3C]/5 -skew-x-12 -translate-x-1/4"></div>
      
      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center mb-32">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-black text-[#267C3C] mb-10 leading-tight">Une Gouvernance <br/><span className="text-[#B45309]">Exemplaire</span></h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Pour assurer la sécurité des fonds et la pertinence de nos décisions, la MCF-PME s'appuie sur une structure de gouvernance rigoureuse et transparente.
            </p>
            <div className="space-y-6">
              {[
                "Prise de décision collégiale",
                "Audit régulier des procédures",
                "Conformité aux normes financières",
                "Indépendance des comités de validation"
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="w-6 h-6 bg-[#267C3C] text-white rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="font-bold text-gray-800">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="grid grid-cols-1 gap-6">
              <div className="bg-[#267C3C] p-8 rounded-3xl text-white shadow-xl transform hover:-translate-y-2 transition-all">
                <h4 className="text-xl font-black mb-2">Président du Conseil d’Administration (PCA)</h4>
                <p className="text-[#D8E9DF] text-sm font-bold uppercase tracking-widest">Vision & Stratégie Institutionnelle</p>
              </div>
              <div className="bg-white p-8 rounded-3xl text-gray-900 shadow-xl border border-gray-100 transform hover:-translate-y-2 transition-all">
                <h4 className="text-xl font-black mb-2 text-[#267C3C]">Comité des Affaires Financières (CAF)</h4>
                <p className="text-[#B45309] text-sm font-bold uppercase tracking-widest">Surveillance & Rigueur Budgétaire</p>
              </div>
              <div className="bg-white p-8 rounded-3xl text-gray-900 shadow-xl border border-gray-100 transform hover:-translate-y-2 transition-all">
                <h4 className="text-xl font-black mb-2 text-[#267C3C]">Comité de Crédit</h4>
                <p className="text-[#B45309] text-sm font-bold uppercase tracking-widest">Validation & Gestion du Risque</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};