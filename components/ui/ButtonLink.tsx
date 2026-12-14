import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn.ts';

type Variant = 'primary' | 'secondary' | 'outline' | 'light' | 'outline-light';

interface ButtonLinkProps {
  to: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

/**
 * Lien de navigation interne ayant l’apparence d’un bouton.
 * Un lien (<a>) porte la navigation : clic droit, nouvel onglet et lecteurs
 * d’écran fonctionnent, contrairement à un <button> qui appelle navigate().
 *
 * Contrastes : blanc sur #B45309 5,02:1 · blanc sur #267C3C 5,21:1 ·
 * #267C3C sur blanc 5,21:1 · blanc sur fond vert #267C3C 5,21:1.
 */
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-accent text-white hover:bg-accent-hover',
  secondary: 'bg-brand text-white hover:bg-brand-dark',
  outline: 'border border-brand text-brand-dark hover:bg-brand hover:text-white',
  light: 'bg-white text-brand-dark hover:bg-surface',
  'outline-light': 'border border-white text-white hover:bg-white hover:text-brand-dark',
};

export const ButtonLink: React.FC<ButtonLinkProps> = ({
  to,
  variant = 'primary',
  className,
  children,
}) => (
  <Link
    to={to}
    className={cn(
      'mcf-target inline-flex items-center justify-center rounded px-6 py-3 text-base font-semibold transition-colors',
      VARIANTS[variant],
      className,
    )}
  >
    {children}
  </Link>
);
