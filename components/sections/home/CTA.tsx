import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from '../../layout/Container.tsx';
import { Button } from '../../ui/Button.tsx';

export const CTA: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-32 relative overflow-hidden">
      <Container className="text-center relative z-10">
        <div className="relative bg-gradient-to-br from-[#267C3C] to-[#1a5629] p-16 md:p-24 rounded-[4rem] shadow-3xl overflow-hidden group">
          
          {/* Animated Background elements */}
          <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4"></div>
          <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-[#EC7E2F]/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4"></div>
          
          <div className="relative z-10">
            <span className="inline-block px-6 py-2 bg-white/10 backdrop-blur-md rounded-full text-[#BEDBC8] font-black text-[10px] uppercase tracking-[0.3em] mb-10 border border-white/10">
              Prêt à décoller ?
            </span>
            <h2 className="text-4xl md:text-7xl font-black text-white mb-12 leading-[1.1] tracking-tighter">
              Votre ambition mérite <br/>
              <span className="text-[#EC7E2F]">le meilleur partenaire.</span>
            </h2>
            
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <Button 
                variant="white" 
                size="lg" 
                onClick={() => navigate('/contact')}
                className="!bg-white !text-[#267C3C] hover:!bg-[#BEDBC8] hover:scale-105 active:scale-95"
              >
                Parler à un expert
              </Button>
              <Button 
                variant="primary" 
                size="lg" 
                onClick={() => navigate('/contact')}
                className="!bg-[#EC7E2F] !text-white hover:scale-105 active:scale-95 shadow-xl shadow-orange-900/30"
              >
                Devenir membre
              </Button>
            </div>
          </div>

          {/* Abstract geometric decoration */}
          <div className="absolute bottom-10 right-10 opacity-10 group-hover:scale-110 transition-premium duration-1000">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 10L110 110M10 110L110 10" stroke="white" strokeWidth="20" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </Container>
    </section>
  );
};