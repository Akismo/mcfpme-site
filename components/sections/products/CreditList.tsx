import React from 'react';
import { CreditCard } from './CreditCard.tsx';
import { CREDIT_PRODUCTS } from '../../../constants/products.ts';

export const CreditList: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {CREDIT_PRODUCTS.map((c) => (
        <CreditCard key={c.title} {...c} />
      ))}
    </div>
  );
};
