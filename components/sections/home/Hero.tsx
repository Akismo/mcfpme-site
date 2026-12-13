import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Container } from '../../layout/Container.tsx';
import { ButtonLink } from '../../ui/ButtonLink.tsx';

/** Images locales du diaporama : photographies d’illustration, sans valeur documentaire. */
const BACKGROUNDS = [
  { src: '/assets/media/hero-1.jpg', position: 'center' },
  { src: '/assets/media/hero-2.jpg', position: 'center' },
  { src: '/assets/media/about-equipe.jpg', position: 'center 40%' },
];

const INTERVAL_MS = 7000;
/** Déplacement vertical maximal du parallaxe, en pixels. */
const MAX_PARALLAX = 40;

export const Hero: React.FC = () => {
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
    if (reduceMotion) setCurrent(0);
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

  return (
    <section
      aria-labelledby="hero-titre"
      className="mcf-dark-surface relative flex min-h-[520px] w-full items-center overflow-hidden bg-[#123d1d] lg:min-h-[600px]"
    >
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
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                i === current ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-[#123d1d]/80" />
      </div>

      <Container className="relative z-10 py-20 sm:py-24">
        <div className="max-w-3xl">
          <h1
            id="hero-titre"
            className="mb-7 font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Accompagner les PME, c’est notre métier.
          </h1>

          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white sm:text-xl">
            Mutuelle de crédit et de financement des PME, à Abidjan. Crédits de trésorerie et de
            marchés, épargne et comptes mutualistes pour les entreprises, les coopératives et les
            indépendants.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <ButtonLink to="/produits" variant="primary" className="px-8 py-4">
              Découvrir nos solutions
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline-light" className="px-8 py-4">
              Prendre contact
            </ButtonLink>
          </div>
        </div>
      </Container>

      {!reduceMotion && (
        <div className="absolute bottom-4 left-4 z-20 sm:left-6">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="mcf-target rounded bg-black/40 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-black/60"
          >
            {isPaused ? 'Reprendre le diaporama' : 'Mettre le diaporama en pause'}
          </button>
        </div>
      )}
    </section>
  );
};
