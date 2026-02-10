export const CREDIT_PRODUCTS = [
  { 
    title: 'Ligne de Crédit', 
    desc: 'Solution Mibenou ou Mutualiste pour financer vos besoins courants et de trésorerie.', 
    tag: 'Populaire',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop'
  },
  { 
    title: 'Avance sur Facture', 
    desc: 'Bénéficiez de liquidités immédiates en mobilisant vos créances clients validées.', 
    tag: 'Trésorerie',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800&auto=format&fit=crop'
  },
  { 
    title: 'Bon de Commande', 
    desc: 'Financement spécifique pour l\'exécution de vos marchés publics ou privés et bons de travaux.', 
    tag: 'Marchés',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=800&auto=format&fit=crop'
  },
  { 
    title: 'Fonds de roulement', 
    desc: "L'Onde de roulement pour stabiliser durablement votre cycle d'exploitation.", 
    tag: 'Croissance',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop'
  },
  { 
    title: 'Crédit AGR', 
    desc: 'Financements de proximité destinés aux petits commerçants pour leurs Activités Génératrices de Revenus.', 
    tag: 'Micro',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop'
  },
];

export const SAVINGS_PRODUCTS = [
  { 
    title: 'Dépôt à Terme (DAT)', 
    desc: 'Valorisez votre capital sur une durée ferme avec une rémunération garantie et attractive.',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=800&auto=format&fit=crop'
  },
  { 
    title: 'Épargne Ordinaire', 
    desc: 'La souplesse d\'un compte d\'épargne disponible à tout moment pour vos imprévus.',
    image: 'https://images.unsplash.com/photo-1550565118-3d1432d23840?q=80&w=800&auto=format&fit=crop'
  },
  { 
    title: 'Épargne Expresse', 
    desc: 'Constituez une réserve de sécurité rapidement avec des conditions simplifiées.',
    image: 'https://images.unsplash.com/photo-1616077168079-7e09a677fb2c?q=80&w=800&auto=format&fit=crop'
  },
];

export const ACCOUNT_TYPES = [
  { 
    profile: 'Compte Particulier', 
    min: 25000, 
    label: 'Dépôt initial total',
    subtitle: 'Artisans & Auto-entrepreneurs',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=800&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?q=80&w=800&auto=format&fit=crop',
    benefits: [
      'Capital social : 500 000 FCFA',
      'Dépôt d\'adhésion : 300 000 FCFA',
      'Gestion de fonds collectifs',
      'Crédits de campagne'
    ] 
  },
];