import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';
import { VIDEOS } from '../../../constants/content.ts';

/**
 * Vidéos institutionnelles, alimentées par le CMS (/admin).
 * Une vignette locale remplace l’iframe : aucune requête vers YouTube avant
 * le clic, et le lecteur ne s’affiche pas vide au chargement.
 */
export const Videos: React.FC = () => {
  if (VIDEOS.length === 0) return null;

  return (
    <section
      aria-labelledby="videos-titre"
      className="border-y border-line bg-surface py-20 lg:py-24"
    >
      <Container>
        <SectionHeading id="videos-titre" title="Actualités et grandes dates">
          <p>Les temps forts de la MCF-PME en vidéo.</p>
        </SectionHeading>

        <div className="mt-12 space-y-12">
          {VIDEOS.map((video) => {
            const lien = video.chaine || video.url;
            const libelle = video.chaine ? 'Voir notre chaîne' : 'Voir la vidéo sur YouTube';

            return (
              <article
                key={video.titre}
                className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center"
              >
                {video.poster ? (
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mcf-target group relative block aspect-video overflow-hidden rounded border border-line bg-ink"
                  >
                    <img
                      src={video.poster}
                      alt=""
                      width={640}
                      height={360}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95">
                        <svg
                          viewBox="0 0 24 24"
                          className="ml-1 h-7 w-7 fill-brand-dark"
                          aria-hidden="true"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </span>
                    <span className="sr-only">
                      Lire la vidéo : {video.titre} (s’ouvre dans un nouvel onglet)
                    </span>
                  </a>
                ) : null}

                <div>
                  <h3 className="font-display text-3xl leading-snug text-ink">{video.titre}</h3>
                  {video.description && (
                    <p className="mt-4 text-base leading-relaxed text-body">{video.description}</p>
                  )}
                  {lien && (
                    <a
                      href={lien}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mcf-target mt-6 inline-flex text-sm font-semibold text-brand-dark underline underline-offset-4 hover:text-brand"
                    >
                      {libelle}
                      <span className="sr-only"> (s’ouvre dans un nouvel onglet)</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
