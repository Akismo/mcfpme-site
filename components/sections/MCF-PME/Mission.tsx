import React from 'react';
import { Container } from '../../layout/Container.tsx';

export const Mission: React.FC = () => {
  const logoPath = "https://i.postimg.cc/50p0vyW7/logo-MCF-PME.png";

  return (
    <section className="pt-48 pb-28 bg-gradient-to-b from-[#BEDBC8]/25 to-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[50rem] h-[50rem] opacity-[0.04] -mr-48 -mt-48 pointer-events-none">
        <img src={logoPath} alt="" className="w-full h-full object-contain" />
      </div>
      
      <Container>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block px-5 py-2 bg-[#267C3C]/10 text-[#267C3C] rounded-2xl text-[11px] font-black uppercase tracking-widest mb-10 border border-[#267C3C]/10">
            Identité Institutionnelle
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-[#267C3C] mb-12 leading-none tracking-tighter">
            Construire le futur des <br/>
            <span className="text-[#EC7E2F] inline-block mt-4">PME Ivoiriennes</span>
          </h1>
          <div className="w-32 h-2.5 bg-[#EC7E2F] mx-auto mb-16 rounded-full shadow-xl shadow-orange-900/10"></div>
          
          <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-gray-100 relative group transition-all duration-700 hover:shadow-green-900/5">
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#267C3C] text-white px-10 py-4 rounded-[2rem] font-black text-base uppercase tracking-tight shadow-xl">
              Notre Mission
            </div>
            <p className="text-3xl md:text-4xl font-medium text-gray-700 leading-tight italic">
              « Accompagner durablement les PME ivoiriennes grâce à des solutions financières accessibles, responsables et adaptées. »
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};