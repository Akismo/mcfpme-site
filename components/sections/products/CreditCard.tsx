import React from 'react';
import { Link } from 'react-router-dom';

interface CreditCardProps {
  title: string;
  desc: string;
  tag: string;
  image?: string;
}

export const CreditCard: React.FC<CreditCardProps> = ({ title, desc, tag, image }) => {
  return (
    <div className="flex flex-col border-t border-gray-200 pt-6">
      {image && (
        <img
          src={image}
          alt=""
          width={640}
          height={360}
          loading="lazy"
          className="w-full h-40 object-cover mb-5"
        />
      )}

      <p className="text-xs font-bold text-[#B45309] mb-2">{tag}</p>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-grow">{desc}</p>

      <Link to="/contact" className="text-sm font-bold text-[#267C3C] hover:underline">
        Demander ce crédit
      </Link>
    </div>
  );
};
