import React from 'react';
import { PageHeader } from '../layout/PageHeader.tsx';
import { ContactInfo, ContactPrepare } from '../sections/contact/ContactInfo.tsx';
import { Map } from '../sections/contact/Map.tsx';

/**
 * Contact par téléphone, e-mail et visite au siège. Le formulaire
 * « Écrivez-nous » a été supprimé à la demande du propriétaire : ne pas le
 * réintroduire sans nouvelle décision.
 */
export const Contact: React.FC = () => {
  return (
    <div>
      <PageHeader
        title="Nous contacter"
        subtitle="Appelez, écrivez ou rendez-vous au siège de la MCF-PME, à Cocody, pour parler de votre projet."
      />
      <ContactInfo />
      <Map />
      <ContactPrepare />
    </div>
  );
};
