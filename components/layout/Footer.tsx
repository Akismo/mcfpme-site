import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../constants/site.ts';

const lien = 'text-gray-300 hover:text-white transition-colors';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#14251a] text-white pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
          <div>
            <Link to="/" className="inline-flex items-center mb-5" aria-label="MCF-PME, retour à l'accueil">
              <img
                src="/assets/brand/logo-mark.png"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">{SITE_CONFIG.fullName}.</p>
            <p className="text-gray-300 text-sm leading-relaxed mt-2">{SITE_CONFIG.slogan}.</p>
          </div>

          <div>
            <h2 className="font-sans text-sm font-bold mb-5 text-white">Navigation</h2>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className={lien}>Accueil</Link></li>
              <li><Link to="/presentation" className={lien}>Notre institution</Link></li>
              <li><Link to="/produits" className={lien}>Crédits et solutions</Link></li>
              <li><Link to="/telechargements" className={lien}>Documents</Link></li>
              <li><Link to="/contact" className={lien}>Contact</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-bold mb-5 text-white">Contact</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`tel:${SITE_CONFIG.phone}`} className={lien}>{SITE_CONFIG.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className={lien}>{SITE_CONFIG.email}</a>
              </li>
              <li className="text-gray-300 leading-relaxed">{SITE_CONFIG.address}</li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-bold mb-5 text-white">Documents</h2>
            <p className="text-gray-300 text-sm mb-5 leading-relaxed">
              Formulaires d'adhésion, de demande de crédit et pièces à fournir.
            </p>
            <Link
              to="/telechargements"
              className="inline-block px-5 py-3 bg-white text-[#267C3C] font-bold text-sm hover:bg-gray-100 transition-colors"
            >
              Voir les documents
            </Link>
          </div>
        </div>

        <div className="border-t border-white/15 pt-8">
          <p className="text-sm text-gray-300 text-center">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};
