import React from 'react';
import { ChairmanMessage } from '../sections/MCF-PME/ChairmanMessage.tsx';
import { Mission } from '../sections/MCF-PME/Mission.tsx';
import { Values } from '../sections/MCF-PME/Values.tsx';
import { Governance } from '../sections/MCF-PME/Governance.tsx';
import { Team } from '../sections/MCF-PME/Team.tsx';

export const MCFPME: React.FC = () => {
  return (
    <div className="bg-transparent">
      <ChairmanMessage />
      <Mission />
      <Values />
      <Governance />
      <Team />
    </div>
  );
};