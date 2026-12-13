import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../constants/site.ts';
import { ButtonLink } from '../ui/ButtonLink.tsx';

const lien = 'mcf-target inline-flex items-center text-gray-300 hover:text-white underline-offset-4 hover:underline';

export const Footer: React.FC = () => {
  return (
    <footer className="mcf-dark-surface bg-ink text-white pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 mb-14">
          <div>
            <Link
              to="/"
              className="mcf-target inline-flex items-center gap-3 mb-5"
              aria-label={`${SITE_CONFIG.name} : retour à l’accueil`}
            >
              <img
                src="/assets/brand/logo-mark.png"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 object-contain brightness-0 invert"
              />
              <span className="font-display text-2xl leading-none">{SITE_CONFIG.name}</span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">{SITE_CONFIG.fullName}</p>
            <p className="text-gray-300 text-sm leading-relaxed mt-2">{SITE_CONFIG.slogan}</p>
          </div>

          <nav aria-label="Pied de page">
            <h2 className="font-sans text-sm font-semibold mb-3 text-white">Navigation</h2>
            <ul className="text-sm">
              <li><Link to="/" className={lien}>Accueil</Link></li>
              <li><Link to="/produits" className={lien}>Nos solutions</Link></li>
              <li><Link to="/presentation" className={lien}>Notre institution</Link></li>
              <li><Link to="/telechargements" className={lien}>Documents</Link></li>
              <li><Link to="/contact" className={lien}>Contact</Link></li>
            </ul>
          </nav>

          <div>
            <h2 className="font-sans text-sm font-semibold mb-3 text-white">Nous joindre</h2>
            <ul className="text-sm">
              <li>
                <a href={`tel:${SITE_CONFIG.phone}`} className={`${lien} tabular-nums`}>
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className={lien}>{SITE_CONFIG.email}</a>
              </li>
            </ul>
            <p className="mt-3 text-sm text-gray-300 leading-relaxed">{SITE_CONFIG.address}</p>
            <p className="mt-3 text-sm text-gray-300 leading-relaxed">
              {SITE_CONFIG.hours.week}
              <br />
              {SITE_CONFIG.hours.sat}
            </p>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold mb-3 text-white">Préparer votre dossier</h2>
            <p className="text-gray-300 text-sm mb-5 leading-relaxed">
              Formulaires de demande de crédit et d’ouverture de compte, pièces à fournir.
            </p>
            <ButtonLink to="/telechargements" variant="light" className="text-sm">
              Voir les documents
            </ButtonLink>
          </div>
        </div>

        <div className="border-t border-white/15 pt-8">
          <p className="text-sm text-gray-300">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};
