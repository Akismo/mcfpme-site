import React from 'react';
import { Container } from './Container.tsx';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle }) => {
  return (
    <section className="pt-20 pb-14 bg-white border-b border-line">
      <Container>
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-6xl text-brand mb-5 leading-[1.08]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl">{subtitle}</p>
          )}
        </div>
      </Container>
    </section>
  );
};
