import React from 'react';
import { Container } from '../../layout/Container.tsx';

const GALLERY_IMAGES = [
  { 
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop', 
    title: 'Notre Siège Social', 
    category: 'Locaux' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=800&auto=format&fit=crop', 
    title: 'Équipe Conseil', 
    category: 'Collaborateurs' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop', 
    title: 'Séminaire Stratégique', 
    category: 'Événements' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop', 
    title: 'Espace Accueil Membres', 
    category: 'Locaux' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop', 
    title: 'Atelier de Financement', 
    category: 'Formation' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop', 
    title: 'Remise de Crédit Campagne', 
    category: 'Impact' 
  },
];

export const MediaLibrary: React.FC = () => {
  return (
    <section className="py-32 bg-transparent relative overflow-hidden">
      <Container>
        <div className="text-center mb-20">
          <span className="text-[#EC7E2F] font-black text-sm tracking-widest uppercase mb-4 block">Médiathèque</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#267C3C] mb-6 tracking-tighter">L'Agence en <span className="text-[#EC7E2F]">images</span></h2>
          <div className="w-20 h-1.5 bg-[#EC7E2F] mx-auto rounded-full"></div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <div 
              key={idx} 
              className="relative group rounded-[2.5rem] overflow-hidden break-inside-avoid shadow-sm hover:shadow-2xl transition-all duration-700"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#267C3C]/90 via-[#267C3C]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-[#BEDBC8] text-[9px] font-black uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {img.category}
                </span>
                <h4 className="text-white font-black text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                  {img.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="px-12 py-5 bg-white/50 backdrop-blur-xl border border-white/30 rounded-2xl text-[#267C3C] font-black text-xs uppercase tracking-[0.2em] hover:bg-[#267C3C] hover:text-white transition-premium shadow-xl">
            Explorer toute la galerie
          </button>
        </div>
      </Container>
    </section>
  );
};