import React, { useState } from 'react';
import { SITE_CONFIG } from '../../constants/site.ts';

/**
 * Raccourcis de contact flottants.
 * Le bouton rond a été remplacé par un bouton rectangulaire libellé.
 */
export const FloatingActions: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    { id: 'phone', label: 'Appeler', link: `tel:${SITE_CONFIG.phone}` },
    { id: 'email', label: 'Écrire', link: `mailto:${SITE_CONFIG.email}` },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end gap-2">
      {isOpen && (
        <div className="flex flex-col items-end gap-2">
          {actions.map((action) => (
            <a
              key={action.id}
              href={action.link}
              className="px-4 py-2 bg-white border border-gray-300 text-sm font-semibold text-gray-900 hover:bg-gray-50"
            >
              {action.label}
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Fermer les actions de contact' : 'Ouvrir les actions de contact'}
        className="px-4 py-3 bg-[#267C3C] text-white text-sm font-bold hover:bg-[#1a5629] transition-colors"
      >
        Contact
      </button>
    </div>
  );
};
