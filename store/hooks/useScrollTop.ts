import { useEffect } from 'react';

/**
 * Remonte en haut de page à chaque changement de route.
 * Le saut est immédiat : un défilement animé gênerait les personnes
 * qui demandent de réduire les animations.
 */
export const useScrollTop = (dependency: unknown) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [dependency]);
};
