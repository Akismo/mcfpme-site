import React from 'react';
import { cn } from '../../utils/cn.ts';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { label: string; value: string }[];
}

export const Select: React.FC<SelectProps> = ({ label, error, options, className, ...props }) => {
  return (
    <div className="space-y-2 w-full">
      {label && <label className="text-sm font-black text-[#267C3C] uppercase tracking-tighter ml-1">{label}</label>}
      <div className="relative">
        <select
          className={cn(
            "w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none transition-all focus:ring-2 focus:ring-[#EC7E2F] focus:bg-white text-gray-900 font-medium appearance-none cursor-pointer",
            error && "border-red-500",
            className
          )}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && <p className="text-xs text-red-500 font-bold ml-1">{error}</p>}
    </div>
  );
};