import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from '../../layout/Container.tsx';

export const CTA: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-[#267C3C]">
      <Container>
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
            Votre ambition mérite le meilleur partenaire.
          </h2>
          <p className="text-gray-100 text-lg leading-relaxed mb-8">
            Parlons de votre projet : nous étudions chaque dossier avec le même niveau d'exigence,
            que vous soyez une PME, une coopérative ou un travailleur indépendant.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-8 py-4 bg-white text-[#267C3C] font-bold hover:bg-gray-100 transition-colors"
            >
              Parler à un expert
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-8 py-4 bg-[#B45309] text-white font-bold hover:bg-[#92400E] transition-colors"
            >
              Devenir membre
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};
