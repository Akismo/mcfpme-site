import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container } from '../../layout/Container.tsx';
import { Button } from '../../ui/Button.tsx';
import { Reveal } from '../../ui/Reveal.tsx';

const PRODUITS = [
  {
    nom: 'Crédits de marchés',
    desc: 'Financement de bons de commande et de marchés publics ou privés.',
    categorie: 'Crédit',
    href: '/produits?tab=credits',
  },
  {
    nom: 'Trésorerie',
    desc: 'Avance sur facture et fonds de roulement pour stabiliser votre cycle.',
    categorie: 'Crédit',
    href: '/produits?tab=credits',
  },
  {
    nom: 'Épargne projet',
    desc: 'Épargne ordinaire et épargne expresse, disponibles à tout moment.',
    categorie: 'Épargne',
    href: '/produits?tab=epargne',
  },
  {
    nom: 'Dépôt à terme',
    desc: 'Placement à durée ferme avec une rémunération garantie.',
    categorie: 'Placement',
    href: '/produits?tab=epargne',
  },
];

export const Products: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 lg:py-32 bg-white">
      <Container>
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl md:text-5xl text-brand leading-[1.1] mb-5">
                Des produits conçus pour la croissance
              </h2>
              <p className="text-[#4B5563] text-lg leading-relaxed">
                Nous offrons une gamme complète de produits financiers mutualistes, du financement
                de marché au crédit d'équipement, pour répondre aux besoins spécifiques de chaque
                étape de votre développement.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate('/produits')}
              className="self-start shrink-0"
            >
              Voir tout le catalogue
            </Button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {PRODUITS.map((p, index) => (
            <Reveal key={p.nom} className="h-full" delay={index * 70}>
              <Link
                to={p.href}
                className="mcf-card mcf-card-hover group h-full flex flex-col p-7 sm:p-8"
              >
                <p className="text-xs font-semibold text-[#B45309] mb-4">{p.categorie}</p>
                <h3 className="font-display text-2xl sm:text-3xl text-ink leading-snug mb-3">
                  {p.nom}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{p.desc}</p>
                <span className="mt-auto pt-7 inline-flex items-center text-sm font-semibold text-brand underline-offset-4 group-hover:underline">
                  Découvrir
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
