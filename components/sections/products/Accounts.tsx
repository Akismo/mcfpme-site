import React from 'react';
import { Link } from 'react-router-dom';
import { ACCOUNT_TYPES } from '../../../constants/products.ts';
import { formatCFA } from '../../../utils/formatCurrency.ts';

export const Accounts: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {ACCOUNT_TYPES.map((a) => (
        <article key={a.profile} className="mcf-card mcf-card-hover flex flex-col p-7 sm:p-8">
          <h3 className="font-display text-2xl text-brand leading-snug mb-1 md:min-h-[4.5rem]">
            {a.profile}
          </h3>
          <p className="text-sm text-[#4B5563]">{a.subtitle}</p>

          <div className="mt-7 pb-7 border-b border-line">
            <p className="font-display text-3xl text-ink leading-none">{formatCFA(a.min)}</p>
            <p className="text-xs text-[#4B5563] mt-2">{a.label}</p>
          </div>

          <ul className="mt-6 space-y-3">
            {a.benefits.map((b) => (
              <li key={b} className="flex gap-2.5 text-sm text-[#4B5563] leading-relaxed">
                <span
                  aria-hidden="true"
                  className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#B45309]"
                />
                {b}
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            className="mt-auto pt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand"
          >
            Devenir membre
            <span aria-hidden="true">→</span>
          </Link>
        </article>
      ))}
    </div>
  );
};
