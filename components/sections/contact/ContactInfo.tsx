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
      title: 'WhatsApp Business',
      value: 'Conseiller en ligne',
      desc: 'Réponse rapide & Envoi de documents',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
      link: `https://wa.me/${SITE_CONFIG.whatsapp.replace('+', '')}`,
      color: 'bg-[#25D366]',
      hover: 'hover:shadow-green-500/20'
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
      color: 'bg-[#EC7E2F]',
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
    <section className="pt-48 pb-24 bg-transparent relative overflow-hidden">
      <Container>
        <div className="text-center mb-24">
          <span className="inline-block px-5 py-2 bg-[#EC7E2F]/10 text-[#EC7E2F] rounded-2xl text-[11px] font-black uppercase tracking-widest mb-8 border border-[#EC7E2F]/20">
            Contactez-nous
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#267C3C] mb-8 leading-tight tracking-tighter">
            À votre écoute pour <br/>
            <span className="text-[#EC7E2F]">propulser vos projets.</span>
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
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm transition-all duration-500 hover:-translate-y-4 hover:border-transparent hover:shadow-2xl ${action.hover}`}
            >
              <div className={`w-16 h-16 ${action.color} text-white rounded-2xl flex items-center justify-center mb-8 shadow-xl transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                {action.icon}
              </div>
              
              <h3 className="text-xl font-black text-gray-900 mb-2">{action.title}</h3>
              <p className="text-[#EC7E2F] font-black text-xs uppercase tracking-widest mb-4">{action.value}</p>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">{action.desc}</p>
              
              <div className="mt-10 flex items-center text-[#267C3C] font-black text-[10px] uppercase tracking-[0.2em] group-hover:text-[#EC7E2F] transition-colors">
                Redirection immédiate
                <svg className="w-4 h-4 ml-2 transform transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Informations Complètes */}
        <div className="mt-24 bg-white/40 backdrop-blur-xl p-12 md:p-16 rounded-[4rem] border border-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-grow">
            <h2 className="text-2xl font-black text-[#267C3C] mb-6 uppercase tracking-tighter">MCF-PME</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-[#EC7E2F]/10 flex items-center justify-center text-[#EC7E2F] flex-shrink-0 mt-1">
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
            className="px-10 py-6 bg-[#267C3C] text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-2xl shadow-green-900/40 hover:bg-[#EC7E2F] transition-all transform hover:scale-105"
          >
            Itinéraire Google Maps
          </a>
        </div>
      </Container>
    </section>
  );
};