import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../constants/site.ts';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-6" aria-label="MCF-PME, retour à l'accueil">
              <img
                src="/assets/brand/logo-mark.png"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              {SITE_CONFIG.fullName}.<br />
              {SITE_CONFIG.slogan}.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-black mb-6 text-white uppercase tracking-widest">Navigation</h2>
            <ul className="space-y-3 text-gray-300 text-sm font-bold">
              <li><Link to="/" className="hover:text-[#D8E9DF] transition-colors">Accueil</Link></li>
              <li><Link to="/presentation" className="hover:text-[#D8E9DF] transition-colors">Notre institution</Link></li>
              <li><Link to="/produits" className="hover:text-[#D8E9DF] transition-colors">Crédits &amp; solutions</Link></li>
              <li><Link to="/telechargements" className="hover:text-[#D8E9DF] transition-colors">Documents</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-black mb-6 text-white uppercase tracking-widest">Contact</h2>
            <ul className="space-y-3 text-gray-300 text-sm font-bold">
              <li>
                <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-[#D8E9DF] transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#D8E9DF] transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="text-xs leading-relaxed font-medium text-gray-400">{SITE_CONFIG.address}</li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-black mb-6 text-white uppercase tracking-widest">Documents</h2>
            <p className="text-gray-400 text-xs mb-5 font-medium leading-relaxed">
              Formulaires d'adhésion, de demande de crédit et pièces à fournir.
            </p>
            <Link
              to="/telechargements"
              className="block w-full py-3 bg-[#267C3C] text-white font-black text-center rounded-xl hover:bg-[#1a5629] transition-colors"
            >
              Voir les documents
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};
