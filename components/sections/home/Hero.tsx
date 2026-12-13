import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../ui/Button.tsx';
import { Container } from '../../layout/Container.tsx';

/**
 * Hero avec images de fond en fondu enchaîné.
 * Retour du carrousel demandé, mais corrigé : images locales, un seul <h1>,
 * pause accessible (WCAG 2.2.2) et arrêt automatique si l'utilisateur
 * préfère réduire les animations.
 */
const BACKGROUNDS = [
  { src: '/assets/media/hero-1.jpg', position: 'center' },
  { src: '/assets/media/hero-2.jpg', position: 'center' },
  { src: '/assets/media/about-equipe.jpg', position: 'center 40%' },
];

const INTERVAL_MS = 6000;

export const Hero: React.FC = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const advance = useCallback(() => {
    setCurrent((prev) => (prev + 1) % BACKGROUNDS.length);
  }, []);

  useEffect(() => {
    if (isPaused || reduceMotion) return;
    const timer = window.setInterval(advance, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [advance, isPaused, reduceMotion]);

  const playing = !isPaused && !reduceMotion;

  return (
    <section className="relative w-full min-h-[560px] lg:min-h-[640px] flex items-center overflow-hidden bg-[#123d1d]">
      {/* Images de fond — décoratives */}
      <div className="absolute inset-0" aria-hidden="true">
        {BACKGROUNDS.map((bg, i) => (
          <img
            key={bg.src}
            src={bg.src}
            alt=""
            width={1600}
            height={900}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : 'low'}
            style={{ objectPosition: bg.position }}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === current ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#123d1d]/95 via-[#1a5629]/80 to-[#267C3C]/40" />
        <div className="absolute inset-0 mcf-fintech-grid opacity-15" />
      </div>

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

      {/* Contrôles du diaporama */}
      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3">
        <div className="flex items-center gap-2" role="tablist" aria-label="Images de présentation">
          {BACKGROUNDS.map((bg, i) => (
            <button
              key={bg.src}
              type="button"
              role="tab"
              aria-selected={i === current}
              aria-label={`Image ${i + 1} sur ${BACKGROUNDS.length}`}
              onClick={() => setCurrent(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === current ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          aria-label={playing ? 'Mettre le diaporama en pause' : 'Reprendre le diaporama'}
          aria-pressed={isPaused}
          className="w-9 h-9 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
        >
          {playing ? (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>

      {reduceMotion && (
        <p className="sr-only">
          Le diaporama est arrêté car votre appareil demande de réduire les animations.
        </p>
      )}
    </section>
  );
};
