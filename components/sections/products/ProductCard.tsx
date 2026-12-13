import React from 'react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  title: string;
  /** Catégorie courte, identique d’une carte à l’autre. */
  usage: string;
  desc: string;
  /** Libellé explicite de l’action ; elle mène toujours à la page Contact. */
  action: string;
}

/** Carte produit : même structure pour tous les produits, sans visuel inégal. */
export const ProductCard: React.FC<ProductCardProps> = ({ title, usage, desc, action }) => {
  return (
    <article className="mcf-card mcf-card-hover flex h-full flex-col p-7 sm:p-8">
      <h3 className="mb-1 font-display text-2xl leading-snug text-ink sm:text-3xl">{title}</h3>
      <p className="mb-4 text-sm font-semibold text-body">{usage}</p>
      <p className="mb-6 text-sm leading-relaxed text-body">{desc}</p>
      <Link
        to="/contact"
        className="mcf-target mt-auto inline-flex items-center text-sm font-semibold text-brand-dark underline underline-offset-4 hover:text-brand"
      >
        {action}
        <span className="sr-only"> : {title}</span>
      </Link>
    </article>
  );
};
