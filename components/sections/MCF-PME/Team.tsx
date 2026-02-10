import React from 'react';
import { Container } from '../../layout/Container.tsx';

export const Team: React.FC = () => {
  return (
    <section className="pb-32">
      <Container>
        <div className="bg-[#F4F4F4] rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden">
          <h3 className="text-3xl font-black text-gray-900 mb-12">L'Équipe Opérationnelle</h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-16">
            Portée par des experts passionnés du financement et de l'entrepreneuriat, notre équipe travaille quotidiennement pour transformer vos défis en opportunités de croissance.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {[1,2,3,4].map(i => (
               <div key={i} className="space-y-4">
                 <div className="w-32 h-32 bg-gray-200 rounded-3xl mx-auto overflow-hidden grayscale opacity-50">
                   <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Team Member" className="w-full h-full object-cover" />
                 </div>
                 <div className="w-16 h-1 bg-[#EC7E2F] mx-auto rounded-full"></div>
               </div>
             ))}
          </div>
          <div className="mt-16 italic text-gray-400 font-bold uppercase tracking-widest text-xs">
            🎯 Objectif : Rassurer • Institutionnaliser • Crédibiliser
          </div>
        </div>
      </Container>
    </section>
  );
};