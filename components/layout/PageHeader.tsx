import React from 'react';
import { Container } from './Container.tsx';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle }) => {
  return (
    <section className="pt-16 pb-12 bg-white border-b border-gray-200">
      <Container>
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-[#267C3C] mb-5 leading-tight">{title}</h1>
          {subtitle && <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">{subtitle}</p>}
        </div>
      </Container>
    </section>
  );
};
