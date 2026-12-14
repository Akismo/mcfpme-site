import React, { useState } from 'react';
import { Container } from '../layout/Container.tsx';
import { PageHeader } from '../layout/PageHeader.tsx';
import { ButtonLink } from '../ui/ButtonLink.tsx';
import { Tabs } from '../ui/Tabs.tsx';
import { formatCFA } from '../../utils/formatCurrency.ts';

type GuideTab = 'ouverture' | 'credit';

interface DownloadDoc {
  name: string;
  description: string;
  /** Taille réelle du fichier (1 Ko = 1 024 octets) ; à recalculer si le PDF change. */
  size: string;
  url: string;
  /** « origine » : repris du site d’origine ; « modele » : généré, à valider par la MCF-PME. */
  status: 'origine' | 'modele';
}

const ID_PREFIX = 'guide';

const GUIDE_TABS: Array<{ id: GuideTab; label: string }> = [
  { id: 'ouverture', label: "Ouverture de compte" },
  { id: 'credit', label: 'Demande de crédit' },
];

/**
 * Les 4 PDF sont servis par le site (public/documents). Un seul provient du
 * site d’origine ; les trois autres sont des modèles de travail produits à
 * partir du guide de constitution du dossier et DOIVENT être validés par la
 * MCF-PME avant d’être présentés comme formulaires officiels.
 */
const DOWNLOAD_DOCS: DownloadDoc[] = [
  {
    name: 'Document unique de demande de crédit',
    description: 'Formulaire à remplir pour toute demande de financement.',
    size: '4,7 Ko',
    url: '/documents/formulaire-demande-credit.pdf',
    status: 'modele',
  },
  {
    name: 'Modèle de lettre de demande de crédit',
    description: 'Exemple de lettre à adresser à la Direction générale.',
    size: '2,9 Ko',
    url: '/documents/modele-lettre-demande-credit.pdf',
    status: 'modele',
  },
  {
    name: "Document unique d’ouverture de compte mutualiste",
    description: "Formulaire d’identité et de situation à remplir pour ouvrir un compte.",
    size: '4,5 Ko',
    url: '/documents/formulaire-ouverture-compte.pdf',
    status: 'modele',
  },
  {
    name: 'Page vierge pour lettre de demande de crédit',
    description: 'Papier à en-tête vierge pour rédiger votre lettre.',
    size: '26,2 Ko',
    url: '/documents/lettre-demande-credit.pdf',
    status: 'origine',
  },
];

const PIECES_PARTICULIER = [
  "Formulaire d’adhésion dûment rempli",
  'CNI originale et photocopie (valide), ou passeport',
  'Justificatif de domicile de moins de 3 mois : facture CIE ou SODECI, contrat de bail ou quittance',
  "2 photos d’identité récentes (fond blanc)",
  "Preuve d’activité : RCCM, attestation de déclaration, ou 3 derniers reçus de vente",
  'Plan de localisation (schéma ou Google Maps)',
];

const PIECES_ENTREPRISE = [
  'Copie du RCCM',
  "Déclaration Fiscale d’Existence (DFE)",
  "Pièce d’identité des signataires",
  'Facture CIE ou SODECI, ou contrat de bail',
  'Plan de localisation',
];

const PIECES_CREDIT = [
  'Formulaire de demande (document unique)',
  'Lettre de demande de prêt signée',
  'État financier de la dernière année',
  'Relevés bancaires sur 12 mois',
];

const PIECES_SPECIFIQUES = [
  'Bon de commande ferme ou contrat',
  'Photocopie de la facture réceptionnée',
  "Bon de livraison ou attestation d’effectivité",
];

const DetailList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="divide-y divide-line border-y border-line">
    {items.map((item) => (
      <li key={item} className="py-3 text-sm leading-relaxed text-body">
        {item}
      </li>
    ))}
  </ul>
);

export const Downloads: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GuideTab>('ouverture');

  return (
    <div>
      <PageHeader
        title="Préparez votre dossier"
        subtitle="Téléchargez les documents à remplir et consultez la liste des pièces à fournir pour ouvrir un compte ou demander un crédit."
      />

      <section aria-labelledby="documents-titre" className="bg-white py-16 lg:py-20">
        <Container>
          <h2
            id="documents-titre"
            className="mb-8 font-display text-4xl leading-[1.1] text-brand-dark md:text-5xl"
          >
            Documents à télécharger
          </h2>

          <div role="note" className="mb-10 rounded-md border border-line bg-surface p-5 sm:p-6">
            <h3 className="mb-2 font-semibold text-ink">
              Modèles de travail — validation MCF-PME requise
            </h3>
            <p className="text-sm leading-relaxed text-body">
              Trois des quatre documents ci-dessous ont été établis à partir du guide de
              constitution du dossier. Ce ne sont pas des formulaires institutionnels approuvés :
              ils doivent être validés par la MCF-PME. Avant de les remplir, demandez à l’agence la
              version en vigueur.
            </p>
          </div>

          <ul className="divide-y divide-line border-y border-line">
            {DOWNLOAD_DOCS.map((doc) => (
              <li
                key={doc.url}
                className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
              >
                <div className="min-w-0">
                  <h3 className="font-display text-2xl leading-snug text-ink">{doc.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">{doc.description}</p>
                  <p
                    className={`mt-2 text-sm font-semibold ${
                      doc.status === 'modele' ? 'text-accent-hover' : 'text-brand-dark'
                    }`}
                  >
                    {doc.status === 'modele'
                      ? 'Modèle de travail — validation MCF-PME requise'
                      : "Document repris du site d’origine"}
                  </p>
                </div>
                <a
                  href={doc.url}
                  download
                  className="mcf-target inline-flex shrink-0 items-center justify-center rounded border border-brand px-5 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand hover:text-white"
                >
                  Télécharger
                  <span className="sr-only">&nbsp;{doc.name}</span>
                  <span className="ml-1.5 font-normal tabular-nums" aria-hidden="true">
                    (PDF, {doc.size})
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        aria-labelledby="guide-titre"
        className="border-y border-line bg-surface py-16 lg:py-24"
      >
        <Container>
          <h2
            id="guide-titre"
            className="mb-8 font-display text-4xl leading-[1.1] text-brand-dark md:text-5xl"
          >
            Guide de constitution du dossier
          </h2>

          <Tabs
            idPrefix={ID_PREFIX}
            label="Type de dossier"
            tabs={GUIDE_TABS}
            active={activeTab}
            onChange={setActiveTab}
            panelClassName="pt-10"
            renderPanel={(tab) => (
              <>
            {tab === 'ouverture' ? (
              <div className="space-y-8">
                <article className="mcf-card p-6 sm:p-8">
                  <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3 className="font-display text-3xl leading-snug text-ink">
                        Particuliers, artisans et auto-entrepreneurs
                      </h3>
                      <p className="mt-1 text-sm text-body">
                        Personnes physiques exerçant une activité licite.
                      </p>
                    </div>
                    <p className="shrink-0 text-sm text-body">
                      Dépôt initial
                      <span className="block font-display text-3xl leading-none text-ink tabular-nums">
                        {formatCFA(25000)}
                      </span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-12">
                    <div>
                      <h4 className="mb-3 text-sm font-semibold text-ink">Pièces à fournir</h4>
                      <DetailList items={PIECES_PARTICULIER} />
                    </div>
                    <div>
                      <h4 className="mb-3 text-sm font-semibold text-ink">
                        Fonctionnement du compte
                      </h4>
                      <dl className="divide-y divide-line border-y border-line text-sm">
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-body">Solde minimum</dt>
                          <dd className="font-semibold text-ink tabular-nums">{formatCFA(5000)}</dd>
                        </div>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-body">Frais de tenue de compte</dt>
                          <dd className="text-right font-semibold text-ink tabular-nums">
                            {formatCFA(1500)} par mois
                          </dd>
                        </div>
                      </dl>
                      <p className="mt-4 text-sm leading-relaxed text-body">
                        Le guide mentionne des frais de tenue offerts la première année pour les
                        nouveaux adhérents : condition à confirmer avec l’agence, non garantie par ce
                        site.
                      </p>
                    </div>
                  </div>
                </article>

                <article className="mcf-card p-6 sm:p-8">
                  <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3 className="font-display text-3xl leading-snug text-ink">
                        PME et entreprises (SARL, SA, SARLU)
                      </h3>
                      <p className="mt-1 text-sm text-body">
                        Entités mutualistes légalement constituées.
                      </p>
                    </div>
                    <p className="shrink-0 text-sm text-body">
                      Frais d’ouverture indiqués
                      <span className="block font-display text-3xl leading-none text-ink tabular-nums">
                        {formatCFA(800000)}
                      </span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-12">
                    <div>
                      <h4 className="mb-3 text-sm font-semibold text-ink">
                        Documents communs requis
                      </h4>
                      <DetailList items={PIECES_ENTREPRISE} />
                      <p className="mt-4 text-sm leading-relaxed text-body">
                        Pour les SARL et SA : ajouter les statuts et le journal d’annonces légales
                        (facultatif).
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-3 text-sm font-semibold text-ink">Composantes indiquées</h4>
                      <dl className="divide-y divide-line border-y border-line text-sm">
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-body">Capital social</dt>
                          <dd className="font-semibold text-ink tabular-nums">{formatCFA(300000)}</dd>
                        </div>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-body">Dépôt d’adhésion</dt>
                          <dd className="font-semibold text-ink tabular-nums">{formatCFA(200000)}</dd>
                        </div>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-body">Dépôt initial</dt>
                          <dd className="font-semibold text-ink tabular-nums">{formatCFA(100000)}</dd>
                        </div>
                      </dl>
                      <p className="mt-4 text-sm leading-relaxed text-body">
                        À confirmer avec l’agence : ces trois composantes totalisent{' '}
                        <span className="tabular-nums">{formatCFA(600000)}</span>, alors que le
                        guide indique <span className="tabular-nums">{formatCFA(800000)}</span>.
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <article className="mcf-card p-6 sm:p-8">
                  <h3 className="mb-5 font-display text-3xl leading-snug text-ink">
                    Pièces de la demande
                  </h3>
                  <DetailList items={PIECES_CREDIT} />
                </article>
                <article className="mcf-card p-6 sm:p-8">
                  <h3 className="mb-5 font-display text-3xl leading-snug text-ink">
                    Avance sur facture et bon de commande
                  </h3>
                  <DetailList items={PIECES_SPECIFIQUES} />
                </article>
              </div>
            )}

            <div className="mcf-dark-surface mt-10 flex flex-col gap-6 rounded-md bg-brand p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between md:gap-10">
              <div>
                <h3 className="mb-2 font-display text-3xl leading-snug">Dépôt du dossier</h3>
                <p className="max-w-2xl leading-relaxed">
                  Les pièces sont déposées en format physique au siège, après pré-étude de votre
                  dossier. La MCF-PME peut demander des pièces complémentaires selon la nature de
                  votre activité.
                </p>
              </div>
              <ButtonLink to="/contact" variant="light" className="shrink-0">
                Prendre rendez-vous
              </ButtonLink>
            </div>
              </>
            )}
          />
        </Container>
      </section>
    </div>
  );
};
