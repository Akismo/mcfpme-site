import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { ButtonLink } from '../../ui/ButtonLink.tsx';
import { SITE_CONFIG } from '../../../constants/site.ts';

interface Canal {
  titre: string;
  valeur: string;
  detail: string;
  href: string;
  action: string;
  externe?: boolean;
}

const CANAUX: Canal[] = [
  {
    titre: 'Téléphone',
    valeur: SITE_CONFIG.phoneDisplay,
    detail: `${SITE_CONFIG.hours.week}. ${SITE_CONFIG.hours.sat}.`,
    href: `tel:${SITE_CONFIG.phone}`,
    action: 'Appeler',
  },
  {
    titre: 'E-mail',
    valeur: SITE_CONFIG.email,
    detail: 'Pour vos demandes d’information et vos questions sur un dossier.',
    href: `mailto:${SITE_CONFIG.email}`,
    action: 'Écrire un e-mail',
  },
  {
    titre: 'Siège',
    valeur: 'Cocody, II Plateaux, Abidjan',
    detail: `${SITE_CONFIG.address}. Repère : ${SITE_CONFIG.plusCode}.`,
    href: SITE_CONFIG.mapUrl,
    action: 'Ouvrir l’itinéraire',
    externe: true,
  },
];

export const ContactInfo: React.FC = () => {
  return (
    <section aria-labelledby="canaux-titre" className="bg-white py-16 lg:py-20">
      <Container>
        <h2
          id="canaux-titre"
          className="mb-10 font-display text-4xl leading-[1.1] text-brand-dark md:text-5xl"
        >
          Choisissez votre canal
        </h2>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CANAUX.map((canal) => (
            <li key={canal.titre}>
              <article className="mcf-card flex h-full flex-col p-7 sm:p-8">
                <h3 className="mb-4 text-sm font-semibold text-accent-hover">{canal.titre}</h3>
                <p className="break-words text-xl font-semibold leading-snug text-ink tabular-nums">
                  {canal.valeur}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-body">{canal.detail}</p>
                <a
                  href={canal.href}
                  target={canal.externe ? '_blank' : undefined}
                  rel={canal.externe ? 'noopener noreferrer' : undefined}
                  className="mcf-target mt-auto inline-flex items-center pt-6 text-sm font-semibold text-brand-dark underline underline-offset-4 hover:text-brand"
                >
                  {canal.action}
                  {canal.externe && <span className="sr-only"> (s’ouvre dans un nouvel onglet)</span>}
                </a>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export const ContactPrepare: React.FC = () => {
  return (
    <section
      aria-labelledby="preparer-titre"
      className="bg-white py-16 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-14">
          <div>
            <h2
              id="preparer-titre"
              className="font-display text-4xl leading-[1.1] text-brand-dark md:text-5xl"
            >
              Avant votre visite
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
              Consultez la liste des pièces à fournir et téléchargez les documents à remplir. Votre
              rendez-vous sera plus rapide.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row md:flex-col">
            <ButtonLink to="/telechargements" variant="secondary">
              Préparer mon dossier
            </ButtonLink>
            <ButtonLink to="/produits" variant="outline">
              Voir nos solutions
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
};
