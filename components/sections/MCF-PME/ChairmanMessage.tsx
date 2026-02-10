import React from 'react';
import { Container } from '../../layout/Container.tsx';

export const ChairmanMessage: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Portrait du PCA */}
          <div className="w-full lg:w-2/5 relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#EC7E2F]/10 rounded-full blur-3xl"></div>
            <div className="relative group">
              <div className="absolute inset-0 bg-[#267C3C] rounded-[3rem] rotate-3 group-hover:rotate-6 transition-transform duration-500 opacity-10"></div>
              <div className="relative z-10 overflow-hidden rounded-[2.5rem] border-8 border-white shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop" 
                  alt="Président du Conseil d'Administration" 
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 p-6 bg-white rounded-3xl shadow-xl border border-gray-100 z-20 hidden md:block animate-bounce-slow">
                <div className="text-[#267C3C] font-black text-xs uppercase tracking-widest mb-1">Vision 2025</div>
                <div className="text-gray-400 text-[10px] font-bold">Cap sur l'Excellence</div>
              </div>
            </div>
          </div>

          {/* Message du PCA */}
          <div className="w-full lg:w-3/5">
            <span className="inline-block px-4 py-1.5 bg-[#EC7E2F] text-white text-[10px] font-black rounded-full uppercase tracking-[0.2em] mb-8 shadow-lg shadow-orange-900/20">
              Le Mot du Président
            </span>
            
            <h2 className="text-4xl md:text-5xl font-black text-[#267C3C] mb-8 leading-tight tracking-tighter">
              Bâtir un écosystème financier <span className="text-gray-400">résilient pour nos entrepreneurs.</span>
            </h2>

            <div className="relative mb-10">
              <svg className="absolute -top-6 -left-8 w-16 h-16 text-[#BEDBC8] opacity-40" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-xl md:text-2xl font-medium text-gray-700 leading-relaxed italic relative z-10">
                "Notre engagement envers les PME ivoiriennes ne se limite pas au simple financement. Nous construisons une relation de confiance mutuelle pour transformer chaque défi en une opportunité de croissance durable."
              </p>
            </div>

            <div className="space-y-6 text-gray-600 leading-relaxed text-lg mb-12">
              <p>
                Depuis notre création, la <strong>MCF-PME</strong> s'est donnée pour mission d'être le catalyseur de la réussite économique locale. En tant que Président, je veille à ce que nos valeurs de mutualisme et de proximité restent au cœur de chaque décision.
              </p>
              <p>
                Nous croyons fermement que la vitalité de la Côte d'Ivoire repose sur la force de ses entrepreneurs. C'est pourquoi nous innovons sans cesse pour vous offrir des solutions agiles, transparentes et adaptées aux réalités de notre marché.
              </p>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-16 h-px bg-gray-200"></div>
              <div>
                <h4 className="font-black text-gray-900 text-xl">M. Jean-Paul KOFFI</h4>
                <p className="text-[#EC7E2F] font-black text-xs uppercase tracking-widest">Président du Conseil d'Administration</p>
              </div>
            </div>
          </div>
          
        </div>
      </Container>
    </section>
  );
};