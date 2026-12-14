import { useEffect } from 'react';

const BASE_TITLE = 'MCF-PME';

const TITLES: Record<string, string> = {
  '/': "Accompagner les PME, c'est notre métier",
  '/presentation': 'Notre institution',
  '/produits': 'Solutions : crédits, épargne et comptes',
  '/telechargements': 'Documents et pièces à fournir',
  '/contact': 'Nous contacter',
};

/** Donne à chaque route un titre d'onglet distinct (lecteurs d'écran, historique). */
export const useDocumentTitle = (pathname: string) => {
  useEffect(() => {
    const page = TITLES[pathname] ?? 'Page introuvable';
    document.title = `${page} | ${BASE_TITLE}`;
  }, [pathname]);
};
