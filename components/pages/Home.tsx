import React from 'react';
import { Hero } from '../sections/home/Hero.tsx';
import { About } from '../sections/home/About.tsx';
import { Trust } from '../sections/home/Trust.tsx';
import { Products as HomeProducts } from '../sections/home/Products.tsx';
import { CTA } from '../sections/home/CTA.tsx';

/**
 * Sections retirées le 2026-12-13 : Testimonials, PartnerBanner, Stats,
 * PromoPopup, News, MediaLibrary. Toutes reposaient sur du contenu non
 * vérifiable (témoignages et partenaires non autorisés, chiffres non sourcés,
 * articles datés de 2024, photos de banque d'images présentées comme l'agence).
 * Elles reviennent en phase 1, alimentées par le back-office.
 */
export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Trust />
      <HomeProducts />
      <CTA />
    </>
  );
};
