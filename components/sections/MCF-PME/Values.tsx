import React from 'react';
import { Container } from '../../layout/Container.tsx';

const VALUES = [
  {
    title: "Transparence",
    description: "Informations claires, conditions connues, relation de confiance absolue avec nos membres.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    )
  },
  {
    title: "Responsabilité",
    description: "Financements adaptés et respect rigoureux des engagements pour une croissance pérenne.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  {
    title: "Proximité",
    description: "Une institution à l’écoute des réalités locales et présente au cœur de l'écosystème.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  },
  {
    title: "Engagement",
    description: "Soutien indéfectible au développement économique national et à l'épanouissement des PME.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  }
];

export const Values: React.FC = () => {
  return (
    <section className="py-32 bg-gray-50">
      <Container>
        <div className="text-center mb-24">
          <h2 className="text-4xl font-black text-[#267C3C] mb-6 uppercase tracking-tighter">Nos Valeurs</h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium">L'ADN de notre institution repose sur quatre piliers fondamentaux qui guident chacune de nos actions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUES.map((v, i) => (
            <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 group border border-gray-100">
              <div className="w-16 h-16 bg-[#F4F4F4] text-[#267C3C] rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#EC7E2F] group-hover:text-white transition-all duration-300">
                {v.icon}
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">{v.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};