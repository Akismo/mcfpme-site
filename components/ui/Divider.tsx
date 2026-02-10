import React from 'react';
import { cn } from '../../utils/cn.ts';

interface DividerProps {
  className?: string;
  text?: string;
  vertical?: boolean;
}

export const Divider: React.FC<DividerProps> = ({ className, text, vertical = false }) => {
  if (vertical) {
    return <div className={cn("w-px bg-gray-100 h-full mx-4", className)} />;
  }

  return (
    <div className={cn("relative flex items-center py-8", className)}>
      <div className="flex-grow border-t border-gray-100"></div>
      {text && (
        <span className="flex-shrink mx-4 text-[10px] font-black uppercase tracking-widest text-gray-300">
          {text}
        </span>
      )}
      <div className="flex-grow border-t border-gray-100"></div>
    </div>
  );
};