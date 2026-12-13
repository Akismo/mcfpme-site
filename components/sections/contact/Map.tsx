import React from 'react';

export const Map: React.FC = () => {
  return (
    <section className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-bold text-gray-900 mb-2">Nous trouver</h2>
            <p className="text-gray-700">
              Cocody II Plateaux, derrière la polyclinique des II Plateaux, ENA, Abidjan
            </p>
          </div>
          <a
            href="https://maps.app.goo.gl/vBrrmJFTes2U3QGV6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-[#267C3C] text-white font-bold text-sm hover:bg-[#1a5629] transition-colors"
          >
            Ouvrir l'itinéraire
          </a>
        </div>
      </div>
    </section>
  );
};
