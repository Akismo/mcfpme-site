import React from 'react';
import { Link } from 'react-router-dom';
import { SAVINGS_PRODUCTS } from '../../../constants/products.ts';

export const Savings: React.FC = () => {
  return (
    <div>
      <dl className="divide-y divide-gray-200 border-t border-gray-200">
        {SAVINGS_PRODUCTS.map((s) => (
          <div key={s.title} className="py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <dt className="font-bold text-xl text-[#267C3C]">{s.title}</dt>
            <dd className="text-gray-600 leading-relaxed md:col-span-2">{s.desc}</dd>
          </div>
        ))}
      </dl>

      <div className="pt-8">
        <Link
          to="/contact"
          className="inline-block px-6 py-3 bg-[#B45309] text-white font-bold hover:bg-[#92400E] transition-colors"
        >
          Parler de mon épargne
        </Link>
      </div>
    </div>
  );
};
