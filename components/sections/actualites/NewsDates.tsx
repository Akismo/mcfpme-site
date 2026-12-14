import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';
import { ACTUALITES } from '../../../constants/content.ts';

const formaterDate = (iso: string) => {
  const [annee, mois, jour] = iso.split('-').map(Number);
  if (!annee || !mois || !jour) return { jour: '', mois: iso };
  const date = new Date(Date.UTC(annee, mois - 1, jour));
  const libelle = new Intl.DateTimeFormat('fr-FR', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(date)
    .replace('.', '');
  return { jour: String(jour).padStart(2, '0'), mois: libelle };
};

/** Actualités et grandes dates, alimentées par le CMS (/admin). */
export const NewsDates: React.FC = () => {
  if (ACTUALITES.length === 0) return null;

  return (
    <section aria-labelledby="actualites-titre" className="bg-white py-20 lg:py-24">
      <Container>
        <SectionHeading id="actualites-titre" title="Récentes activités">
          <p>Les rencontres et étapes qui rythment la vie de la mutuelle.</p>
        </SectionHeading>

        <ul className="mt-12 divide-y divide-line border-t border-line">
          {ACTUALITES.map((actualite) => {
            const date = formaterDate(actualite.date);
            return (
              <li key={actualite.titre} className="py-8">
                <article className="grid grid-cols-1 gap-4 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-8">
                  <p>
                    <span className="block font-display text-4xl leading-none text-brand-dark tabular-nums">
                      {date.jour}
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-body">{date.mois}</span>
                  </p>

                  <div>
                    <h3 className="font-display text-2xl leading-snug text-ink md:text-3xl">
                      {actualite.titre}
                    </h3>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-body">
                      {actualite.resume}
                    </p>
                    {actualite.image && (
                      <img
                        src={actualite.image}
                        alt=""
                        width={800}
                        height={450}
                        loading="lazy"
                        className="mt-5 aspect-[16/9] w-full max-w-xl rounded border border-line object-cover"
                      />
                    )}
                    {actualite.lien && (
                      <a
                        href={actualite.lien}
                        className="mcf-target mt-4 inline-flex text-sm font-semibold text-brand-dark underline underline-offset-4 hover:text-brand"
                      >
                        En savoir plus
                      </a>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
};
