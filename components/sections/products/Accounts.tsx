import React from 'react';
import { Link } from 'react-router-dom';
import { ACCOUNT_TYPES } from '../../../constants/products.ts';
import { formatCFA } from '../../../utils/formatCurrency.ts';

export const Accounts: React.FC = () => {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {ACCOUNT_TYPES.map((a) => (
        <li key={a.profile}>
          <article className="mcf-card mcf-card-hover flex h-full flex-col p-7 sm:p-8">
            <h3 className="mb-1 font-display text-2xl leading-snug text-ink sm:text-3xl">
              {a.profile}
            </h3>
            <p className="mb-6 text-sm font-semibold text-body">{a.subtitle}</p>

            <div className="border-y border-line py-5">
              <p className="font-display text-3xl leading-none text-ink tabular-nums">
                {formatCFA(a.min)}
              </p>
              <p className="mt-2 text-sm text-body">{a.label}</p>
            </div>

            <ul className="mt-6 space-y-2.5">
              {a.benefits.map((b) => (
                <li key={b} className="text-sm leading-relaxed text-body tabular-nums">
                  {b}
                </li>
              ))}
            </ul>

            {a.listedTotal !== undefined && (
              <p role="note" className="mt-5 rounded-md border border-line bg-surface p-4 text-sm leading-relaxed text-body">
                À confirmer avec l’agence : les composantes indiquées totalisent{' '}
                <span className="tabular-nums">{formatCFA(a.listedTotal)}</span>, alors que le total
                annoncé est de <span className="tabular-nums">{formatCFA(a.min)}</span>.
                {a.discrepancyNote ? ` ${a.discrepancyNote}` : ''}
              </p>
            )}

            <div className="mt-auto flex flex-col items-start pt-6">
              <Link
                to="/contact"
                className="mcf-target inline-flex items-center text-sm font-semibold text-brand-dark underline underline-offset-4 hover:text-brand"
              >
                Contacter l’agence
                <span className="sr-only">
                  {' '}
                  au sujet du{' '}
                  {a.profile.startsWith('Compte') ? a.profile.toLowerCase() : `compte ${a.profile}`}
                </span>
              </Link>
              <Link
                to="/telechargements"
                className="mcf-target inline-flex items-center text-sm text-body underline underline-offset-4 hover:text-brand-dark"
              >
                Voir les pièces à fournir
              </Link>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
};
