import React from 'react';
import { cn } from '../../utils/cn.ts';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'primary', 
  className 
}) => {
  const variants = {
    primary: "bg-[#EC7E2F]/10 text-[#EC7E2F]",
    secondary: "bg-[#267C3C]/10 text-[#267C3C]",
    outline: "border border-gray-200 text-gray-500",
    ghost: "bg-gray-100 text-gray-500"
  };

  return (
    <span className={cn(
      "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};