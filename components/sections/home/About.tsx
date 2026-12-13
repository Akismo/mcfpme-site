import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { ButtonLink } from '../../ui/ButtonLink.tsx';
import { SITE_CONFIG } from '../../../constants/site.ts';

export const About: React.FC = () => {
  return (
    <section aria-labelledby="about-titre" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <h2
            id="about-titre"
            className="mb-6 font-display text-4xl leading-[1.1] text-brand-dark md:text-5xl"
          >
            Une mutuelle de crédit tournée vers les PME
          </h2>
          <p className="mb-4 text-lg leading-relaxed text-body">
            La MCF-PME, Mutuelle de Crédit et de Financement des PME, propose des crédits, des
            formules d’épargne et des comptes mutualistes aux entreprises, aux coopératives et aux
            travailleurs indépendants.
          </p>
          <p className="mb-8 leading-relaxed text-body">
            Chaque demande commence par une pré-étude du dossier. Les pièces à fournir sont
            détaillées dans le guide de constitution du dossier, avant tout dépôt au siège.
          </p>

          <dl className="mb-10 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-2 sm:gap-8">
            <div>
              <dt className="mb-1 font-semibold text-ink">Un siège à Abidjan</dt>
              <dd className="text-sm leading-relaxed text-body">
                Cocody, II Plateaux. {SITE_CONFIG.hours.week}.
              </dd>
            </div>
            <div>
              <dt className="mb-1 font-semibold text-ink">Un dossier préparé à l’avance</dt>
              <dd className="text-sm leading-relaxed text-body">
                Formulaires et pièces à fournir disponibles en téléchargement.
              </dd>
            </div>
          </dl>

          <ButtonLink to="/presentation" variant="outline">
            Découvrir l’institution
          </ButtonLink>

          <img
            src="/assets/media/about-equipe.jpg"
            width={1200}
            height={800}
            loading="lazy"
            className="aspect-[3/2] w-full rounded-md border border-line object-cover"
            alt=""
          />
        </div>
      </Container>
    </section>
  );
};
