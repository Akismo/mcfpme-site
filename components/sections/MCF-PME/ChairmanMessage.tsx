import React from 'react';
import { Container } from '../../layout/Container.tsx';

/**
 * Message de la présidence. Le texte, le nom et le portrait proviennent de la
 * version précédente du site ; ils restent à confirmer par l’institution.
 */
export const ChairmanMessage: React.FC = () => {
  return (
    <section aria-labelledby="president-titre" className="bg-white py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <img
            src="/assets/media/president.jpg"
            alt="Portrait du président du Conseil d’administration"
            width={640}
            height={800}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-md border border-line object-cover"
          />

          <div>
            <h2
              id="president-titre"
              className="font-display text-4xl leading-[1.1] text-brand-dark md:text-5xl"
            >
              Bâtir un écosystème financier résilient pour nos entrepreneurs.
            </h2>

            <blockquote className="mt-8">
              <p className="font-display text-2xl leading-relaxed text-ink md:text-3xl">
                « Notre engagement envers les PME ivoiriennes ne se limite pas au simple
                financement. Nous construisons une relation de confiance mutuelle pour transformer
                chaque défi en une opportunité de croissance durable. »
              </p>
            </blockquote>

            <div className="mt-8 space-y-5 text-lg leading-relaxed text-body">
              <p>
                Depuis notre création, la <strong className="text-ink">MCF-PME</strong> s’est donnée
                pour mission d’être le catalyseur de la réussite économique locale. En tant que
                président, je veille à ce que nos valeurs de mutualisme et de proximité restent au
                cœur de chaque décision.
              </p>
              <p>
                Nous croyons fermement que la vitalité de la Côte d’Ivoire repose sur la force de ses
                entrepreneurs. C’est pourquoi nous innovons sans cesse pour vous offrir des solutions
                agiles, transparentes et adaptées aux réalités de notre marché.
              </p>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <p className="font-semibold text-ink">M. Jean-Paul KOFFI</p>
              <p className="mt-1 text-sm text-body">Président du Conseil d’administration</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
