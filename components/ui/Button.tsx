import React from 'react';
import { cn } from '../../utils/cn.ts';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-black rounded-2xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg";
  
  const variants = {
    primary: "bg-[#EC7E2F] text-white hover:bg-[#d96a1b] shadow-orange-900/10",
    secondary: "bg-[#267C3C] text-white hover:bg-[#1a5629] shadow-green-900/10",
    outline: "border-2 border-[#267C3C] text-[#267C3C] hover:bg-[#267C3C] hover:text-white shadow-none",
    white: "bg-white text-[#267C3C] hover:bg-[#BEDBC8] border-b-4 border-gray-100"
  };

  const sizes = {
    sm: "px-6 py-2 text-sm",
    md: "px-10 py-4 text-base",
    lg: "px-14 py-6 text-xl"
  };

  return (
    <button 
      className={cn(baseStyles, variants[variant], sizes[size], className)} 
      {...props}
    >
      {children}
    </button>
  );
};