export const NAV_LINKS = [
  {
    name: 'Accueil',
    path: '/',
  },
  {
    name: 'Nos solutions',
    path: '/produits',
    subLinks: [
      {
        name: 'Crédits',
        desc: 'Financement des PME et des entrepreneurs',
        path: '/produits?tab=credits',
      },
      {
        name: 'Épargne et DAT',
        desc: 'Épargne disponible et dépôt à terme',
        path: '/produits?tab=epargne',
      },
      {
        name: 'Comptes mutualistes',
        desc: 'Particuliers, entreprises et collectifs',
        path: '/produits?tab=comptes',
      },
    ],
  },
  {
    name: 'Notre institution',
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
