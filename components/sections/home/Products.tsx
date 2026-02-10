import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from '../../layout/Container.tsx';
import { Button } from '../../ui/Button.tsx';

export const Products: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-32 bg-transparent">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-black text-[#267C3C] mb-8">Des produits conçus pour la <span className="text-[#EC7E2F]">croissance</span>.</h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Nous offrons une gamme complète de produits financiers mutualistes, du financement de marché au crédit d'équipement, pour répondre aux besoins spécifiques de chaque étape de votre développement.
            </p>
            <ul className="space-y-4 mb-10">
              {['Financement sur Bon de Commande', 'Avance sur Facture', 'Crédit de Campagne', 'Épargne Rémunérée'].map((item, i) => (
                <li key={i} className="flex items-center text-gray-800 font-bold">
                  <div className="w-6 h-6 bg-[#267C3C] text-white rounded-full flex items-center justify-center mr-4">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <Button variant="outline" onClick={() => navigate('/produits')}>Voir tout le catalogue</Button>
          </div>
          <div className="lg:w-1/2">
             <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/50 backdrop-blur-sm p-8 rounded-[2.5rem] mt-12 border border-white/30 shadow-sm">
                   <h4 className="text-4xl font-black text-[#267C3C] mb-2">01.</h4>
                   <p className="font-black text-gray-900">Crédits de Marchés</p>
                </div>
                <div className="bg-[#EC7E2F]/10 backdrop-blur-sm p-8 rounded-[2.5rem] border border-[#EC7E2F]/20">
                   <h4 className="text-4xl font-black text-[#EC7E2F] mb-2">02.</h4>
                   <p className="font-black text-gray-900">Trésorerie Agiles</p>
                </div>
                <div className="bg-white/50 backdrop-blur-sm p-8 rounded-[2.5rem] border border-white/30">
                   <h4 className="text-4xl font-black text-gray-400 mb-2">03.</h4>
                   <p className="font-black text-gray-900">Épargne Projet</p>
                </div>
                <div className="bg-[#267C3C]/10 backdrop-blur-sm p-8 rounded-[2.5rem] -mt-12 border border-[#267C3C]/20">
                   <h4 className="text-4xl font-black text-[#267C3C] mb-2">04.</h4>
                   <p className="font-black text-gray-900">DAT Privilège</p>
                </div>
             </div>
          </div>
        </div>
      </Container>
    </section>
  );
};