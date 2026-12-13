import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container } from '../layout/Container.tsx';
import { PageHeader } from '../layout/PageHeader.tsx';
import { Tabs } from '../ui/Tabs.tsx';
import { CreditList } from '../sections/products/CreditList.tsx';
import { Savings } from '../sections/products/Savings.tsx';
import { Accounts } from '../sections/products/Accounts.tsx';

type TabType = 'credits' | 'epargne' | 'comptes';

const ID_PREFIX = 'produits';

const ONGLETS: Array<{ id: TabType; label: string }> = [
  { id: 'credits', label: 'Crédits' },
  { id: 'epargne', label: 'Épargne et DAT' },
  { id: 'comptes', label: 'Comptes mutualistes' },
];

/** Visuels d’illustration (photographies génériques, sans valeur documentaire). */
const PANNEAUX: Record<TabType, { titre: string; texte: string; image: string }> = {
  credits: {
    titre: 'Crédits',
    texte:
      'Cinq produits de financement, de la trésorerie courante à l’exécution des marchés. Garanties et conditions sont définies après étude du dossier.',
    image: '/assets/media/credit-fonds-roulement.jpg',
  },
  epargne: {
    titre: 'Épargne et dépôt à terme',
    texte:
      'Trois formules, selon la durée de placement et la disponibilité des fonds que vous souhaitez.',
    image: '/assets/media/epargne-dat.jpg',
  },
  comptes: {
    titre: 'Comptes mutualistes',
    texte:
      'Un compte par profil de membre. Les montants affichés sont ceux du guide de constitution du dossier.',
    image: '/assets/media/compte-entreprises.jpg',
  },
};

const isTab = (value: string | null): value is TabType =>
  value === 'credits' || value === 'epargne' || value === 'comptes';

export const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const param = searchParams.get('tab');
  const activeTab: TabType = isTab(param) ? param : 'credits';

  const handleTabChange = (tab: TabType) => {
    setSearchParams({ tab }, { replace: true });
  };

  return (
    <div>
      <PageHeader
        title="Solutions financières"
        subtitle="Crédits, épargne et comptes mutualistes pour les PME, les coopératives et les indépendants."
      />

      <section className="bg-white py-12 lg:py-16">
        <Container>
          <Tabs
            idPrefix={ID_PREFIX}
            label="Familles de solutions"
            tabs={ONGLETS}
            active={activeTab}
            onChange={handleTabChange}
            panelClassName="pt-10"
            renderPanel={(tab) => {
              const panneau = PANNEAUX[tab];
              return (
                <>
                  <div className="mb-10 grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-14">
                    <div>
                      <h2 className="font-display text-4xl leading-[1.1] text-brand-dark md:text-5xl">
                        {panneau.titre}
                      </h2>
                      <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
                        {panneau.texte}
                      </p>
                    </div>
                    <img
                      src={panneau.image}
                      alt=""
                      width={800}
                      height={450}
                      className="aspect-[16/9] w-full rounded-md border border-line object-cover"
                    />
                  </div>

                  {tab === 'credits' && <CreditList />}
                  {tab === 'epargne' && <Savings />}
                  {tab === 'comptes' && <Accounts />}

                  <p className="mt-10 max-w-2xl text-sm leading-relaxed text-body">
                    Les conditions présentées sont indicatives. Elles sont confirmées par l’agence
                    au moment de l’étude de votre dossier.
                  </p>
                </>
              );
            }}
          />
        </Container>
      </section>
    </div>
  );
};
