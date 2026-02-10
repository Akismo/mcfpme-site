import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../constants/site.ts';

export const Footer: React.FC = () => {
  const logoUrl = "https://i.postimg.cc/wTdzHJR8/logo2-removebg-preview.png";

  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12 relative overflow-hidden">
      {/* Filigrane Institutionnel en arrière-plan */}
      <div className="absolute -bottom-24 -right-24 w-[35rem] h-[35rem] opacity-[0.03] pointer-events-none">
        <img src={logoUrl} alt="" className="w-full h-full grayscale invert object-contain" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1">
            <Link to="/" className="inline-block mb-8">
              <img src={logoUrl} alt="MCF-PME Logo" className="h-16 w-auto object-contain brightness-0 invert" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              {SITE_CONFIG.fullName}. <br/>Accompagner les PME ivoiriennes vers l'excellence financière.
            </p>
            <div className="flex space-x-4">
              <a href={SITE_CONFIG.socials.facebook} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#EC7E2F] transition-all">
                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
              </a>
              <a href={SITE_CONFIG.socials.linkedin} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#EC7E2F] transition-all">
                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black mb-8 text-white uppercase tracking-widest">Navigation</h3>
            <ul className="space-y-4 text-gray-400 text-sm font-bold">
              <li><Link to="/" className="hover:text-[#EC7E2F] transition-colors">Accueil</Link></li>
              <li><Link to="/presentation" className="hover:text-[#EC7E2F] transition-colors">Notre Institution</Link></li>
              <li><Link to="/produits" className="hover:text-[#EC7E2F] transition-colors">Crédits & Solutions</Link></li>
              <li><Link to="/telechargements" className="hover:text-[#EC7E2F] transition-colors">Documents</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black mb-8 text-white uppercase tracking-widest">Contact</h3>
            <ul className="space-y-4 text-gray-400 text-sm font-bold">
              <li className="text-[#BEDBC8]">{SITE_CONFIG.phone}</li>
              <li className="text-xs leading-relaxed opacity-80">{SITE_CONFIG.address}</li>
              <li className="text-[10px] text-gray-500 uppercase tracking-widest mt-4">Agréé par le MEF</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black mb-8 text-white uppercase tracking-widest">Portail Membres</h3>
            <p className="text-gray-500 text-xs mb-6 font-medium leading-relaxed">
              Téléchargez les formulaires d'adhésion pour rejoindre notre réseau mutualiste.
            </p>
            <Link to="/telechargements" className="block w-full py-4 bg-[#267C3C] text-white font-black text-center rounded-2xl hover:bg-[#1a5629] transition-all shadow-xl shadow-green-900/20">
              Espace Adhésion
            </Link>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 text-center">
          <p className="text-[10px] text-gray-600 font-bold uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};