import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../../layout/Container.tsx';
import { ButtonLink } from '../../ui/ButtonLink.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';
import {
  ACCOUNT_TYPES,
  CREDIT_PRODUCTS,
  SAVINGS_PRODUCTS,
} from '../../../constants/products.ts';

/** Les trois familles du catalogue, avec les noms exacts des produits. */
const FAMILLES = [
  {
    nom: 'Crédits',
    intro: 'Pour financer la trésorerie, les marchés et le cycle d’exploitation.',
    items: CREDIT_PRODUCTS.map((p) => p.title),
    href: '/produits?tab=credits',
    lien: 'Voir les crédits',
  },
  {
    nom: 'Épargne et DAT',
    intro: 'Pour placer ou mettre de côté, selon la durée et la disponibilité voulues.',
    items: SAVINGS_PRODUCTS.map((p) => p.title),
    href: '/produits?tab=epargne',
    lien: 'Voir les formules d’épargne',
  },
  {
    nom: 'Comptes mutualistes',
    intro: 'Pour devenir membre, selon votre statut.',
    items: ACCOUNT_TYPES.map((a) => a.profile),
    href: '/produits?tab=comptes',
    lien: 'Voir les comptes',
  },
];

const [principale, ...secondaires] = FAMILLES;

export const Products: React.FC = () => {
  return (
    <section aria-labelledby="produits-titre" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="produits-titre" title="Crédits, épargne et comptes">
            <p>
              Le catalogue de la MCF-PME en trois familles. Les conditions définitives sont
              confirmées par l’agence après étude de votre besoin.
            </p>
          </SectionHeading>
          <ButtonLink to="/produits" variant="outline" className="self-start shrink-0">
            Voir tout le catalogue
          </ButtonLink>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <section
            aria-labelledby="famille-credits"
            className="flex flex-col rounded-md bg-surface p-7 sm:p-10 lg:col-span-7"
          >
            <h3
              id="famille-credits"
              className="mb-4 font-display text-4xl leading-[1.1] text-ink sm:text-5xl"
            >
              {principale.nom}
            </h3>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-body">{principale.intro}</p>
            <ul className="mb-10 grid grid-cols-1 gap-x-8 border-t border-ink/20 text-base text-ink sm:grid-cols-2">
              {principale.items.map((item) => (
                <li key={item} className="border-b border-ink/20 py-3">
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to={principale.href}
              className="mcf-target mt-auto inline-flex items-center self-start text-base font-semibold text-brand-dark underline underline-offset-4 hover:text-brand"
            >
              {principale.lien}
            </Link>
          </section>

          <div className="flex flex-col divide-y divide-line border-y border-line lg:col-span-5">
            {secondaires.map((famille) => (
              <section
                key={famille.nom}
                aria-labelledby={`famille-${famille.href.split('=')[1]}`}
                className="flex flex-1 flex-col py-7 first:pt-6 last:pb-6"
              >
                <h3
                  id={`famille-${famille.href.split('=')[1]}`}
                  className="mb-2 font-display text-2xl leading-snug text-ink sm:text-3xl"
                >
                  {famille.nom}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-body">{famille.intro}</p>
                <p className="mb-5 text-sm leading-relaxed text-ink">{famille.items.join(' · ')}</p>
                <Link
                  to={famille.href}
                  className="mcf-target mt-auto inline-flex items-center self-start text-sm font-semibold text-brand-dark underline underline-offset-4 hover:text-brand"
                >
                  {famille.lien}
                </Link>
              </section>
            ))}
          </div>
        </div>      </Container>
    </section>
  );
};
