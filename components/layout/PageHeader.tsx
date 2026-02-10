import React from 'react';
import { Container } from './Container.tsx';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, badge }) => {
  const logoPath = "https://i.postimg.cc/50p0vyW7/logo-MCF-PME.png";

  return (
    <section className="pt-48 pb-24 bg-gradient-to-b from-[#BEDBC8]/25 to-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[35rem] h-[35rem] opacity-[0.06] -mr-32 -mt-32 pointer-events-none">
        <img src={logoPath} alt="" className="w-full h-full object-contain" />
      </div>
      
      <Container>
        <div className="max-w-4xl relative z-10">
          {badge && (
            <span className="inline-block px-5 py-2 bg-[#EC7E2F]/10 text-[#EC7E2F] rounded-2xl text-[11px] font-black uppercase tracking-widest mb-8 border border-[#EC7E2F]/20 shadow-sm">
              {badge}
            </span>
          )}
          <h1 className="text-5xl md:text-7xl font-black text-[#267C3C] mb-8 leading-[1.1] tracking-tighter">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl md:text-2xl text-gray-500 font-medium leading-relaxed max-w-3xl">
              {subtitle}
            </p>
          )}
          <div className="w-24 h-2 bg-[#EC7E2F] mt-10 rounded-full shadow-lg shadow-orange-900/10"></div>
        </div>
      </Container>
    </section>
  );
};