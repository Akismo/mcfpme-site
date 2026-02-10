import React from 'react';
import { Container } from '../../layout/Container.tsx';

export const Trust: React.FC = () => {
  const segments = [
    { 
      name: 'PME Mutualistes', 
      details: 'SARL, SA, Entreprises Individuelles', 
      bg: 'bg-white/60',
      image: 'https://images.unsplash.com/photo-1600880210119-7591df4272e5?q=80&w=1000&auto=format&fit=crop'
    },
    { 
      name: 'Collectifs Sociaux', 
      details: 'Coopératives & Associations', 
      bg: 'bg-[#267C3C]/5',
      image: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?q=80&w=1000&auto=format&fit=crop'
    },
    { 
      name: 'Auto-Entrepreneurs', 
      details: 'Artisans & Indépendants', 
      bg: 'bg-white/60',
      image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=1000&auto=format&fit=crop'
    }
  ];

  return (
    <section className="py-32 bg-transparent relative">
      <Container>
        <div className="text-center mb-24">
          <span className="text-[#EC7E2F] font-black text-sm tracking-widest uppercase mb-4 block">Notre Impact Réel</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#267C3C] mb-8">Ils nous font confiance</h2>
          <div className="w-20 h-1.5 bg-[#EC7E2F] mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {segments.map((seg, idx) => (
            <div 
              key={idx} 
              className={`${seg.bg} backdrop-blur-md p-8 rounded-[3.5rem] border border-white/20 hover:shadow-2xl transition-all duration-700 group flex flex-col items-center text-center`}
            >
              <div className="relative mb-10 w-full aspect-square max-w-[240px]">
                <div className="absolute inset-0 bg-[#EC7E2F] rounded-[3rem] rotate-6 group-hover:rotate-12 transition-transform duration-500 opacity-20"></div>
                <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] border-4 border-white shadow-xl z-10">
                  <img 
                    src={seg.image} 
                    alt={seg.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#267C3C]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                    <span className="text-white font-black text-xs uppercase tracking-widest">Partenaire MCF</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10">
                <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-[#267C3C] transition-colors">{seg.name}</h3>
                <p className="text-[#EC7E2F] font-extrabold text-[11px] uppercase tracking-[0.2em] mb-4">
                  {seg.details}
                </p>
                <div className="w-8 h-1 bg-gray-200 mx-auto rounded-full group-hover:w-16 group-hover:bg-[#EC7E2F] transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};