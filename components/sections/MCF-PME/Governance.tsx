import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';

export const Governance: React.FC = () => {
  return (
    <section aria-labelledby="gouvernance-titre" className="bg-white py-20 lg:py-24">
      <Container>
        <div className="max-w-3xl">
          <SectionHeading id="gouvernance-titre" title="Gouvernance">
            <p>
              La présentation des instances de gouvernance de la MCF-PME sera publiée ici une
              fois confirmée par l’institution.
            </p>
          </SectionHeading>

          <div className="mt-8 rounded-md border border-line bg-surface p-6">
            <h3 className="mb-2 text-sm font-semibold text-ink">
              Informations en attente de validation
            </h3>
            <p className="text-sm leading-relaxed text-body">
              L’organisation et la composition des organes de gouvernance ne sont pas encore
              publiées. Elles seront précisées dès qu’elles auront été confirmées par l’institution.
              Pour toute question, rapprochez-vous de l’agence.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
