import React from 'react';
import { Hero } from '../sections/home/Hero.tsx';
import { About } from '../sections/home/About.tsx';
import { Trust } from '../sections/home/Trust.tsx';
import { Products as HomeProducts } from '../sections/home/Products.tsx';
import { News } from '../sections/home/News.tsx';
import { Testimonials } from '../sections/home/Testimonials.tsx';
import { Stats } from '../sections/home/Stats.tsx';
import { MediaLibrary } from '../sections/home/MediaLibrary.tsx';
import { PartnerBanner } from '../sections/home/PartnerBanner.tsx';
import { CTA } from '../sections/home/CTA.tsx';
import { PromoPopup } from '../sections/home/PromoPopup.tsx';

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Trust />
      <PartnerBanner />
      <HomeProducts />
      <News />
      <Stats />
      <Testimonials />
      <MediaLibrary />
      <CTA />
      <PromoPopup />
    </>
  );
};