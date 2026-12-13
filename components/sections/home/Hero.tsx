import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from '../../layout/Container.tsx';

const BACKGROUNDS = [
  { src: '/assets/media/hero-1.jpg', position: 'center' },
  { src: '/assets/media/hero-2.jpg', position: 'center' },
  { src: '/assets/media/about-equipe.jpg', position: 'center 40%' },
];

const INTERVAL_MS = 7000;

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
    <section className="relative w-full min-h-[520px] lg:min-h-[600px] flex items-center overflow-hidden bg-[#123d1d]">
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
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              i === current ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-[#123d1d]/80" />
      </div>

      <Container className="relative z-10 py-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-7">
            Accompagner les PME, c'est notre métier.
          </h1>

          <p className="text-lg sm:text-xl text-gray-100 leading-relaxed mb-9 max-w-2xl">
            La MCF-PME finance et accompagne les petites et moyennes entreprises ivoiriennes :
            crédits adaptés à votre cycle d'exploitation, épargne sécurisée et suivi personnalisé.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={() => navigate('/produits')}
              className="px-8 py-4 bg-[#B45309] text-white font-bold hover:bg-[#92400E] transition-colors"
            >
              Découvrir nos solutions
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-8 py-4 bg-white text-[#267C3C] font-bold hover:bg-gray-100 transition-colors"
            >
              Prendre contact
            </button>
          </div>
        </div>
      </Container>

      <div className="absolute bottom-5 right-6 z-20">
        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          aria-label={playing ? 'Mettre le diaporama en pause' : 'Reprendre le diaporama'}
          aria-pressed={isPaused}
          className="px-3 py-2 text-xs font-semibold text-white bg-black/30 hover:bg-black/50 transition-colors"
        >
          {playing ? 'Pause' : 'Lecture'}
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
