import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from '../../layout/Container.tsx';
import { Reveal } from '../../ui/Reveal.tsx';

export const CTA: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 lg:py-28 bg-[#267C3C]">
      <Container>
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-display text-4xl md:text-5xl text-white leading-[1.1] mb-6">
              Votre ambition mérite le meilleur partenaire.
            </h2>
            <p className="text-gray-100 text-lg leading-relaxed mb-10">
              Parlons de votre projet : nous étudions chaque dossier avec le même niveau d'exigence,
              que vous soyez une PME, une coopérative ou un travailleur indépendant.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-8 py-4 rounded bg-white text-[#267C3C] font-semibold hover:bg-[#ECE7DF] transition-colors"
              >
                Parler à un expert
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-8 py-4 rounded bg-[#B45309] text-white font-semibold hover:bg-[#92400E] transition-colors"
              >
                Devenir membre
              </button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
