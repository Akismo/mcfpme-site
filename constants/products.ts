export const CREDIT_PRODUCTS = [
  { 
    title: 'Ligne de Crédit', 
    desc: 'Solution Mibenou ou Mutualiste pour financer vos besoins courants et de trésorerie.', 
    tag: 'Populaire',
    image: '/assets/media/credit-ligne.jpg'
  },
  { 
    title: 'Avance sur Facture', 
    desc: 'Bénéficiez de liquidités immédiates en mobilisant vos créances clients validées.', 
    tag: 'Trésorerie',
    image: '/assets/media/credit-avance-facture.jpg'
  },
  { 
    title: 'Bon de Commande', 
    desc: 'Financement spécifique pour l\'exécution de vos marchés publics ou privés et bons de travaux.', 
    tag: 'Marchés'
  },
  { 
    title: 'Fonds de roulement', 
    desc: "L'Onde de roulement pour stabiliser durablement votre cycle d'exploitation.", 
    tag: 'Croissance',
    image: '/assets/media/credit-fonds-roulement.jpg'
  },
  { 
    title: 'Crédit AGR', 
    desc: 'Financements de proximité destinés aux petits commerçants pour leurs Activités Génératrices de Revenus.', 
    tag: 'Micro',
    image: '/assets/media/credit-agr.jpg'
  },
];

export interface SavingsProduct {
  title: string;
  desc: string;
  /** Absent = visuel de marque affiché à la place (image source introuvable). */
  image?: string;
}

export const SAVINGS_PRODUCTS: SavingsProduct[] = [
  { 
    title: 'Dépôt à Terme (DAT)', 
    desc: 'Valorisez votre capital sur une durée ferme avec une rémunération garantie et attractive.',
    image: '/assets/media/epargne-dat.jpg'
  },
  { 
    title: 'Épargne Ordinaire', 
    desc: 'La souplesse d\'un compte d\'épargne disponible à tout moment pour vos imprévus.'
  },
  { 
    title: 'Épargne Expresse', 
    desc: 'Constituez une réserve de sécurité rapidement avec des conditions simplifiées.',
    image: '/assets/media/epargne-expresse.jpg'
  },
];

export const ACCOUNT_TYPES = [
  { 
    profile: 'Compte Particulier', 
    min: 25000, 
    label: 'Dépôt initial total',
    subtitle: 'Artisans & Auto-entrepreneurs',
    image: '/assets/media/compte-artisans.jpg',
    benefits: [
      'Solde minimum : 5 000 FCFA',
      'Frais de tenue : 1 500 FCFA/mois',
      'Accès aux crédits AGR',
      'Prêt de localisation inclus'
    ] 
  },
  { 
    profile: 'Compte Entreprise', 
    min: 800000, 
    label: 'Frais d\'ouverture total',
    subtitle: 'SARL, SA, Entreprises Indiv.',
    image: '/assets/media/compte-entreprises.jpg',
    benefits: [
      'Solde minimum : 30 000 FCFA',
      'Frais de tenue : 3 000 FCFA/mois',
      'Financement de marchés & Bons',
      'Attestation de capacité financière'
    ] 
  },
  { 
    profile: 'Association / Coopérative', 
    min: 900000, 
    label: 'Dépôt initial total',
    subtitle: 'Sociétés Coopératives & ONG',
    image: '/assets/media/segment-collectifs.jpg',
    benefits: [
      'Capital social : 500 000 FCFA',
      'Dépôt d\'adhésion : 300 000 FCFA',
      'Gestion de fonds collectifs',
      'Crédits de campagne'
    ] 
  },
];