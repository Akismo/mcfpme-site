import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button.tsx';
import { Container } from '../layout/Container.tsx';

export const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex items-center pt-20">
      <Container className="text-center">
        <h1 className="text-9xl font-black text-[#BEDBC8] mb-4">404</h1>
        <h2 className="text-4xl font-black text-[#267C3C] mb-8 uppercase tracking-tighter">Page Introuvable</h2>
        <p className="text-gray-500 max-w-lg mx-auto mb-12 text-lg">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée. Revenons à l'essentiel : votre croissance.
        </p>
        <Button variant="primary" size="md" onClick={() => navigate('/')}>
          Retour à l'accueil
        </Button>
      </Container>
    </div>
  );
};