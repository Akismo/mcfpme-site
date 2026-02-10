import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../ui/Button.tsx';
import { Container } from '../../layout/Container.tsx';

interface Slide {
  id: number;
  type: 'image' | 'video';
  url: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    type: 'video',
    url: 'https://cdn.pixabay.com/video/2016/09/13/5159-183783451_tiny.mp4', // Vidéo d'entreprise moderne
    title: "Propulser l'excellence des PME",
    subtitle: "La MCF-PME réinvente l'accompagnement financier en Côte d'Ivoire avec des solutions agiles et sécurisées.",
    ctaText: "Ouvrir un compte",
    ctaLink: "/contact"
  },
  {
    id: 2,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop',
    title: "Le partenaire de votre transformation",
    subtitle: "Du financement de marché à l'investissement stratégique, nous donnons vie à vos ambitions les plus grandes.",
    ctaText: "Nos Solutions",
    ctaLink: "/produits"
  },
  {
    id: 3,
    type: 'image',
    url: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=2070&auto=format&fit=crop',
    title: "Soutenir l'impact local durable",
    subtitle: "Engagement fort pour le secteur agricole et les coopératives, piliers de notre économie nationale.",
    ctaText: "Découvrir la Mutuelle",
    ctaLink: "/presentation"
  }
];

export const Hero: React.FC = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide, isPaused]);

  return (
    <div 
      className="relative w-full h-[600px] lg:h-[750px] overflow-hidden bg-black"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides Container */}
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Media Background */}
          <div className="absolute inset-0 overflow-hidden">
            {slide.type === 'video' ? (
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover scale-105"
              >
                <source src={slide.url} type="video/mp4" />
              </video>
            ) : (
              <img
                src={slide.url}
                alt={slide.title}
                className={`w-full h-full object-cover transition-transform duration-[10000ms] ease-linear ${
                  index === current ? 'scale-110' : 'scale-100'
                }`}
              />
            )}
            {/* Advanced Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#267C3C]/40 to-transparent opacity-60"></div>
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center z-20">
            <Container>
              <div className="max-w-3xl">
                <div className={`transition-all duration-700 delay-300 transform ${
                  index === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}>
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#BEDBC8] text-[10px] font-black uppercase tracking-[0.3em] mb-6">
                    <span className="w-2 h-2 rounded-full bg-[#EC7E2F] animate-pulse"></span>
                    Institution Financière Agréée
                  </span>
                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] tracking-tighter mb-8">
                    {slide.title.split(' ').map((word, i) => (
                      <span key={i} className={i === 2 ? 'text-[#EC7E2F]' : ''}>
                        {word}{' '}
                      </span>
                    ))}
                  </h1>
                  <p className="text-xl text-gray-200 font-medium leading-relaxed mb-10 max-w-2xl">
                    {slide.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-6">
                    <Button 
                      variant="primary" 
                      size="lg" 
                      onClick={() => navigate(slide.ctaLink)}
                      className="shadow-2xl shadow-orange-900/40"
                    >
                      {slide.ctaText}
                      <svg className="w-6 h-6 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Button>
                    <button 
                      onClick={() => navigate('/presentation')}
                      className="px-10 py-5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white font-black text-sm uppercase tracking-widest hover:bg-white hover:text-[#267C3C] transition-all"
                    >
                      Voir la présentation
                    </button>
                  </div>
                </div>
              </div>
            </Container>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-6 z-30 pointer-events-none">
        <button
          onClick={prevSlide}
          className="w-14 h-14 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-[#EC7E2F] hover:border-[#EC7E2F] transition-all pointer-events-auto transform hover:scale-110 active:scale-90"
          aria-label="Slide Précédent"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="w-14 h-14 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-[#EC7E2F] hover:border-[#EC7E2F] transition-all pointer-events-auto transform hover:scale-110 active:scale-90"
          aria-label="Slide Suivant"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Pagination Dots & Progress */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-6">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="group relative flex flex-col items-center"
          >
            <div className={`w-12 h-1 rounded-full transition-all duration-500 overflow-hidden ${
              i === current ? 'bg-white/20 w-16' : 'bg-white/10 w-8'
            }`}>
              {i === current && !isPaused && (
                <div className="h-full bg-[#EC7E2F] animate-progress-slide origin-left"></div>
              )}
            </div>
            <span className={`mt-2 text-[10px] font-black tracking-widest transition-opacity ${
              i === current ? 'opacity-100 text-white' : 'opacity-0'
            }`}>
              0{i + 1}
            </span>
          </button>
        ))}
      </div>

      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg className="relative block w-full h-[50px] lg:h-[80px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.43,147.69,126,219.54,111.38,273.83,100.32,315.68,76,321.39,56.44Z" fill="#FFFFFF"></path>
        </svg>
      </div>
    </div>
  );
};