import React from 'react';
import { PageHeader } from '../layout/PageHeader.tsx';
import { Mission } from '../sections/MCF-PME/Mission.tsx';
import { Values } from '../sections/MCF-PME/Values.tsx';
import { ChairmanMessage } from '../sections/MCF-PME/ChairmanMessage.tsx';
import { Team } from '../sections/MCF-PME/Team.tsx';
import { Governance } from '../sections/MCF-PME/Governance.tsx';
import { Visit } from '../sections/MCF-PME/Visit.tsx';
import { SITE_CONFIG } from '../../constants/site.ts';

export const MCFPME: React.FC = () => {
  return (
    <div>
      <PageHeader
        title="Notre institution"
        subtitle={`La ${SITE_CONFIG.fullName} est une ${SITE_CONFIG.institutionType.toLowerCase()} basée à Abidjan. Elle finance et accompagne les PME.`}
      />
      <Mission />
      <Values />
      <ChairmanMessage />
      <Team />
      <Governance />
      <Visit />
    </div>
  );
};
