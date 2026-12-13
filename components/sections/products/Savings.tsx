import React from 'react';
import { SAVINGS_PRODUCTS } from '../../../constants/products.ts';

export const Savings: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fadeIn">
      {SAVINGS_PRODUCTS.map((s, i) => (
        <div key={i} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl hover:border-[#267C3C]/30 transition-all duration-500 overflow-hidden flex flex-col h-full">
          {/* Image Header */}
          <div className="relative h-48 overflow-hidden">
            {s.image ? (
              <img 
                src={s.image} 
                alt=""
                width={800}
                height={384}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#267C3C] to-[#1a5629]" aria-hidden="true" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#267C3C]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Icon Overlay */}
            <div className="absolute -bottom-6 left-8">
              <div className="w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center text-[#B45309] group-hover:scale-110 transition-transform duration-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="p-8 pt-12 flex flex-col flex-grow">
            <h3 className="text-2xl font-black text-[#267C3C] mb-4 group-hover:text-[#B45309] transition-colors">{s.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
              {s.desc}
            </p>
            
            <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-widest text-gray-400 group-hover:text-[#267C3C] transition-colors">Solution Épargne</span>
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-[#267C3C] group-hover:bg-[#267C3C] group-hover:text-white transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};