import React from 'react';
import { Container } from './Container.tsx';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

/** En-tête de page : un seul h1, un chapeau, éventuellement une action. */
export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, children }) => {
  return (
    <section className="bg-surface border-b border-line py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-brand-dark leading-[1.05]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-lg text-body leading-relaxed max-w-2xl">{subtitle}</p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
};
