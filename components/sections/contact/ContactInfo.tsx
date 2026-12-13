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
      title: 'Horaires d’ouverture',
      value: 'Lun – Ven : 8h – 17h',
      desc: 'Samedi : 9h – 13h',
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
      title: 'Notre Siège Social',
      value: 'Cocody II Plateaux',
      desc: 'Abidjan, Côte d\'Ivoire',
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
    <section className="pt-16 pb-16 bg-transparent relative overflow-hidden">
      <Container>
        <div className="text-center mb-24">
          <span className="inline-block px-5 py-2 bg-[#B45309]/10 text-[#B45309] rounded-2xl text-xs font-black uppercase tracking-widest mb-8 border border-[#B45309]/20">
            Contactez-nous
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#267C3C] mb-8 leading-tight tracking-tighter">
            À votre écoute pour <br/>
            <span className="text-[#B45309]">propulser vos projets.</span>
          </h1>
          <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto">
            Choisissez le canal qui vous convient le mieux pour entrer en contact direct avec nos experts mutualistes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactActions.map((action, idx) => (
            <a 
              key={idx}
              href={action.link}
              target={action.link.startsWith('http') ? '_blank' : undefined}
              rel={action.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={`group relative bg-white p-10 rounded-3xl border border-gray-100 shadow-sm transition-all duration-500 hover:-translate-y-4 hover:border-transparent hover:shadow-2xl ${action.hover}`}
            >
              <div className={`w-16 h-16 ${action.color} text-white rounded-2xl flex items-center justify-center mb-8 shadow-xl transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                {action.icon}
              </div>
              
              <h3 className="text-xl font-black text-gray-900 mb-2">{action.title}</h3>
              <p className="text-[#B45309] font-black text-xs uppercase tracking-widest mb-4">{action.value}</p>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">{action.desc}</p>
              
              <div className="mt-10 flex items-center text-[#267C3C] font-black text-xs uppercase tracking-[0.2em] group-hover:text-[#B45309] transition-colors">
                En savoir plus
                <svg className="w-4 h-4 ml-2 transform transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Informations Complètes */}
        <div className="mt-24 bg-white/40 backdrop-blur-xl p-12 md:p-16 rounded-3xl border border-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-grow">
            <h2 className="text-2xl font-black text-[#267C3C] mb-6 uppercase tracking-tighter">MCF-PME</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-[#B45309]/10 flex items-center justify-center text-[#B45309] flex-shrink-0 mt-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                </div>
                <div>
                  <p className="font-black text-gray-900 text-sm">LA MUTUELLE DE CREDIT ET DE FINANCEMENT DES PETITES ET MOYENNES ENTREPRISES</p>
                  <p className="text-gray-500 font-medium text-sm">9262+WR3, Cocody II Plateaux, Abidjan</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 rounded-full bg-[#267C3C]/10 flex items-center justify-center text-[#267C3C] flex-shrink-0">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <p className="text-gray-600 font-bold text-sm">Ouvert du Lundi au Samedi midi</p>
              </div>
            </div>
          </div>
          <a 
            href="https://maps.app.goo.gl/vBrrmJFTes2U3QGV6" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-10 py-6 bg-[#267C3C] text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-2xl shadow-green-900/40 hover:bg-[#B45309] transition-all transform hover:scale-105"
          >
            Itinéraire Google Maps
          </a>
        </div>
      </Container>
    </section>
  );
};