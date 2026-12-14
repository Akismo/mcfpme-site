/**
 * Catalogue public. Les montants et conditions proviennent du site d’origine
 * et du guide de constitution du dossier : à confirmer par la MCF-PME avant
 * toute communication commerciale. Aucun taux ni délai n’est affiché ici.
 */

export interface CreditProduct {
  title: string;
  /** Besoin couvert, en quelques mots (catégorie harmonisée pour toutes les cartes). */
  usage: string;
  desc: string;
}

export const CREDIT_PRODUCTS: CreditProduct[] = [
  {
    title: 'Ligne de crédit',
    usage: 'Besoins courants',
    desc: 'Solution Mibenou ou mutualiste pour financer vos besoins courants et de trésorerie.',
  },
  {
    title: 'Avance sur facture',
    usage: 'Créances clients',
    desc: 'Obtenez des liquidités en mobilisant vos créances clients validées.',
  },
  {
    title: 'Bon de commande',
    usage: 'Marchés et bons de travaux',
    desc: "Financement de l’exécution de vos marchés publics ou privés et de vos bons de travaux.",
  },
  {
    title: 'Fonds de roulement',
    usage: "Cycle d’exploitation",
    desc: "Financement du fonds de roulement pour stabiliser durablement votre cycle d’exploitation.",
  },
  {
    title: 'Crédit AGR',
    usage: 'Petits commerces',
    desc: 'Financements de proximité destinés aux petits commerçants pour leurs activités génératrices de revenus (AGR).',
  },
];

export interface SavingsProduct {
  title: string;
  /** Formule en quelques mots (catégorie harmonisée pour toutes les cartes). */
  usage: string;
  desc: string;
}

export const SAVINGS_PRODUCTS: SavingsProduct[] = [
  {
    title: 'Dépôt à terme (DAT)',
    usage: 'Durée ferme',
    desc: 'Placez votre capital sur une durée ferme. Les conditions de rémunération sont communiquées par l’agence.',
  },
  {
    title: 'Épargne ordinaire',
    usage: 'Disponible à tout moment',
    desc: "La souplesse d’un compte d’épargne disponible à tout moment pour vos imprévus.",
  },
  {
    title: 'Épargne expresse',
    usage: 'Conditions simplifiées',
    desc: 'Constituez une réserve de sécurité avec des conditions simplifiées.',
  },
];

export interface AccountType {
  profile: string;
  min: number;
  label: string;
  subtitle: string;
  benefits: string[];
  /** Somme des composantes listées dans le guide, lorsqu’elle diffère du total annoncé (à confirmer par l’agence). */
  listedTotal?: number;
  /** Précision sur l’écart entre le total annoncé et les composantes listées. */
  discrepancyNote?: string;
}

export const ACCOUNT_TYPES: AccountType[] = [
  {
    profile: 'Compte particulier',
    min: 25000,
    label: 'Dépôt initial total',
    subtitle: 'Artisans et auto-entrepreneurs',
    benefits: [
      'Solde minimum : 5 000 FCFA',
      'Frais de tenue : 1 500 FCFA par mois',
      'Accès aux crédits AGR',
      'Plan de localisation inclus',
    ],
  },
  {
    profile: 'Compte entreprise',
    min: 800000,
    label: "Frais d’ouverture total",
    subtitle: 'SARL, SA et entreprises individuelles',
    benefits: [
      'Solde minimum : 30 000 FCFA',
      'Frais de tenue : 3 000 FCFA par mois',
      'Financement de marchés et de bons de commande',
      'Attestation de capacité financière',
    ],
    listedTotal: 600000,
    discrepancyNote: 'Capital social 300 000 + adhésion 200 000 + dépôt initial 100 000.',
  },
  {
    profile: 'Association ou coopérative',
    min: 900000,
    label: 'Dépôt initial total',
    subtitle: 'Sociétés coopératives et ONG',
    benefits: [
      'Capital social : 500 000 FCFA',
      "Dépôt d’adhésion : 300 000 FCFA",
      'Gestion de fonds collectifs',
      'Crédits de campagne',
    ],
    listedTotal: 800000,
    discrepancyNote: 'Capital social 500 000 + adhésion 300 000 ; aucun dépôt initial n’est listé.',
  },
];
