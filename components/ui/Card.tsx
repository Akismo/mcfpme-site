import React from 'react';
import { cn } from '../../utils/cn.ts';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className, 
  hoverEffect = false,
  padding = 'md' 
}) => {
  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-8',
    lg: 'p-12'
  };

  return (
    <div className={cn(
      "bg-white rounded-[2.5rem] border border-gray-100 shadow-sm transition-all duration-300",
      hoverEffect && "hover:shadow-xl hover:border-[#267C3C]/20 hover:-translate-y-1",
      paddings[padding],
      className
    )}>
      {children}
    </div>
  );
};