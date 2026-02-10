import React from 'react';

export const PartnerBanner: React.FC = () => {
  // Liste de logos d'entreprises partenaires (Logos stylisés pour l'Afrique de l'Ouest / Finance)
  const partners = [
    { name: "CIE", logo: "https://i.postimg.cc/mD8xGvX2/cie-logo.png" },
    { name: "SODECI", logo: "https://i.postimg.cc/tTfX9v9M/sodeci.png" },
    { name: "SITARAIL", logo: "https://i.postimg.cc/vH4v9f6W/sitarail.png" },
    { name: "PORT ABIDJAN", logo: "https://i.postimg.cc/K8L9kL6P/paa.png" },
    { name: "BOLLORE", logo: "https://i.postimg.cc/qR8v7G7g/bollore.png" },
    { name: "SOCIETE GENERALE", logo: "https://i.postimg.cc/3R9f6F6f/sgci.png" },
    { name: "ORANGE", logo: "https://i.postimg.cc/6p6Z4yX4/orange.png" },
    { name: "MTN", logo: "https://i.postimg.cc/Xv8z5z5z/mtn.png" },
  ];

  // Doubler la liste pour un défilement infini fluide
  const scrollItems = [...partners, ...partners, ...partners];

  return (
    <div className="py-16 bg-transparent border-y border-black/5 overflow-hidden relative">
      {/* Masquage par dégradé aux extrémités avec la couleur #ECE7DF */}
      <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[#ECE7DF] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-[#ECE7DF] to-transparent z-10 pointer-events-none"></div>
      
      <div className="flex animate-scroll whitespace-nowrap items-center">
        {scrollItems.map((partner, idx) => (
          <div 
            key={idx} 
            className="flex flex-col items-center justify-center mx-16 group cursor-default"
          >
            <div className="h-16 w-auto flex items-center justify-center filter grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 transform group-hover:scale-110">
              {/* Utilisation de placeholders pro si les liens postimg ne sont pas dispo, sinon img directe */}
              <img 
                src={partner.logo} 
                alt={partner.name} 
                className="h-full w-auto object-contain max-w-[140px]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://via.placeholder.com/150x60/267C3C/FFFFFF?text=${partner.name}`;
                }}
              />
            </div>
            <span className="mt-4 text-[9px] font-black text-gray-400 uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-all duration-500">
              Partenaire Certifié
            </span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
          width: fit-content;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};