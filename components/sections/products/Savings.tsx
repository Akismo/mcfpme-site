import React from 'react';
import { ProductCard } from './ProductCard.tsx';
import { SAVINGS_PRODUCTS } from '../../../constants/products.ts';

export const Savings: React.FC = () => {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {SAVINGS_PRODUCTS.map((formule) => (
        <li key={formule.title}>
          <ProductCard {...formule} action="Parler de cette formule" />
        </li>
      ))}
    </ul>
  );
};
