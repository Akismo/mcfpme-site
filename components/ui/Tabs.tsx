import React, { useRef } from 'react';
import { cn } from '../../utils/cn.ts';

export interface TabItem<T extends string> {
  id: T;
  label: string;
}

interface TabsProps<T extends string> {
  /** Préfixe des identifiants, pour relier onglets et panneaux. */
  idPrefix: string;
  label: string;
  tabs: Array<TabItem<T>>;
  active: T;
  onChange: (id: T) => void;
  /** Contenu du panneau : monté uniquement pour l’onglet actif. */
  renderPanel: (id: T) => React.ReactNode;
  className?: string;
  panelClassName?: string;
}

export const tabId = (prefix: string, id: string) => `${prefix}-onglet-${id}`;
export const panelId = (prefix: string, id: string) => `${prefix}-panneau-${id}`;

/**
 * Onglets accessibles (modèle WAI-ARIA) : flèches gauche/droite, Début et Fin
 * déplacent la sélection ; seul l’onglet actif est dans l’ordre de tabulation.
 */
export function Tabs<T extends string>({
  idPrefix,
  label,
  tabs,
  active,
  onChange,
  renderPanel,
  className,
  panelClassName,
}: TabsProps<T>) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    let next = -1;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next < 0) return;
    event.preventDefault();
    onChange(tabs[next].id);
    refs.current[tabs[next].id]?.focus();
  };

  return (
    <>
    <div
      role="tablist"
      aria-label={label}
      className={cn('flex border-b border-line sm:gap-1', className)}
    >
      {tabs.map((tab, index) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            ref={(node) => {
              refs.current[tab.id] = node;
            }}
            id={tabId(idPrefix, tab.id)}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={panelId(idPrefix, tab.id)}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              'mcf-target -mb-px min-w-0 flex-1 border-b-2 px-2 py-2 text-center text-sm font-semibold leading-tight transition-colors sm:flex-none sm:px-5 sm:text-left',
              selected
                ? 'border-accent text-accent-hover'
                : 'border-transparent text-body hover:text-brand-dark',
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>

    {tabs.map((tab) => {
      const selected = tab.id === active;
      return (
        <div
          key={tab.id}
          role="tabpanel"
          id={panelId(idPrefix, tab.id)}
          aria-labelledby={tabId(idPrefix, tab.id)}
          hidden={!selected}
          tabIndex={selected ? 0 : undefined}
          className={cn(
            'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand',
            panelClassName,
          )}
        >
          {selected ? renderPanel(tab.id) : null}
        </div>
      );
    })}
    </>
  );
}
