import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../constants/site.ts';

/**
 * Composant LogoHeader - Version "Full Width Branding"
 * Le fond utilise désormais la nouvelle couleur institutionnelle.
 */
export const LogoHeader: React.FC = () => {
  const logoPath = "https://i.postimg.cc/50p0vyW7/logo-MCF-PME.png";

  return (
    <header className="w-full bg-[#ECE7DF] relative z-[60] border-b border-black/5 overflow-hidden leading-[0]">
      <Link 
        to="/" 
        className="block w-full transition-opacity hover:opacity-95 active:scale-[0.99] origin-center"
        aria-label="Retour à l'accueil de la MCF-PME"
      >
        <img 
          src={logoPath} 
          alt={SITE_CONFIG.name} 
          className="w-full h-auto block object-contain"
          loading="eager"
        />
      </Link>
    </header>
  );
};