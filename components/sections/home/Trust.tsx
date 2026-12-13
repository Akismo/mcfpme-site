import React from 'react';
import { Container } from '../../layout/Container.tsx';

export const Trust: React.FC = () => {
  const segments: Array<{ name: string; details: string; bg: string; image?: string }> = [
    { 
      name: 'PME Mutualistes', 
      details: 'SARL, SA, Entreprises Individuelles', 
      bg: 'bg-white/60'
    },
    { 
      name: 'Collectifs Sociaux', 
      details: 'Coopératives & Associations', 
      bg: 'bg-[#267C3C]/5',
      image: '/assets/media/segment-collectifs.jpg'
    },
    { 
      name: 'Auto-Entrepreneurs', 
      details: 'Artisans & Indépendants', 
      bg: 'bg-white/60',
      image: '/assets/media/segment-auto-entrepreneurs.jpg'
    }
  ];

  return (
    <section className="py-32 bg-transparent relative">
      <Container>
        <div className="text-center mb-24">
          <span className="text-[#B45309] font-black text-sm tracking-widest uppercase mb-4 block">Notre Impact Réel</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#267C3C] mb-8">Ils nous font confiance</h2>
          <div className="w-20 h-1.5 bg-[#B45309] mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {segments.map((seg, idx) => (
            <div 
              key={idx} 
              className={`${seg.bg} backdrop-blur-md p-8 rounded-3xl border border-white/20 hover:shadow-2xl transition-all duration-700 group flex flex-col items-center text-center`}
            >
              <div className="relative mb-10 w-full aspect-square max-w-[240px]">
                <div className="absolute inset-0 bg-[#B45309] rounded-3xl rotate-6 group-hover:rotate-12 transition-transform duration-500 opacity-20"></div>
                <div className="relative h-full w-full overflow-hidden rounded-2xl border-4 border-white shadow-xl z-10">
                  {seg.image ? (
                    <img 
                      src={seg.image} 
                      alt=""
                      width={480}
                      height={480}
                      loading="lazy"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#267C3C] to-[#1a5629] flex items-center justify-center" aria-hidden="true">
                      <svg className="w-16 h-16 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
                      </svg>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#267C3C]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                    <span className="text-white font-black text-xs uppercase tracking-widest">{seg.name}</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10">
                <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-[#267C3C] transition-colors">{seg.name}</h3>
                <p className="text-[#B45309] font-extrabold text-xs uppercase tracking-[0.2em] mb-4">
                  {seg.details}
                </p>
                <div className="w-8 h-1 bg-gray-200 mx-auto rounded-full group-hover:w-16 group-hover:bg-[#B45309] transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};