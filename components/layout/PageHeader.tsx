import React from 'react';
import { Container } from './Container.tsx';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, badge }) => {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-b from-[#D8E9DF]/25 to-white relative overflow-hidden">
      <Container>
        <div className="max-w-4xl relative z-10">
          {badge && (
            <span className="inline-block px-5 py-2 bg-[#B45309]/10 text-[#B45309] rounded-2xl text-xs font-black uppercase tracking-widest mb-8 border border-[#B45309]/20 shadow-sm">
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
          <div className="w-24 h-2 bg-[#B45309] mt-10 rounded-full shadow-lg shadow-orange-900/10"></div>
        </div>
      </Container>
    </section>
  );
};