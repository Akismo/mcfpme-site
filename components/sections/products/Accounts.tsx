import React from 'react';
import { ACCOUNT_TYPES } from '../../../constants/products.ts';
import { formatCFA } from '../../../utils/formatCurrency.ts';

export const Accounts: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 animate-fadeIn">
      {ACCOUNT_TYPES.map((a, i) => (
        <div key={i} className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-100 group hover:border-[#267C3C]/50 hover:shadow-2xl transition-all duration-500 flex flex-col h-full">
          {/* Header Image with Overlay Info */}
          <div className="relative h-64 overflow-hidden">
            <img 
              src={a.image} 
              alt={a.profile} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#267C3C] via-[#267C3C]/40 to-transparent"></div>
            
            {/* Header Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <span className="text-[#BEDBC8] text-[9px] font-black uppercase tracking-[0.2em] mb-1">
                {a.subtitle}
              </span>
              <h3 className="text-2xl font-black text-white mb-6 group-hover:text-[#EC7E2F] transition-colors">
                {a.profile}
              </h3>
              
              {/* Pricing Badge (Glassmorphism) */}
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl">
                <p className="text-[#BEDBC8] text-[9px] font-black uppercase tracking-widest leading-none mb-2">
                  {a.label || 'Dépôt initial requis'}
                </p>
                <p className="text-2xl font-black text-white leading-none">
                  {formatCFA(a.min)}
                </p>
              </div>
            </div>
          </div>

          <div className="p-10 flex flex-col flex-grow">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
              <div className="w-8 h-px bg-gray-200"></div>
              Avantages Inclus
            </h4>
            
            <ul className="space-y-4 mb-10 flex-grow">
              {a.benefits.map((b, idx) => (
                <li key={idx} className="flex items-start text-gray-600 text-sm group/item">
                  <div className="w-5 h-5 rounded-lg bg-[#267C3C]/5 flex items-center justify-center mr-4 flex-shrink-0 group-hover/item:bg-[#267C3C] group-hover/item:text-white transition-all">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-medium">{b}</span>
                </li>
              ))}
            </ul>
            
            <button className="w-full py-4 rounded-2xl bg-[#ECE7DF] border-2 border-transparent text-[#267C3C] font-black text-xs uppercase tracking-widest hover:bg-[#267C3C] hover:text-white hover:shadow-xl transition-all duration-300">
              Devenir membre
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};