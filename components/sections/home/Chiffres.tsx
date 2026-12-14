import React from 'react';
import { ACCOUNT_TYPES, CREDIT_PRODUCTS, SAVINGS_PRODUCTS } from '../../../constants/products.ts';
import { formatCFA } from '../../../utils/formatCurrency.ts';
import { Container } from '../../layout/Container.tsx';
import { ButtonLink } from '../../ui/ButtonLink.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';

/**
 * Chiffres strictement dérivés des données du site : catalogue de produits
 * (constants/products.ts) et conditions du guide de constitution du dossier.
 * Aucun nombre de membres, d’encours, d’agences ou d’années n’est affiché.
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
    label: "formules d’épargne",
    note: 'Dépôt à terme, épargne ordinaire et épargne expresse.',
  },
  {
    value: String(ACCOUNT_TYPES.length),
    label: 'types de comptes mutualistes',
    note: 'Particulier, entreprise, association ou coopérative.',
  },
  {
    value: formatCFA(COMPTE_PARTICULIER.min),
    label: 'dépôt initial, compte particulier',
    note: 'Pour les artisans et auto-entrepreneurs.',
  },
  {
    value: formatCFA(COMPTE_ENTREPRISE.min),
    label: "frais d’ouverture, compte entreprise",
    note: 'Total indiqué dans le guide du dossier, à confirmer avec l’agence.',
  },
];

export const Chiffres: React.FC = () => {
  return (
    <section
      aria-labelledby="chiffres-titre"
      className="border-y border-line bg-surface py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24">
            <SectionHeading id="chiffres-titre" title="Nos conditions, en chiffres">
              <p className="text-base">
                Ces chiffres sont ceux du catalogue et du guide de constitution du dossier
                publiés sur ce site. Les conditions définitives sont confirmées par l’agence.
              </p>
            </SectionHeading>
            <ButtonLink to="/telechargements" variant="secondary" className="mt-8">
              Lire le guide du dossier
            </ButtonLink>
          </div>

          <ul className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
            {CHIFFRES.map((chiffre) => (
              <li key={chiffre.label} className="border-t border-ink/20 pt-5">
                <p className="mb-2 font-display text-4xl leading-none text-ink tabular-nums md:text-[2.75rem]">
                  {chiffre.value}
                </p>
                <p className="text-sm font-semibold text-ink">{chiffre.label}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-body">{chiffre.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
};
