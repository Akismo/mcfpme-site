import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from '../../layout/Container.tsx';

const BACKGROUNDS = [
  { src: '/assets/media/hero-1.jpg', position: 'center' },
  { src: '/assets/media/hero-2.jpg', position: 'center' },
  { src: '/assets/media/about-equipe.jpg', position: 'center 40%' },
];

const INTERVAL_MS = 7000;
/** Déplacement vertical maximal du parallaxe, en pixels. */
const MAX_PARALLAX = 40;

export const Hero: React.FC = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const frame = useRef<number>(0);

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

  // Parallaxe : les images glissent plus lentement que la page, plafonnées à 40 px.
  useEffect(() => {
    if (reduceMotion) {
      setParallaxOffset(0);
      return;
    }

    const onScroll = () => {
      window.cancelAnimationFrame(frame.current);
      frame.current = window.requestAnimationFrame(() => {
        setParallaxOffset(Math.min(window.scrollY * 0.15, MAX_PARALLAX));
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, [reduceMotion]);

  const playing = !isPaused && !reduceMotion;

  return (
    <section className="relative w-full min-h-[520px] lg:min-h-[600px] flex items-center overflow-hidden bg-[#123d1d]">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Le cadre dépasse du hero pour que la translation ne découvre jamais le fond. */}
        <div
          className="absolute -inset-y-16 inset-x-0"
          style={{ transform: `translate3d(0, ${parallaxOffset}px, 0)` }}
        >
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
        </div>
        <div className="absolute inset-0 bg-[#123d1d]/80" />
      </div>

      <Container className="relative z-10 py-24">
        <div className="max-w-3xl">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] mb-7">
            Accompagner les PME, c’est notre métier.
          </h1>

          <p className="text-lg sm:text-xl text-gray-100 leading-relaxed mb-10 max-w-2xl">
            La MCF-PME finance et accompagne les petites et moyennes entreprises ivoiriennes :
            crédits adaptés à votre cycle d'exploitation, épargne sécurisée et suivi personnalisé.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={() => navigate('/produits')}
              className="px-8 py-4 rounded bg-[#B45309] text-white font-semibold hover:bg-[#92400E] transition-colors"
            >
              Découvrir nos solutions
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-8 py-4 rounded bg-white text-[#267C3C] font-semibold hover:bg-[#ECE7DF] transition-colors"
            >
              Prendre contact
            </button>
          </div>
        </div>
      </Container>

      <div className="absolute bottom-5 left-6 z-20">
        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          aria-label={playing ? 'Mettre le diaporama en pause' : 'Reprendre le diaporama'}
          aria-pressed={isPaused}
          className="min-h-[44px] px-3 py-2 rounded text-xs font-semibold text-white bg-black/30 hover:bg-black/50 transition-colors"
        >
          {playing ? 'Pause' : 'Lecture'}
        </button>
      </div>

      {reduceMotion && (
        <p className="sr-only">
          Le diaporama et le parallaxe sont arrêtés car votre appareil demande de réduire les
          animations.
        </p>
      )}
    </section>
  );
};
