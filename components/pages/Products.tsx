import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container } from '../layout/Container.tsx';
import { PageHeader } from '../layout/PageHeader.tsx';
import { CreditList } from '../sections/products/CreditList.tsx';
import { Savings } from '../sections/products/Savings.tsx';
import { Accounts } from '../sections/products/Accounts.tsx';

type TabType = 'credits' | 'epargne' | 'comptes';

const ONGLETS: Array<{ id: TabType; label: string }> = [
  { id: 'credits', label: 'Crédits' },
  { id: 'epargne', label: 'Épargne et DAT' },
  { id: 'comptes', label: 'Comptes mutualistes' },
];

export const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<TabType>('credits');

  useEffect(() => {
    const tab = searchParams.get('tab') as TabType;
    if (tab && ['credits', 'epargne', 'comptes'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  return (
    <div className="bg-white">
      <PageHeader
        title="Solutions financières"
        subtitle="Des produits adaptés au cycle de vie de chaque acteur économique de Côte d'Ivoire."
      />

      <section className="py-12">
        <Container>
          <div className="flex flex-wrap gap-2 border-b border-gray-200 mb-10">
            {ONGLETS.map((onglet) => (
              <button
                key={onglet.id}
                type="button"
                onClick={() => handleTabChange(onglet.id)}
                aria-pressed={activeTab === onglet.id}
                className={`px-5 py-3 text-sm font-bold transition-colors border-b-2 -mb-px ${
                  activeTab === onglet.id
                    ? 'border-[#B45309] text-[#B45309]'
                    : 'border-transparent text-gray-600 hover:text-[#267C3C]'
                }`}
              >
                {onglet.label}
              </button>
            ))}
          </div>

          <div className="min-h-[300px]">
            {activeTab === 'credits' && <CreditList />}
            {activeTab === 'epargne' && <Savings />}
            {activeTab === 'comptes' && <Accounts />}
          </div>
        </Container>
      </section>
    </div>
  );
};
