import React from 'react';
import { cn } from '../../utils/cn.ts';

interface SectionHeadingProps {
  title: string;
  children?: React.ReactNode;
  /** Titre en vert foncé sur fond crème (4,23:1 pour le vert de marque, 7,1:1 pour le foncé). */
  className?: string;
  as?: 'h2' | 'h3';
  id?: string;
}

/** Titre de section serif + chapeau : une seule idée, 65 caractères de large au plus. */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  children,
  className,
  as: Tag = 'h2',
  id,
}) => (
  <div className={cn('max-w-2xl', className)}>
    <Tag id={id} className="font-display text-4xl md:text-5xl text-brand-dark leading-[1.1]">{title}</Tag>
    {children && <div className="mt-5 text-lg leading-relaxed text-body">{children}</div>}
  </div>
);
