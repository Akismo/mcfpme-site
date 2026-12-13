import React from 'react';

/**
 * Le composant affichait une photo de mappemonde présentée comme « la carte »
 * du siège. Remplacé par un bloc factuel : adresse exacte + itinéraire.
 * Une vraie carte interactive arrivera avec le front Astro.
 */
export const Map: React.FC = () => {
  const mapLink = 'https://maps.app.goo.gl/vBrrmJFTes2U3QGV6';

  return (
    <section className="bg-white">
      <div className="h-[320px] w-full relative overflow-hidden bg-[#267C3C]">
        <div className="absolute inset-0 mcf-fintech-grid opacity-15" aria-hidden="true" />

        <div className="absolute inset-0 flex items-center justify-center p-4">
          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-8 md:p-10 rounded-2xl shadow-2xl flex flex-col md:flex-row items-center gap-6 md:gap-8 hover:scale-[1.02] transition-transform"
          >
            <div className="w-16 h-16 bg-[#B45309] rounded-2xl flex items-center justify-center text-white shrink-0" aria-hidden="true">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="text-center md:text-left">
              <h2 className="font-black text-gray-900 text-xl md:text-2xl mb-2">Siège MCF-PME</h2>
              <p className="text-gray-600 font-medium text-sm mb-5">
                Cocody II Plateaux, derrière la polyclinique des II Plateaux, ENA, Abidjan
              </p>
              <span className="inline-flex items-center px-6 py-3 bg-[#267C3C] text-white rounded-xl text-xs font-black uppercase tracking-widest">
                Ouvrir l'itinéraire
                <svg className="w-4 h-4 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
