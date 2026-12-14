import React, { useEffect, useRef, useState } from 'react';
import { cn } from '../../utils/cn.ts';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Décalage de l'apparition, en millisecondes (effet de cascade). */
  delay?: number;
}

/**
 * Révélation au scroll : fondu + 12 px de translation.
 *
 * Le contenu ne doit jamais rester invisible : trois garde-fous —
 * mouvement réduit, absence d'IntersectionObserver, et un délai de secours
 * de 2 s qui force l'affichage si l'observateur n'a pas réagi (impression,
 * capture pleine page, navigateur atypique).
 */
const DELAI_SECOURS_MS = 2000;

export const Reveal: React.FC<RevealProps> = ({ children, className, delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const secours = window.setTimeout(() => setIsVisible(true), DELAI_SECOURS_MS);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            window.clearTimeout(secours);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -5% 0px' },
    );

    observer.observe(node);
    return () => {
      window.clearTimeout(secours);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn('mcf-reveal', isVisible && 'is-visible', className)}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};
