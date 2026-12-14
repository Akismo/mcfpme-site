import { useEffect, useRef } from 'react';

/** Place le focus sur le titre de la page (ou, à défaut, sur <main>). */
export const focusPageContent = () => {
  const target =
    document.querySelector<HTMLElement>('#contenu-principal h1') ??
    document.getElementById('contenu-principal');
  if (!target) return;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
};

/**
 * Après un changement de page (pathname), déplace le focus vers le contenu :
 * l'élément cliqué a disparu et le lecteur d'écran doit annoncer la nouvelle
 * page. Un simple changement de paramètres (onglets produits) ne déplace pas le focus.
 */
export const useRouteFocus = (pathname: string) => {
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    focusPageContent();
  }, [pathname]);
};
