import React from 'react';
import { Container } from '../../layout/Container.tsx';

export const About: React.FC = () => {
  return (
    <section className="py-32 bg-transparent relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#D8E9DF]/10 -skew-x-12 transform translate-x-1/4 z-0"></div>
      <Container className="relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-20">
          <div className="md:w-1/2">
            <span className="text-[#B45309] font-black text-sm tracking-widest uppercase mb-6 block border-l-4 border-[#B45309] pl-4">L'Agence MCF-PME</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#267C3C] mb-8 leading-tight">Un partenaire engagé <br/>dans la réussite locale</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">Plus qu'une banque, nous sommes une institution mutualiste de proximité. Notre force réside dans notre maîtrise profonde du tissu économique ivoirien.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="p-8 bg-white/40 backdrop-blur-sm rounded-3xl group transition-all duration-300 hover:-translate-y-2 border border-white/20">
                <div className="w-14 h-14 bg-[#267C3C]/10 text-[#267C3C] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#267C3C] group-hover:text-white transition-all">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <h4 className="font-black text-gray-900 mb-2">Proximité</h4>
                <p className="text-sm text-gray-500">Présents sur le terrain pour comprendre vos défis quotidiens.</p>
              </div>
              <div className="p-8 bg-white/40 backdrop-blur-sm rounded-3xl group transition-all duration-300 hover:-translate-y-2 border border-white/20">
                <div className="w-14 h-14 bg-[#B45309]/10 text-[#B45309] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#B45309] group-hover:text-white transition-all">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                </div>
                <h4 className="font-black text-gray-900 mb-2">Accompagnement</h4>
                <p className="text-sm text-gray-500">Un expert dédié pour structurer vos demandes de financement.</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 relative">
            <div className="absolute -inset-6 bg-[#B45309]/5 rounded-[40px] -rotate-3"></div>
            <img src="/assets/media/about-equipe.jpg" width={1200} height={800} loading="lazy" className="rounded-[40px] shadow-2xl relative z-10 border-8 border-[#ECE7DF] w-full h-auto object-cover" alt="Illustration : accompagnement d'entreprises" />
          </div>
        </div>
      </Container>
    </section>
  );
};