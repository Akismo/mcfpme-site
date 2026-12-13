import React, { useState } from 'react';
import { SITE_CONFIG } from '../../constants/site.ts';

export const FloatingActions: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    {
      id: 'phone',
      label: 'Appeler',
      link: `tel:${SITE_CONFIG.phone}`,
      className: 'bg-[#B45309] text-white hover:bg-[#92400E]',
      icone: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
    {
      id: 'email',
      label: 'E-mail',
      link: `mailto:${SITE_CONFIG.email}`,
      className: 'bg-white text-[#267C3C] hover:bg-gray-100 border border-gray-200',
      icone: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end gap-3">
      <div
        className={`flex flex-col items-end gap-3 transition-all duration-300 ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {actions.map((action) => (
          <a
            key={action.id}
            href={action.link}
            aria-label={action.label}
            tabIndex={isOpen ? 0 : -1}
            className={`flex items-center gap-3 pl-4 pr-4 h-12 rounded-full shadow-lg transition-colors ${action.className}`}
          >
            <span className="text-xs font-black uppercase tracking-widest">{action.label}</span>
            {action.icone}
          </a>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Fermer les actions de contact' : 'Ouvrir les actions de contact'}
        className={`w-14 h-14 flex items-center justify-center rounded-full shadow-xl transition-all duration-300 ${
          isOpen ? 'bg-gray-900 rotate-45' : 'bg-[#267C3C] rotate-0'
        } text-white`}
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
};
