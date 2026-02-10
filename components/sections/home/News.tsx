import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { Button } from '../../ui/Button.tsx';

interface NewsItem {
  id: number;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
}

const NEWS_DATA: NewsItem[] = [
  {
    id: 1,
    category: "Institutionnel",
    date: "12 Mai 2024",
    title: "Signature de partenariat avec le Groupement des PME",
    excerpt: "Une nouvelle alliance stratégique pour faciliter l'accès au crédit des entreprises locales.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    category: "Produit",
    date: "05 Mai 2024",
    title: "Lancement du nouveau Pack 'Croissance Artisan'",
    excerpt: "Un produit d'épargne et de crédit spécifiquement conçu pour les artisans indépendants d'Abidjan.",
    image: "https://images.unsplash.com/photo-1542744094-24638eff58bb?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    category: "Événement",
    date: "28 Avril 2024",
    title: "Participation au Forum de l'Entrepreneuriat Ivoirien",
    excerpt: "Retour sur notre intervention concernant le financement des startups en phase d'amorçage.",
    image: "https://images.unsplash.com/photo-1475721027187-402ad2989a3b?q=80&w=800&auto=format&fit=crop"
  }
];

export const News: React.FC = () => {
  return (
    <section className="py-32 bg-transparent">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-[#EC7E2F] font-black text-sm tracking-widest uppercase mb-4 block">Actualités</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#267C3C] leading-tight tracking-tighter">
              Restez au cœur de notre <span className="text-[#EC7E2F]">actualité financière</span>
            </h2>
          </div>
          <Button variant="outline" className="hidden md:flex">Toutes les actualités</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {NEWS_DATA.map((item) => (
            <div key={item.id} className="group bg-white/40 backdrop-blur-md rounded-[2.5rem] border border-white/20 overflow-hidden transition-premium hover:shadow-2xl hover:bg-white/60">
              <div className="relative h-60 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md text-[#267C3C] text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg">
                    {item.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <div className="text-[#EC7E2F] text-[10px] font-black uppercase tracking-widest mb-3">
                  {item.date}
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-4 group-hover:text-[#267C3C] transition-colors line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                  {item.excerpt}
                </p>
                <button className="flex items-center text-[#267C3C] font-black text-[10px] uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                  Lire la suite
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 md:hidden">
          <Button variant="outline" className="w-full">Toutes les actualités</Button>
        </div>
      </Container>
    </section>
  );
};