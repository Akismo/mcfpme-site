import React from 'react';
import { Link } from 'react-router-dom';

interface CreditCardProps {
  title: string;
  desc: string;
  /** Catégorie courte, identique d’une carte à l’autre. */
  tag: string;
  image?: string;
}

/** Carte de crédit : même structure que les autres cartes produit. */
export const CreditCard: React.FC<CreditCardProps> = ({ title, desc, tag, image }) => {
  return (
    <article className="mcf-card mcf-card-hover flex h-full flex-col p-7 sm:p-8">
      {image && (
        <img
          src={image}
          alt=""
          width={640}
          height={360}
          loading="lazy"
          className="mb-5 aspect-[16/9] w-full rounded border border-line object-cover"
        />
      )}

      <h3 className="mb-1 font-display text-2xl leading-snug text-ink sm:text-3xl">{title}</h3>
      <p className="mb-4 text-sm font-semibold text-body">{tag}</p>
      <p className="mb-6 text-sm leading-relaxed text-body">{desc}</p>

      <Link
        to="/contact"
        className="mcf-target mt-auto inline-flex items-center text-sm font-semibold text-brand-dark underline underline-offset-4 hover:text-brand"
      >
        Demander ce crédit
        <span className="sr-only"> : {title}</span>
      </Link>
    </article>
  );
};
