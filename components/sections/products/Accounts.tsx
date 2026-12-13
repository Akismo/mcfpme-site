import React from 'react';
import { Link } from 'react-router-dom';
import { ACCOUNT_TYPES } from '../../../constants/products.ts';
import { formatCFA } from '../../../utils/formatCurrency.ts';

export const Accounts: React.FC = () => {
  return (
    <div className="divide-y divide-gray-200 border-t border-gray-200">
      {ACCOUNT_TYPES.map((a) => (
        <div key={a.profile} className="py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-[#267C3C] mb-1">{a.profile}</h3>
            <p className="text-gray-600 text-sm">{a.subtitle}</p>
            <p className="text-gray-900 font-bold mt-4">{formatCFA(a.min)}</p>
            <p className="text-gray-600 text-xs mt-1">{a.label}</p>
          </div>

          <div className="lg:col-span-2">
            <ul className="space-y-2 mb-6">
              {a.benefits.map((b) => (
                <li key={b} className="text-gray-700 text-sm leading-relaxed">{b}</li>
              ))}
            </ul>

            <Link
              to="/contact"
              className="inline-block px-6 py-3 bg-[#267C3C] text-white font-bold hover:bg-[#1a5629] transition-colors"
            >
              Devenir membre
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};
