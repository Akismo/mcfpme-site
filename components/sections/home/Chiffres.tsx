import React from 'react';
import { Link } from 'react-router-dom';
import { ACCOUNT_TYPES, CREDIT_PRODUCTS, SAVINGS_PRODUCTS } from '../../../constants/products.ts';
import { formatCFA } from '../../../utils/formatCurrency.ts';
import { Container } from '../../layout/Container.tsx';
import { Reveal } from '../../ui/Reveal.tsx';

/**
 * Chiffres strictement dérivés des données du site : catalogue de produits
 * (constants/products.ts) et conditions du guide de constitution du dossier.
 * Aucun nombre de membres, d'encours, d'agences ou d'années n'est affiché.
 */
const [COMPTE_PARTICULIER, COMPTE_ENTREPRISE] = ACCOUNT_TYPES;

const CHIFFRES: Array<{ value: string; label: string; note: string }> = [
  {
    value: String(CREDIT_PRODUCTS.length),
    label: 'produits de crédit',
    note: 'Ligne de crédit, avance sur facture, bon de commande, fonds de roulement, AGR.',
  },
  {
    value: String(SAVINGS_PRODUCTS.length),
    label: "formules d'épargne",
    note: 'Dépôt à terme, épargne ordinaire et épargne expresse.',
  },
  {
    value: String(ACCOUNT_TYPES.length),
    label: 'types de comptes mutualistes',
    note: 'Particulier, entreprise, association ou coopérative.',
  },
  {
    value: formatCFA(COMPTE_PARTICULIER.min),
    label: 'dépôt initial particulier',
    note: 'Pour les artisans et auto-entrepreneurs.',
  },
  {
    value: formatCFA(COMPTE_ENTREPRISE.min),
    label: "frais d'ouverture entreprise",
    note: 'Capital social, dépôt d’adhésion et dépôt initial inclus.',
  },
];

export const Chiffres: React.FC = () => {
  return (
    <section className="py-24 lg:py-28 bg-surface border-y border-line">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-12 lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-4xl md:text-5xl text-brand leading-[1.1] mb-5">
                Nos conditions, en clair
              </h2>
              <p className="text-[#4B5563] leading-relaxed max-w-md">
                Ces chiffres proviennent du catalogue de produits et du guide de constitution du
                dossier. Ils sont repris tels quels dans les documents remis en agence.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              {CHIFFRES.map((chiffre) => (
                <div key={chiffre.label}>
                  <span aria-hidden="true" className="block h-0.5 w-6 bg-[#B45309] mb-5" />
                  <p className="font-display text-4xl md:text-[2.75rem] text-ink leading-none mb-2">
                    {chiffre.value}
                  </p>
                  <p className="text-sm font-semibold text-ink">{chiffre.label}</p>
                  <p className="text-sm text-[#4B5563] leading-relaxed mt-1.5">{chiffre.note}</p>
                </div>
              ))}

              <div className="flex flex-col justify-end">
                <Link
                  to="/telechargements"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1a5629] underline-offset-4 hover:underline"
                >
                  Guide de constitution du dossier
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
