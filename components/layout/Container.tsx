import React from 'react';
import { cn } from '../../utils/cn.ts';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  isFluid?: boolean;
}

export const Container: React.FC<ContainerProps> = ({ children, className, isFluid = false }) => {
  return (
    <div className={cn(
      "mx-auto px-4 sm:px-6 lg:px-8",
      !isFluid && "max-w-7xl",
      className
    )}>
      {children}
    </div>
  );
};