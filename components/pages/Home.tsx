import React from 'react';
import { Hero } from '../sections/home/Hero.tsx';
import { About } from '../sections/home/About.tsx';
import { Trust } from '../sections/home/Trust.tsx';
import { Products as HomeProducts } from '../sections/home/Products.tsx';
import { PlanStrategique } from '../sections/actualites/PlanStrategique.tsx';
import { Gallery } from '../sections/actualites/Gallery.tsx';
import { Videos } from '../sections/actualites/Videos.tsx';
import { NewsDates } from '../sections/actualites/NewsDates.tsx';
import { Partners } from '../sections/actualites/Partners.tsx';
import { Chiffres } from '../sections/home/Chiffres.tsx';
import { Simulateur } from '../sections/home/Simulateur.tsx';
import { CTA } from '../sections/home/CTA.tsx';

/**
 * Les sections d’actualités, de galerie, de vidéos et de partenaires
 * reprennent les ressources publiées par la MCF-PME. Elles sont alimentées
 * par les fichiers JSON de content/ et modifiables dans /admin (Decap CMS).
 */
export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Trust />
      <HomeProducts />
      <PlanStrategique />
      <Gallery />
      <Videos />
      <NewsDates />
      <Chiffres />
      <Simulateur />
      <Partners />
      <CTA />
    </>
  );
};
