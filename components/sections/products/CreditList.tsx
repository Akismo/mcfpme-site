import React from 'react';
import { CreditCard } from './CreditCard.tsx';
import { CREDIT_PRODUCTS } from '../../../constants/products.ts';

export const CreditList: React.FC = () => {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {CREDIT_PRODUCTS.map((credit) => (
        <li key={credit.title}>
          <CreditCard title={credit.title} desc={credit.desc} tag={credit.usage} />
        </li>
      ))}
    </ul>
  );
};
