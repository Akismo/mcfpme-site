import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { Reveal } from '../../ui/Reveal.tsx';

export const About: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <div>
              <h2 className="font-display text-4xl md:text-5xl text-brand leading-[1.1] mb-6">
                Un partenaire engagé dans la réussite locale
              </h2>
              <p className="text-[#4B5563] text-lg leading-relaxed mb-4">
                Plus qu'une banque, nous sommes une institution mutualiste de proximité. Notre force
                réside dans notre maîtrise profonde du tissu économique ivoirien.
              </p>
              <p className="text-[#4B5563] leading-relaxed mb-10">
                Nous travaillons avec les PME, les coopératives et les travailleurs indépendants :
                nous connaissons leurs contraintes de trésorerie, leurs cycles de production et
                leurs besoins de garanties.
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-line pt-8">
                <div>
                  <dt className="font-semibold text-ink mb-1">Proximité</dt>
                  <dd className="text-[#4B5563] text-sm leading-relaxed">
                    Présence sur le terrain pour comprendre vos défis quotidiens.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink mb-1">Accompagnement</dt>
                  <dd className="text-[#4B5563] text-sm leading-relaxed">
                    Un expert dédié pour structurer vos demandes de financement.
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <img
              src="/assets/media/about-equipe.jpg"
              width={1200}
              height={800}
              loading="lazy"
              className="w-full h-auto object-cover rounded-md border border-line"
              alt=""
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
