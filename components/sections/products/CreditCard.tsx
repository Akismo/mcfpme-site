import React from 'react';

interface CreditCardProps {
  title: string;
  desc: string;
  tag: string;
  image: string;
}

export const CreditCard: React.FC<CreditCardProps> = ({ title, desc, tag, image }) => {
  return (
    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-[#EC7E2F]/30 transition-all duration-500 relative overflow-hidden group flex flex-col h-full">
      {/* Image Header with Tag Overlay */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="absolute top-5 left-5">
          <div className="px-4 py-1.5 bg-[#EC7E2F] text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg shadow-orange-900/20">
            {tag}
          </div>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-[#267C3C] transition-colors">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">{desc}</p>
        
        <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
          <button className="flex items-center text-[#EC7E2F] font-black text-[11px] uppercase tracking-widest hover:translate-x-2 transition-transform">
            En savoir plus 
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
          
          <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-[#267C3C] group-hover:bg-[#267C3C] group-hover:text-white transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
        </div>
      </div>

      {/* Subtle bottom accent line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#EC7E2F] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );
};