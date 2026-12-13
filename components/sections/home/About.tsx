import React from 'react';
import { Container } from '../../layout/Container.tsx';

export const About: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#267C3C] mb-6 leading-tight">
              Un partenaire engagé dans la réussite locale
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              Plus qu'une banque, nous sommes une institution mutualiste de proximité. Notre force
              réside dans notre maîtrise profonde du tissu économique ivoirien.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Nous travaillons avec les PME, les coopératives et les travailleurs indépendants :
              nous connaissons leurs contraintes de trésorerie, leurs cycles de production et leurs
              besoins de garanties.
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <dt className="font-bold text-gray-900 mb-1">Proximité</dt>
                <dd className="text-gray-600 text-sm leading-relaxed">
                  Présence sur le terrain pour comprendre vos défis quotidiens.
                </dd>
              </div>
              <div>
                <dt className="font-bold text-gray-900 mb-1">Accompagnement</dt>
                <dd className="text-gray-600 text-sm leading-relaxed">
                  Un expert dédié pour structurer vos demandes de financement.
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <img
              src="/assets/media/about-equipe.jpg"
              width={1200}
              height={800}
              loading="lazy"
              className="w-full h-auto object-cover"
              alt=""
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
