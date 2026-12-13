import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../constants/site.ts';

export const LogoHeader: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-4 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="MCF-PME, retour à l'accueil">
          <img
            src="/assets/brand/logo-mark.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 object-contain"
          />
          <span className="hidden sm:block text-gray-700 text-sm">{SITE_CONFIG.slogan}</span>
        </Link>

        <p className="hidden md:block text-right text-gray-700 text-sm leading-snug max-w-md">
          {SITE_CONFIG.fullName}
        </p>
      </div>
    </header>
  );
};
