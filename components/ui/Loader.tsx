import React from 'react';
import { cn } from '../../utils/cn.ts';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Loader: React.FC<LoaderProps> = ({ size = 'md', className }) => {
  const sizes = {
    sm: 'w-6 h-6 border-2',
    md: 'w-12 h-12 border-4',
    lg: 'w-20 h-20 border-[6px]'
  };

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <div className={cn(
        "rounded-full border-[#F4F4F4] border-t-[#EC7E2F] border-r-[#267C3C] animate-spin",
        sizes[size]
      )} />
    </div>
  );
};