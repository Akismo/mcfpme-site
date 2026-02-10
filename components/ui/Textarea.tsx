import React from 'react';
import { cn } from '../../utils/cn.ts';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ label, error, className, ...props }) => {
  return (
    <div className="space-y-2 w-full">
      {label && <label className="text-sm font-black text-[#267C3C] uppercase tracking-tighter ml-1">{label}</label>}
      <textarea
        className={cn(
          "w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none transition-all focus:ring-2 focus:ring-[#EC7E2F] focus:bg-white text-gray-900 placeholder:text-gray-400 font-medium min-h-[120px]",
          error && "border-red-500 focus:ring-red-500",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500 font-bold ml-1">{error}</p>}
    </div>
  );
};