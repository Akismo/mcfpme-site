import React from 'react';
import { ContactInfo } from '../sections/contact/ContactInfo.tsx';
import { Map } from '../sections/contact/Map.tsx';

export const Contact: React.FC = () => {
  return (
    <div className="bg-gray-50">
      <ContactInfo />
      <Map />
    </div>
  );
};