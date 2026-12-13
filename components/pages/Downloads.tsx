import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../layout/Container.tsx';
import { PageHeader } from '../layout/PageHeader.tsx';
import { formatCFA } from '../../utils/formatCurrency.ts';
import { SITE_CONFIG } from '../../constants/site.ts';

type GuideTab = 'ouverture' | 'credit';

interface DownloadDoc {
  name: string;
  size: string;
  url: string;
}

export const Downloads: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GuideTab>('ouverture');

  // Tous les documents sont servis depuis le site, au format PDF.
  // Les trois formulaires manquants ont Ã©tÃ© produits Ã  partir du guide de
  // constitution du dossier ; ils restent Ã  valider par l'institution.
  const downloadDocs: DownloadDoc[] = [
    {
      name: "Page vierge pour lettre de demande de crÃ©dit",
      size: "27 KB",
      url: "/documents/lettre-demande-credit.pdf"
    },
    {
      name: "Document unique de demande de crÃ©dit",
      size: "4 KB",
      url: "/documents/formulaire-demande-credit.pdf"
    },
    {
      name: "ModÃ¨le de lettre de demande de crÃ©dit",
      size: "3 KB",
      url: "/documents/modele-lettre-demande-credit.pdf"
    },
    {
      name: "Document unique d'ouverture de compte mutualiste",
      size: "3 KB",
      url: "/documents/formulaire-ouverture-compte.pdf"
    }
  ];

  return (
    <div className="bg-white">
      <PageHeader
        title="PrÃ©parez votre dossier"
        subtitle="Retrouvez ici l'ensemble des formulaires officiels et le guide dÃ©taillÃ© des piÃ¨ces Ã  fournir pour vos dÃ©marches institutionnelles."
      />

      <section className="py-16 bg-white border-b border-gray-200">
        <Container>
          <h2 className="text-2xl font-bold text-[#267C3C] mb-8">Formulaires Ã  tÃ©lÃ©charger</h2>

          <div className="divide-y divide-gray-200 border-t border-gray-200">
            {downloadDocs.map((doc) => (
              <a
                key={doc.name}
                href={doc.url}
                download
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 hover:bg-gray-50"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">{doc.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">PDF Â· {doc.size}</p>
                </div>
                <span className="text-sm font-bold text-[#267C3C]">TÃ©lÃ©charger</span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Guide des PiÃ¨ces & Conditions */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#267C3C] mb-6 tracking-tighter">Guide de constitution du dossier</h2>
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => setActiveTab('ouverture')}
                className={`px-6 py-2.5 text-sm font-bold transition-colors ${activeTab === 'ouverture' ? 'bg-[#267C3C] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                Ouverture de compte
              </button>
              <button 
                onClick={() => setActiveTab('credit')}
                className={`px-6 py-2.5 text-sm font-bold transition-colors ${activeTab === 'credit' ? 'bg-[#267C3C] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                Demande de crÃ©dit
              </button>
            </div>
          </div>

          {activeTab === 'ouverture' ? (
            <div className="space-y-12">
              {/* Particuliers */}
              <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-8 bg-gray-50 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-[#267C3C]">Particuliers, Artisans & Auto-entrepreneurs</h3>
                    <p className="text-gray-500 font-medium text-sm">Conditions pour personnes physiques exerÃ§ant une activitÃ© licite.</p>
                  </div>
                  <div className="bg-white px-6 py-3 rounded-lg shadow-sm border border-gray-100">
                    <span className="block text-xs font-bold text-gray-400 mb-1">DÃ©pÃ´t Initial</span>
                    <span className="text-xl font-bold text-[#B45309]">{formatCFA(25000)}</span>
                  </div>
                </div>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <h4 className="font-bold text-gray-900 text-xs mb-6 flex items-center gap-2">
                      <div className="w-1.5 h-4 bg-[#B45309] rounded-md"></div>
                      Dossier Ã  fournir
                    </h4>
                    <ul className="space-y-4">
                      {[
                        "Formulaire d'adhÃ©sion dÃ»ment rempli",
                        "CNI originale + photocopie (valide) ou Passeport",
                        "Justificatif de domicile rÃ©cent (-3 mois) : Facture CIE/SODECI, Contrat de bail ou Quittance",
                        "2 photos d'identitÃ© rÃ©centes (fond blanc)",
                        "Preuve d'activitÃ© : RCCM, Attestation de dÃ©claration, ou 3 derniers reÃ§us de vente",
                        "Plan de localisation (schÃ©ma ou Google Maps)"
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-[#D8E9DF]/10 p-8 rounded-lg">
                    <h4 className="font-bold text-[#267C3C] text-xs mb-6">Fonctionnement du compte</h4>
                    <div className="space-y-4">
                      <div className="flex justify-between border-b border-[#D8E9DF]/30 pb-3">
                        <span className="text-sm font-medium text-gray-600">Solde minimum</span>
                        <span className="text-sm font-bold text-gray-900">{formatCFA(5000)}</span>
                      </div>
                      <div className="flex justify-between border-b border-[#D8E9DF]/30 pb-3">
                        <span className="text-sm font-medium text-gray-600">Frais tenue de compte</span>
                        <span className="text-sm font-bold text-gray-900">{formatCFA(1500)} / mois</span>
                      </div>
                      <p className="text-xs text-[#267C3C] font-bold mt-4">* Frais de tenue offerts la 1Ã¨re annÃ©e pour les nouveaux adhÃ©rents.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Entreprises */}
              <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-8 bg-[#267C3C] text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold">PME & Entreprises (SARL, SA, SARLU)</h3>
                    <p className="text-gray-200 font-medium text-sm">Pour les entitÃ©s mutualistes lÃ©galement constituÃ©es.</p>
                  </div>
                  <div className="bg-white/10 px-6 py-3 rounded-lg border border-white/20">
                    <span className="block text-xs font-bold text-gray-200 mb-1">Frais d'ouverture</span>
                    <span className="text-xl font-bold">{formatCFA(800000)}</span>
                  </div>
                </div>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div>
                      <h4 className="font-bold text-gray-900 text-xs mb-4">Documents communs requis</h4>
                      <ul className="grid grid-cols-1 gap-3">
                        {["Copie RCCM", "DÃ©claration Fiscale d'Existence (DFE)", "PiÃ¨ce d'identitÃ© des signataires", "Facture CIE/SODECI ou Contrat de bail", "Plan de localisation"].map((doc, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 bg-[#B45309] rounded-md"></div>
                            {doc}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                      <p className="text-xs text-orange-800 font-bold">
                        * Pour les SARL/SA : Ajouter les Statuts et le Journal d'Annonces LÃ©gales (facultatif).
                      </p>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-8 rounded-lg border border-gray-100">
                    <h4 className="font-bold text-[#267C3C] text-xs mb-6">DÃ©tails Financiers (Total {formatCFA(800000)})</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between"><span className="text-gray-500">Capital Social</span> <span className="font-bold">{formatCFA(300000)}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">DÃ©pÃ´t d'adhÃ©sion</span> <span className="font-bold">{formatCFA(200000)}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">DÃ©pÃ´t initial</span> <span className="font-bold text-[#B45309]">{formatCFA(100000)}</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Ligne de CrÃ©dit */}
                <div className="bg-white p-8 rounded-lg border border-gray-100 shadow-sm hover:border-[#267C3C]/30 transition-all">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-[#267C3C]/10 text-[#267C3C] rounded-lg flex items-center justify-center font-bold">A</div>
                    <h3 className="text-xl font-bold text-gray-900">Demande de CrÃ©dit MCF-PME</h3>
                  </div>
                  <ul className="space-y-4 text-sm text-gray-600">
                    <li className="border-l-2 border-gray-200 pl-3">Formulaire de demande (Document Unique)</li>
                    <li className="border-l-2 border-gray-200 pl-3">Lettre de demande de prÃªt signÃ©e</li>
                    <li className="border-l-2 border-gray-200 pl-3">Ã‰tat financier de la derniÃ¨re annÃ©e</li>
                    <li className="border-l-2 border-gray-200 pl-3">RelevÃ©s bancaires sur 12 mois</li>
                  </ul>
                </div>

                {/* Avance sur Facture */}
                <div className="bg-white p-8 rounded-lg border border-gray-100 shadow-sm hover:border-[#267C3C]/30 transition-all">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-[#B45309]/10 text-[#B45309] rounded-lg flex items-center justify-center font-bold">B</div>
                    <h3 className="text-xl font-bold text-gray-900">Justificatifs SpÃ©cifiques</h3>
                  </div>
                  <ul className="space-y-4 text-sm text-gray-600">
                    <li className="border-l-2 border-gray-200 pl-3">Bon de Commande ferme ou Contrat</li>
                    <li className="border-l-2 border-gray-200 pl-3">Photocopie de la facture rÃ©ceptionnÃ©e</li>
                    <li className="border-l-2 border-gray-200 pl-3">Bon de livraison ou attestation d'effectivitÃ©</li>
                  </ul>
                </div>
              </div>

              {/* Note Importante */}
              <div className="bg-[#267C3C] p-12 rounded-lg text-white flex flex-col md:flex-row items-center gap-12 mt-12 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-md -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-110"></div>
                 <div className="flex-grow">
                    <h4 className="text-2xl font-bold mb-4 tracking-tighter">Information Cruciale</h4>
                    <p className="text-gray-200 font-medium leading-relaxed">
                      L'ensemble de ces piÃ¨ces doit Ãªtre dÃ©posÃ© en format physique Ã  notre siÃ¨ge aprÃ¨s prÃ©-Ã©tude de votre dossier. La MCF-PME se rÃ©serve le droit de demander des piÃ¨ces complÃ©mentaires selon la nature spÃ©cifique de votre activitÃ©.
                    </p>
                 </div>
                 <Link to="/contact" className="px-10 py-5 bg-[#B45309] text-white font-bold rounded-lg hover:bg-white hover:text-[#267C3C] transition-all whitespace-nowrap">
                   Prendre rendez-vous
                 </Link>
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
};