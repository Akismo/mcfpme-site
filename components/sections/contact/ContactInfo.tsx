import React from 'react';
import { Container } from '../../layout/Container.tsx';
import { SITE_CONFIG } from '../../../constants/site.ts';

export const ContactInfo: React.FC = () => {
  const contactActions = [
    {
      title: 'Appel Direct',
      value: SITE_CONFIG.phoneDisplay,
      desc: 'Disponible Lun-Ven, 08h - 17h',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      link: `tel:${SITE_CONFIG.phone}`,
      color: 'bg-[#267C3C]',
      hover: 'hover:shadow-green-900/20'
    },
    {
      title: 'Horaires dâ€™ouverture',
      value: 'Lun â€“ Ven : 8h â€“ 17h',
      desc: 'Samedi : 9h â€“ 13h',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      link: '/#/contact',
      color: 'bg-[#267C3C]',
      hover: 'hover:shadow-green-900/20'
    },
    {
      title: 'Email Professionnel',
      value: SITE_CONFIG.email,
      desc: 'Pour vos demandes officielles',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      link: `mailto:${SITE_CONFIG.email}`,
      color: 'bg-[#B45309]',
      hover: 'hover:shadow-orange-900/20'
    },
    {
      title: 'Notre SiÃ¨ge Social',
      value: 'Cocody II Plateaux',
      desc: 'Abidjan, CÃ´te d\'Ivoire',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      link: 'https://maps.app.goo.gl/vBrrmJFTes2U3QGV6',
      color: 'bg-gray-900',
      hover: 'hover:shadow-gray-900/20'
    }
  ];

  return (
    <section className="pt-14 pb-14 bg-white">
      <Container>
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#267C3C] mb-5 leading-tight">
            Nous contacter
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Choisissez le canal qui vous convient pour joindre nos Ã©quipes.
          </p>
        </div>

        <div className="divide-y divide-gray-200 border-t border-gray-200">
          {contactActions.map((action) => (
            <a
              key={action.title}
              href={action.link}
              target={action.link.startsWith('http') ? '_blank' : undefined}
              rel={action.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-5 hover:bg-gray-50"
            >
              <span className="font-bold text-gray-900 sm:w-56">{action.title}</span>
              <span className="text-[#267C3C] font-semibold sm:w-64">{action.value}</span>
              <span className="text-gray-600 text-sm">{action.desc}</span>
            </a>
          ))}
        </div>

        <div className="mt-12 border border-gray-200 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-bold text-[#267C3C] mb-2">MCF-PME â€” SiÃ¨ge</h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              9262+WR3, Cocody II Plateaux, Abidjan
            </p>
            <p className="text-gray-600 text-sm mt-1">Ouvert du lundi au samedi midi</p>
          </div>
          <a
            href="https://maps.app.goo.gl/vBrrmJFTes2U3QGV6"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-[#267C3C] text-white font-bold text-sm hover:bg-[#1a5629] transition-colors"
          >
            ItinÃ©raire
          </a>
        </div>
      </Container>
    </section>
  );
};
