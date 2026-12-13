import React from 'react';
import { Hero } from '../sections/home/Hero.tsx';
import { About } from '../sections/home/About.tsx';
import { Trust } from '../sections/home/Trust.tsx';
import { Products as HomeProducts } from '../sections/home/Products.tsx';
import { Chiffres } from '../sections/home/Chiffres.tsx';
import { Simulateur } from '../sections/home/Simulateur.tsx';
import { CTA } from '../sections/home/CTA.tsx';

/**
 * Sections retirées le 2026-12-13 : Testimonials, PartnerBanner, Stats,
 * PromoPopup, News, MediaLibrary. Toutes reposaient sur du contenu non
 * vérifiable (témoignages et partenaires non autorisés, chiffres non sourcés,
 * articles datés de 2024, photos de banque d’images présentées comme l’agence).
 * Elles reviennent en phase 1, alimentées par le back-office.
 *
 * Les chiffres affichés aujourd’hui sont calculés à partir du catalogue de
 * produits et du guide du dossier : aucune donnée institutionnelle inventée.
 */
export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Trust />
      <HomeProducts />
      <Chiffres />
      <Simulateur />
      <CTA />
    </>
  );
};
