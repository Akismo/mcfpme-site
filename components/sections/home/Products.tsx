import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from '../../layout/Container.tsx';
import { Button } from '../../ui/Button.tsx';

const PRODUITS = [
  { nom: 'Crédits de marchés', desc: 'Financement de bons de commande et de marchés publics.' },
  { nom: 'Trésorerie', desc: 'Avance sur facture et fonds de roulement.' },
  { nom: 'Épargne projet', desc: 'Épargne ordinaire et épargne expresse.' },
  { nom: 'Dépôt à terme', desc: 'Placement à durée ferme, rémunération garantie.' },
];

export const Products: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#267C3C] mb-6 leading-tight">
              Des produits conçus pour la croissance
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Nous offrons une gamme complète de produits financiers mutualistes, du financement de
              marché au crédit d'équipement, pour répondre aux besoins spécifiques de chaque étape de
              votre développement.
            </p>
            <Button variant="outline" onClick={() => navigate('/produits')}>
              Voir tout le catalogue
            </Button>
          </div>

          <dl className="divide-y divide-gray-200 border-t border-gray-200">
            {PRODUITS.map((p) => (
              <div key={p.nom} className="py-4">
                <dt className="font-bold text-gray-900">{p.nom}</dt>
                <dd className="text-gray-600 text-sm mt-1">{p.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
};
