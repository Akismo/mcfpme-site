import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Home } from '../components/pages/Home.tsx';
import { MCFPME } from '../components/pages/MCF-PME.tsx';
import { Products } from '../components/pages/Products.tsx';
import { Contact } from '../components/pages/Contact.tsx';
import { Downloads } from '../components/pages/Downloads.tsx';
import { NotFound } from '../components/pages/NotFound.tsx';

/**
 * Routeur principal de l'application MCF-PME.
 * Définit la correspondance entre les URLs et les composants de pages.
 */
export const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/accueil" element={<Navigate to="/" replace />} />
      
      {/* Routes principales */}
      <Route path="/presentation" element={<MCFPME />} />
      <Route path="/produits" element={<Products />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/telechargements" element={<Downloads />} />

      {/* Aliases pour compatibilité */}
      <Route path="/MCF-PME" element={<Navigate to="/presentation" replace />} />
      <Route path="/Products" element={<Navigate to="/produits" replace />} />
      <Route path="/Downloads" element={<Navigate to="/telechargements" replace />} />
      
      {/* Capture toutes les routes non définies pour afficher la page 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

/**
 * Utilitaire de compatibilité pour convertir les anciens hash (#) en chemins de route.
 */
export const getRouteByHash = (hash: string) => {
  const cleanHash = hash.replace('#', '').toLowerCase();
  switch (cleanHash) {
    case 'accueil': return { path: '/', title: 'Accueil' };
    case 'presentation': 
    case 'mcf-pme': return { path: '/presentation', title: "L'Agence MCF-PME" };
    case 'produits': 
    case 'products': return { path: '/produits', title: 'Nos Solutions' };
    case 'contact': return { path: '/contact', title: 'Contact' };
    case 'telechargements': 
    case 'downloads': return { path: '/telechargements', title: 'Documents' };
    default: return { path: '/', title: 'Accueil' };
  }
};