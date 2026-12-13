import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../ui/Button.tsx';
import { Container } from '../../layout/Container.tsx';

/**
 * Hero statique.
 * Le carrousel automatique a été retiré : il imposait trois slides toutes les 6 s
 * (WCAG 2.2.2), cassait sur mobile et reposait sur une vidéo distante en 404.
 */
export const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full min-h-[560px] lg:min-h-[640px] flex items-center overflow-hidden bg-gradient-to-br from-[#267C3C] via-[#1a5629] to-[#123d1d]">
      <div className="absolute inset-0 mcf-fintech-grid opacity-20" aria-hidden="true" />
      <div className="absolute -top-32 -right-24 w-[32rem] h-[32rem] rounded-full bg-[#D8E9DF]/10 blur-3xl" aria-hidden="true" />

      <Container className="relative z-10 py-20">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#D8E9DF] text-xs font-bold uppercase tracking-widest mb-8">
            <span className="w-2 h-2 rounded-full bg-[#D8E9DF]" aria-hidden="true" />
            Mutuelle de crédit et de financement
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight mb-8">
            Accompagner les PME, <br className="hidden sm:block" />
            c'est notre métier.
          </h1>

          <p className="text-lg sm:text-xl text-gray-100 leading-relaxed mb-10 max-w-2xl">
            La MCF-PME finance et accompagne les petites et moyennes entreprises ivoiriennes :
            crédits adaptés à votre cycle d'exploitation, épargne sécurisée et suivi personnalisé.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/produits')}
              className="w-full sm:w-auto"
            >
              Découvrir nos solutions
              <svg className="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white/10 border border-white/25 text-white font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-[#267C3C] transition-colors"
            >
              Prendre contact
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};
