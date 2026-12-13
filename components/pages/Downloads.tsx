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
  type: 'PDF' | 'DOCX';
  /** Lien direct vers le fichier. Absent = document à demander par e-mail. */
  url?: string;
}

export const Downloads: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GuideTab>('ouverture');

  const docsToRequest = encodeURIComponent(
    '[Site] Demande de formulaire MCF-PME'
  );

  // Les trois liens précédents pointaient vers la recherche du Google Drive
  // personnel du propriétaire (drive.google.com/.../search?q=parent:...),
  // donc vers une page de connexion pour tout visiteur. Seul le document
  // réellement partagé conserve un lien direct.
  const downloadDocs: DownloadDoc[] = [
    {
      name: "Page Vierge pour Lettre de Demande de Crédit",
      size: "450 KB",
      type: "PDF",
      url: "https://drive.google.com/file/d/19iDyw9zYuRUBh1Z-jGEeDfgozKcdC-G4/view?usp=sharing"
    },
    {
      name: "Document Unique de Demande de Crédit MCF-PME",
      size: "1,4 MB",
      type: "PDF"
    },
    {
      name: "Modèle de Lettre de Demande de Crédit",
      size: "55 KB",
      type: "DOCX"
    },
    {
      name: "Doc. Unique d'Ouverture de Compte Courant Mutualiste & Personnes Physiques",
      size: "1,2 MB",
      type: "PDF"
    }
  ];

  return (
    <div className="bg-white">
      <PageHeader 
        badge="Espace Documentaire"
        title="Préparez votre dossier"
        subtitle="Retrouvez ici l'ensemble des formulaires officiels et le guide détaillé des pièces à fournir pour vos démarches institutionnelles."
      />

      {/* Section Téléchargements Rapides */}
      <section className="py-20 bg-gray-50/50">
        <Container>
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 bg-[#267C3C] rounded-2xl flex items-center justify-center text-white shadow-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" /></svg>
            </div>
            <h2 className="text-3xl font-black text-[#267C3C] uppercase tracking-tighter">Formulaires à télécharger</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {downloadDocs.map((doc) => {
              const href = doc.url ?? `mailto:${SITE_CONFIG.email}?subject=${docsToRequest}`;
              const externe = Boolean(doc.url);
              return (
                <a
                  key={doc.name}
                  href={href}
                  target={externe ? '_blank' : undefined}
                  rel={externe ? 'noopener noreferrer' : undefined}
                  className="group bg-white p-8 rounded-2xl border border-gray-100 hover:border-[#B45309]/30 hover:shadow-2xl transition-all duration-500 flex items-center justify-between"
                >
                  <div className="flex items-center gap-6">
                    <div className={`w-14 h-14 flex items-center justify-center rounded-2xl font-black text-xs ${doc.type === 'PDF' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>
                      {doc.type}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-base group-hover:text-[#267C3C] transition-colors line-clamp-2 pr-4">{doc.name}</h3>
                      <div className="flex items-center gap-3 mt-1.5">
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">{doc.size}</p>
                        <div className="w-1 h-1 bg-gray-300 rounded-full" aria-hidden="true"></div>
                        <p className="text-xs text-[#B45309] font-bold uppercase tracking-widest">
                          {externe ? 'Télécharger' : 'Demander par e-mail'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl text-gray-500 group-hover:text-white group-hover:bg-[#B45309] transition-all" aria-hidden="true">
                    {externe ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    ) : (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    )}
                  </div>
                </a>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Guide des Pièces & Conditions */}
      <section className="py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-[#267C3C] mb-6 uppercase tracking-tighter">Guide de constitution du dossier</h2>
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => setActiveTab('ouverture')}
                className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'ouverture' ? 'bg-[#267C3C] text-white shadow-lg' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
              >
                Ouverture de compte
              </button>
              <button 
                onClick={() => setActiveTab('credit')}
                className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'credit' ? 'bg-[#267C3C] text-white shadow-lg' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
              >
                Demande de crédit
              </button>
            </div>
          </div>

          {activeTab === 'ouverture' ? (
            <div className="space-y-12 animate-fadeIn">
              {/* Particuliers */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-8 bg-gray-50 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-black text-[#267C3C]">Particuliers, Artisans & Auto-entrepreneurs</h3>
                    <p className="text-gray-500 font-medium text-sm">Conditions pour personnes physiques exerçant une activité licite.</p>
                  </div>
                  <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100">
                    <span className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Dépôt Initial</span>
                    <span className="text-xl font-black text-[#B45309]">{formatCFA(25000)}</span>
                  </div>
                </div>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest mb-6 flex items-center gap-2">
                      <div className="w-1.5 h-4 bg-[#B45309] rounded-full"></div>
                      Dossier à fournir
                    </h4>
                    <ul className="space-y-4">
                      {[
                        "Formulaire d'adhésion dûment rempli",
                        "CNI originale + photocopie (valide) ou Passeport",
                        "Justificatif de domicile récent (-3 mois) : Facture CIE/SODECI, Contrat de bail ou Quittance",
                        "2 photos d'identité récentes (fond blanc)",
                        "Preuve d'activité : RCCM, Attestation de déclaration, ou 3 derniers reçus de vente",
                        "Plan de localisation (schéma ou Google Maps)"
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                          <svg className="w-5 h-5 text-[#267C3C] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-[#D8E9DF]/10 p-8 rounded-[2rem]">
                    <h4 className="font-black text-[#267C3C] uppercase text-xs tracking-widest mb-6">Fonctionnement du compte</h4>
                    <div className="space-y-4">
                      <div className="flex justify-between border-b border-[#D8E9DF]/30 pb-3">
                        <span className="text-sm font-medium text-gray-600">Solde minimum</span>
                        <span className="text-sm font-black text-gray-900">{formatCFA(5000)}</span>
                      </div>
                      <div className="flex justify-between border-b border-[#D8E9DF]/30 pb-3">
                        <span className="text-sm font-medium text-gray-600">Frais tenue de compte</span>
                        <span className="text-sm font-black text-gray-900">{formatCFA(1500)} / mois</span>
                      </div>
                      <p className="text-xs text-[#267C3C] font-bold italic mt-4">* Frais de tenue offerts la 1ère année pour les nouveaux adhérents.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Entreprises */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-8 bg-[#267C3C] text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-black">PME & Entreprises (SARL, SA, SARLU)</h3>
                    <p className="text-[#D8E9DF] font-medium text-sm">Pour les entités mutualistes légalement constituées.</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20">
                    <span className="block text-xs font-black text-[#D8E9DF] uppercase tracking-widest mb-1">Frais d'ouverture</span>
                    <span className="text-xl font-black">{formatCFA(800000)}</span>
                  </div>
                </div>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div>
                      <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest mb-4">Documents communs requis</h4>
                      <ul className="grid grid-cols-1 gap-3">
                        {["Copie RCCM", "Déclaration Fiscale d'Existence (DFE)", "Pièce d'identité des signataires", "Facture CIE/SODECI ou Contrat de bail", "Plan de localisation"].map((doc, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 bg-[#B45309] rounded-full"></div>
                            {doc}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                      <p className="text-xs text-orange-800 font-bold italic">
                        * Pour les SARL/SA : Ajouter les Statuts et le Journal d'Annonces Légales (facultatif).
                      </p>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
                    <h4 className="font-black text-[#267C3C] uppercase text-xs tracking-widest mb-6">Détails Financiers (Total {formatCFA(800000)})</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between"><span className="text-gray-500">Capital Social</span> <span className="font-bold">{formatCFA(300000)}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Dépôt d'adhésion</span> <span className="font-bold">{formatCFA(200000)}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Dépôt initial</span> <span className="font-bold text-[#B45309]">{formatCFA(100000)}</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8 animate-fadeIn">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Ligne de Crédit */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:border-[#267C3C]/30 transition-all">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-[#267C3C]/10 text-[#267C3C] rounded-2xl flex items-center justify-center font-black">A</div>
                    <h3 className="text-xl font-black text-gray-900">Demande de Crédit MCF-PME</h3>
                  </div>
                  <ul className="space-y-4 text-sm text-gray-600">
                    <li className="flex gap-3"><svg className="w-5 h-5 text-[#B45309] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg> Formulaire de demande (Document Unique)</li>
                    <li className="flex gap-3"><svg className="w-5 h-5 text-[#B45309] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg> Lettre de demande de prêt signée</li>
                    <li className="flex gap-3"><svg className="w-5 h-5 text-[#B45309] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg> État financier de la dernière année</li>
                    <li className="flex gap-3"><svg className="w-5 h-5 text-[#B45309] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg> Relevés bancaires sur 12 mois</li>
                  </ul>
                </div>

                {/* Avance sur Facture */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:border-[#267C3C]/30 transition-all">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-[#B45309]/10 text-[#B45309] rounded-2xl flex items-center justify-center font-black">B</div>
                    <h3 className="text-xl font-black text-gray-900">Justificatifs Spécifiques</h3>
                  </div>
                  <ul className="space-y-4 text-sm text-gray-600">
                    <li className="flex gap-3"><svg className="w-5 h-5 text-[#267C3C] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg> Bon de Commande ferme ou Contrat</li>
                    <li className="flex gap-3"><svg className="w-5 h-5 text-[#267C3C] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg> Photocopie de la facture réceptionnée</li>
                    <li className="flex gap-3"><svg className="w-5 h-5 text-[#267C3C] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg> Bon de livraison ou attestation d'effectivité</li>
                  </ul>
                </div>
              </div>

              {/* Note Importante */}
              <div className="bg-[#267C3C] p-12 rounded-3xl text-white flex flex-col md:flex-row items-center gap-12 mt-12 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-110"></div>
                 <div className="flex-grow">
                    <h4 className="text-2xl font-black mb-4 uppercase tracking-tighter">Information Cruciale</h4>
                    <p className="text-[#D8E9DF] font-medium leading-relaxed">
                      L'ensemble de ces pièces doit être déposé en format physique à notre siège après pré-étude de votre dossier. La MCF-PME se réserve le droit de demander des pièces complémentaires selon la nature spécifique de votre activité.
                    </p>
                 </div>
                 <Link to="/contact" className="px-10 py-5 bg-[#B45309] text-white font-black rounded-2xl shadow-xl hover:bg-white hover:text-[#267C3C] transition-all whitespace-nowrap">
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