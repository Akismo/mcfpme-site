export const NAV_LINKS = [
  {
    name: 'Accueil',
    path: '/',
  },
  {
    name: 'Nos Solutions',
    path: '/produits',
    subLinks: [
      {
        name: 'Packs de Crédits',
        desc: 'Crédits adaptés aux PME et entrepreneurs',
        path: '/produits?tab=credits',
      },
      {
        name: 'Épargne & DAT',
        desc: 'Épargne sécurisée et Dépôt à Terme',
        path: '/produits?tab=epargne',
      },
      {
        name: 'Comptes Mutualistes',
        desc: 'Comptes dédiés aux membres mutualistes',
        path: '/produits?tab=comptes',
      },
    ],
  },
  {
    name: 'MCF-PME',
    path: '/presentation',
  },
  {
    name: 'Documents',
    path: '/telechargements',
  },
  {
    name: 'Contact',
    path: '/contact',
  },
];