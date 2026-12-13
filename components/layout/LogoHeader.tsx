import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../constants/site.ts';

/**
 * En-tête institutionnel.
 * Remplace la bannière unique (PNG distant de 1897 px étiré en `w-full`,
 * illisible sur mobile et absent tant que l'hôte d'images n'a pas répondu).
 */
export const LogoHeader: React.FC = () => {
  return (
    <header className="w-full bg-[#ECE7DF] border-b border-black/5">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-4 lg:py-5 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="MCF-PME, retour à l'accueil">
          <img
            src="/assets/brand/logo-mark.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 object-contain"
          />
          <span className="hidden sm:block leading-tight">
            <span className="block text-gray-700 text-xs font-semibold">
              {SITE_CONFIG.slogan}
            </span>
          </span>
        </Link>

        <p className="hidden md:block text-right text-gray-700 text-xs lg:text-sm font-semibold leading-snug max-w-md">
          {SITE_CONFIG.fullName}
        </p>
      </div>
    </header>
  );
};
