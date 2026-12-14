import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';
import { PLAN_STRATEGIQUE } from '../../../constants/content.ts';

/**
 * Cadre de l’élaboration du plan stratégique.
 * Contenu géré dans /admin ; aucune orientation ni chiffre n’est ajouté.
 */
export const PlanStrategique: React.FC = () => {
  if (!PLAN_STRATEGIQUE) return null;

  return (
    <section
      aria-labelledby="plan-strategique-titre"
      className="border-y border-line bg-surface py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading id="plan-strategique-titre" title={PLAN_STRATEGIQUE.titre}>
              <p>{PLAN_STRATEGIQUE.chapeau}</p>
            </SectionHeading>

            {PLAN_STRATEGIQUE.axes && PLAN_STRATEGIQUE.axes.length > 0 && (
              <dl className="mt-8 space-y-5">
                {PLAN_STRATEGIQUE.axes.map((axe) => (
                  <div key={axe.titre}>
                    <dt className="font-semibold text-ink">{axe.titre}</dt>
                    <dd className="mt-1 text-base leading-relaxed text-body">{axe.texte}</dd>
                  </div>
                ))}
              </dl>
            )}

            {PLAN_STRATEGIQUE.periode && (
              <p className="mt-8 text-sm font-semibold text-brand-dark">
                Période couverte : {PLAN_STRATEGIQUE.periode}
              </p>
            )}
          </div>

          {PLAN_STRATEGIQUE.image && (
            <figure>
              <img
                src={PLAN_STRATEGIQUE.image}
                alt={PLAN_STRATEGIQUE.legendeImage || 'Atelier de réflexion de la MCF-PME'}
                width={720}
                height={540}
                loading="lazy"
                className="aspect-[4/3] w-full rounded border border-line object-cover"
              />
            </figure>
          )}
        </div>
      </Container>
    </section>
  );
};
