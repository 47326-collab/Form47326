'use client';

import React from 'react';
import { CheckCircleIcon } from './Icons';

interface CheckboxCardProps {
  id: string;
  name: string;
  value: string;
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const CheckboxCard: React.FC<CheckboxCardProps> = ({
  id,
  name,
  value,
  title,
  description,
  checked,
  onChange,
}) => {
  return (
    <label htmlFor={id} className="cursor-pointer block">
      <input
        type="checkbox"
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <div
        className={`
          flex flex-col gap-1.5 p-4 min-h-[90px] rounded-lg
          border-[1.5px] transition-all duration-200
          ${checked
            ? 'border-[#0d5c63] bg-[#0d5c63]/5 shadow-[0_0_0_3px_rgba(13,92,99,0.10)]'
            : 'border-[#0f1e3c]/13 bg-white hover:border-[#0d5c63]/32 hover:bg-[#0d5c63]/2'
          }
        `}
      >
        <div
          className={`
            w-[18px] h-[18px] rounded border-[1.5px] flex items-center justify-center
            transition-all duration-150 mb-1
            ${checked ? 'bg-[#0d5c63] border-[#0d5c63]' : 'border-[#0f1e3c]/22'}
          `}
        >
          <CheckCircleIcon
            className={`w-2.5 h-2.5 text-white transition-opacity duration-150 ${checked ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>
        <span className="text-[13px] font-semibold text-[#111827] leading-snug">{title}</span>
        <span className="text-[12px] text-[#4b5563] leading-relaxed">{description}</span>
      </div>
    </label>
  );
};
