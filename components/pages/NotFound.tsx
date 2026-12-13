import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../layout/Container.tsx';
import { ButtonLink } from '../ui/ButtonLink.tsx';

const SORTIES = [
  { to: '/produits', label: 'Nos solutions', desc: 'Crédits, épargne et comptes mutualistes' },
  { to: '/telechargements', label: 'Documents', desc: 'Formulaires et pièces à fournir' },
  { to: '/contact', label: 'Contact', desc: 'Téléphone, e-mail et adresse du siège' },
];

export const NotFound: React.FC = () => {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <h1 className="font-display text-5xl leading-[1.05] text-brand-dark sm:text-6xl">
            Cette page n’existe pas
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-body">
            Erreur 404 : l’adresse demandée est introuvable ou a été déplacée. Revenez à l’accueil
            ou choisissez une rubrique.
          </p>
          <ButtonLink to="/" variant="primary" className="mt-8">
            Retour à l’accueil
          </ButtonLink>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {SORTIES.map((sortie) => (
            <li key={sortie.to}>
              <Link
                to={sortie.to}
                className="mcf-card mcf-card-hover flex h-full flex-col p-6"
              >
                <span className="font-display text-2xl leading-snug text-ink">{sortie.label}</span>
                <span className="mt-1 text-sm text-body">{sortie.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};
