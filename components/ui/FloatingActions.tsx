import React, { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../../constants/site.ts';

/**
 * Raccourcis de contact flottants : bouton rond vert (56 px) qui déplie
 * deux actions — Appeler et Écrire. Aucune animation clignotante.
 */
export const FloatingActions: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const actions = [
    {
      id: 'phone',
      label: 'Appeler',
      link: `tel:${SITE_CONFIG.phone}`,
      icon: (
        <path
          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ),
    },
    {
      id: 'email',
      label: 'Écrire',
      link: `mailto:${SITE_CONFIG.email}`,
      icon: (
        <>
          <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
          <path d="m22 6-10 7L2 6" />
        </>
      ),
    },
  ];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[90] flex flex-col items-end gap-3">
      <div id="actions-contact" hidden={!isOpen} className={`flex-col items-end gap-2 ${isOpen ? 'flex' : ''}`}>
        {actions.map((action) => (
          <a
            key={action.id}
            href={action.link}
            className="mcf-target inline-flex items-center gap-2.5 rounded border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand-dark"
          >
            <svg
              className="h-4 w-4 text-brand"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              {action.icon}
            </svg>
            {action.label}
          </a>
        ))}
      </div>

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="actions-contact"
        aria-label={isOpen ? 'Fermer les actions de contact' : 'Ouvrir les actions de contact'}
        className="flex h-14 w-14 items-center justify-center rounded-full border border-[#1a5629] bg-brand text-white transition-colors hover:bg-[#1a5629]"
      >
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {isOpen ? (
            <>
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </>
          ) : (
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          )}
        </svg>
      </button>
    </div>
  );
};
