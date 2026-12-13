import React from 'react';
import { Link } from 'react-router-dom';

interface CreditCardProps {
  title: string;
  desc: string;
  tag: string;
  image?: string;
}

export const CreditCard: React.FC<CreditCardProps> = ({ title, desc, tag, image }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl hover:border-[#B45309]/30 transition-all duration-500 relative overflow-hidden group flex flex-col h-full">
      <div className="relative h-56 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt=""
            width={640}
            height={224}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full bg-gradient-to-br from-[#267C3C] to-[#1a5629] flex items-center justify-center"
            aria-hidden="true"
          >
            <svg className="w-16 h-16 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 7h6m-6 4h6m-6 4h3M5 3h14a1 1 0 011 1v16a1 1 0 01-1 1H5a1 1 0 01-1-1V4a1 1 0 011-1z" />
            </svg>
          </div>
        )}

        <div className="absolute top-5 left-5">
          <div className="px-4 py-1.5 bg-[#B45309] text-white text-xs font-black rounded-full uppercase tracking-widest">
            {tag}
          </div>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-[#267C3C] transition-colors">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-8 flex-grow">{desc}</p>

        <div className="mt-auto pt-6 border-t border-gray-100">
          <Link
            to="/contact"
            className="inline-flex items-center text-[#B45309] font-black text-xs uppercase tracking-widest hover:translate-x-2 transition-transform"
          >
            Demander ce crédit
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};
