import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../constants/site.ts';

export const LogoHeader: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between gap-6">
        <Link
          to="/"
          className="mcf-target flex items-center gap-3 min-w-0"
        >
          <img
            src="/assets/brand/logo-mark.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 object-contain"
          />
          <span className="min-w-0">
            <span className="block font-display text-2xl leading-none text-brand-dark">
              {SITE_CONFIG.name}
            </span>
            <span className="mt-1 block text-xs sm:text-sm leading-snug text-body">
              {SITE_CONFIG.fullName}
            </span>
          </span>
        </Link>

        <a
          href={`tel:${SITE_CONFIG.phone}`}
          className="mcf-target hidden md:flex md:flex-col md:justify-center text-right text-sm leading-snug text-body hover:text-brand-dark"
        >
          <span className="block">Appelez-nous</span>
          <span className="block font-semibold text-ink tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
        </a>
      </div>
    </header>
  );
};
