import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home } from '../components/pages/Home.tsx';
import { MCFPME } from '../components/pages/MCF-PME.tsx';
import { Products } from '../components/pages/Products.tsx';
import { Contact } from '../components/pages/Contact.tsx';
import { Downloads } from '../components/pages/Downloads.tsx';
import { NotFound } from '../components/pages/NotFound.tsx';

/**
 * Routeur principal de l'application MCF-PME.
 * Les alias de compatibilité et getRouteByHash ont été retirés : ils n'étaient
 * plus utilisés et doublaient chaque route.
 */
export const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/presentation" element={<MCFPME />} />
      <Route path="/produits" element={<Products />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/telechargements" element={<Downloads />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
