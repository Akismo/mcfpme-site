import React from 'react';
import { Container } from '../../layout/Container.tsx';

export const Mission: React.FC = () => {
  return (
    <section className="pt-20 pb-20 bg-gradient-to-b from-[#D8E9DF]/25 to-white relative overflow-hidden">
      <Container>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block px-5 py-2 bg-[#267C3C]/10 text-[#267C3C] rounded-2xl text-xs font-black uppercase tracking-widest mb-10 border border-[#267C3C]/10">
            Identité Institutionnelle
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-[#267C3C] mb-12 leading-none tracking-tighter">
            Construire le futur des <br/>
            <span className="text-[#B45309] inline-block mt-4">PME Ivoiriennes</span>
          </h1>
          <div className="w-32 h-2.5 bg-[#B45309] mx-auto mb-16 rounded-full shadow-xl shadow-orange-900/10"></div>
          
          <div className="bg-white p-12 md:p-20 rounded-3xl shadow-2xl border border-gray-100 relative group transition-all duration-700 hover:shadow-green-900/5">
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