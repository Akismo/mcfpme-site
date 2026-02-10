import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container } from '../layout/Container.tsx';
import { PageHeader } from '../layout/PageHeader.tsx';
import { CreditList } from '../sections/products/CreditList.tsx';
import { Savings } from '../sections/products/Savings.tsx';
import { Accounts } from '../sections/products/Accounts.tsx';

type TabType = 'credits' | 'epargne' | 'comptes';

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
    <div className="bg-transparent">
      <PageHeader 
        title="Solutions Financières" 
        subtitle="Des produits flexibles et adaptés au cycle de vie de chaque acteur économique de Côte d'Ivoire."
        badge="Notre Catalogue"
      />

      <section className="pb-24">
        <Container>
          <div className="flex justify-center mb-16 -mt-10 relative z-10">
            <div className="inline-flex p-1.5 bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20">
              <button
                onClick={() => handleTabChange('credits')}
                className={`px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 ${activeTab === 'credits' ? 'bg-[#EC7E2F] text-white shadow-lg' : 'text-gray-500 hover:text-[#267C3C] hover:bg-gray-50'}`}
              >
                Packs de Crédits
              </button>
              <button
                onClick={() => handleTabChange('epargne')}
                className={`px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 ${activeTab === 'epargne' ? 'bg-[#EC7E2F] text-white shadow-lg' : 'text-gray-500 hover:text-[#267C3C] hover:bg-gray-50'}`}
              >
                Épargne & DAT
              </button>
              <button
                onClick={() => handleTabChange('comptes')}
                className={`px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 ${activeTab === 'comptes' ? 'bg-[#EC7E2F] text-white shadow-lg' : 'text-gray-500 hover:text-[#267C3C] hover:bg-gray-50'}`}
              >
                Comptes Mutualistes
              </button>
            </div>
          </div>

          <div className="min-h-[400px]">
            {activeTab === 'credits' && <CreditList />}
            {activeTab === 'epargne' && <Savings />}
            {activeTab === 'comptes' && <Accounts />}
          </div>
        </Container>
      </section>
    </div>
  );
};