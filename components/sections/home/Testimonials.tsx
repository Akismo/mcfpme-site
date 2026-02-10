import React from 'react';
import { Container } from '../../layout/Container.tsx';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  image: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Amadou Kone",
    role: "Directeur Général",
    company: "Ivoire BTP SARL",
    quote: "Grâce au financement sur bon de commande de la MCF-PME, nous avons pu honorer nos contrats publics sans tension de trésorerie. C'est un partenaire qui comprend réellement nos défis.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop"
  },
  {
    name: "Sarah Diop",
    role: "Fondatrice",
    company: "Atelier Mode & Co",
    quote: "L'ouverture de mon compte mutualiste a été d'une simplicité remarquable. Le suivi personnalisé m'a permis de structurer mon épargne et de préparer mon expansion en toute sérénité.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop"
  },
  {
    name: "Jean-Marc Koffi",
    role: "Exploitant Agricole",
    company: "Coopérative Agripure",
    quote: "Le crédit AGR a changé la donne pour ma petite exploitation. J'ai pu acquérir du matériel moderne et doubler ma productivité en seulement une saison. Je recommande vivement !",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&h=150&auto=format&fit=crop"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <Container>
        <div className="text-center mb-20">
          <span className="text-[#EC7E2F] font-black text-sm tracking-widest uppercase mb-4 block">Success Stories</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#267C3C]">Ce que disent nos membres</h2>
          <div className="w-24 h-1.5 bg-[#EC7E2F] mx-auto mt-8 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {TESTIMONIALS.map((t, i) => (
            <div 
              key={i} 
              className="bg-[#F4F4F4] p-10 rounded-[3rem] relative group hover:bg-[#267C3C] transition-all duration-500 animate-fadeIn"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <div className="absolute top-10 right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                <svg className="w-16 h-16 text-[#EC7E2F]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              <div className="relative z-10 h-full flex flex-col">
                <div className="flex-grow">
                  <p className="text-gray-600 text-lg italic leading-relaxed mb-10 group-hover:text-white/90 transition-colors">
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-md">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 group-hover:text-white transition-colors">{t.name}</h4>
                    <p className="text-xs font-bold text-[#EC7E2F] uppercase tracking-wider">{t.role}, {t.company}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};