import React from 'react';

export const Map: React.FC = () => {
  const mapLink = "https://maps.app.goo.gl/vBrrmJFTes2U3QGV6";

  return (
    <section className="bg-white">
      <div className="h-[500px] w-full relative group overflow-hidden">
        {/* Decorative Background for Map Area */}
        <div className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-1000">
          <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop" 
            alt="Contexte géographique Abidjan" 
            className="w-full h-full object-cover opacity-60" 
          />
        </div>

        {/* Interactive Overlay Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>

        <div className="absolute inset-0 flex items-center justify-center p-4">
          <a 
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/95 backdrop-blur-xl p-8 md:p-12 rounded-[4rem] shadow-3xl flex flex-col md:flex-row items-center gap-8 md:gap-12 animate-fadeIn hover:scale-105 transition-all duration-500 border border-white group/card"
          >
            <div className="w-24 h-24 bg-[#EC7E2F] rounded-[2rem] flex items-center justify-center text-white shadow-2xl shadow-orange-900/40 transform transition-transform group-hover/card:rotate-12 group-hover/card:scale-110">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="text-center md:text-left">
              <h4 className="font-black text-gray-900 text-2xl md:text-3xl mb-2 tracking-tighter">MCF-PME Siège</h4>
              <p className="text-gray-500 font-bold text-sm mb-6 uppercase tracking-widest">9262+WR3, Abidjan, Côte d'Ivoire</p>
              
              <div className="inline-flex items-center px-6 py-3 bg-[#267C3C] text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] group-hover/card:bg-[#EC7E2F] transition-colors">
                Ouvrir dans Google Maps
                <svg className="w-4 h-4 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};