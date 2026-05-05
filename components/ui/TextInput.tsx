'use client';

import React from 'react';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  isValid?: boolean;
  hasError?: boolean;
}

export const TextInput: React.FC<TextInputProps> = ({
  isValid,
  hasError,
  className = '',
  ...props
}) => {
  const borderClass = hasError
    ? 'border-red-400/60 shadow-[0_0_0_3px_rgba(239,68,68,0.08)] focus:border-red-400'
    : isValid
    ? 'border-emerald-400/50 focus:border-[#0d5c63] focus:shadow-[0_0_0_3px_rgba(13,92,99,0.12)]'
    : 'border-[#0f1e3c]/15 hover:border-[#0f1e3c]/28 focus:border-[#0d5c63] focus:shadow-[0_0_0_3px_rgba(13,92,99,0.12)]';

  return (
    <input
      className={`
        w-full px-4 py-3 min-h-[48px] rounded-lg bg-white
        font-['Outfit'] text-[15px] text-[#111827] placeholder-[#9ca3af]
        border-[1.5px] outline-none transition-all duration-200
        ${borderClass} ${className}
      `}
      {...props}
    />
  );
};

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  isValid?: boolean;
  hasError?: boolean;
}

export const Textarea: React.FC<TextareaProps> = ({
  isValid,
  hasError,
  className = '',
  ...props
}) => {
  const borderClass = hasError
    ? 'border-red-400/60 shadow-[0_0_0_3px_rgba(239,68,68,0.08)]'
    : isValid
    ? 'border-emerald-400/50 focus:border-[#0d5c63] focus:shadow-[0_0_0_3px_rgba(13,92,99,0.12)]'
    : 'border-[#0f1e3c]/15 hover:border-[#0f1e3c]/28 focus:border-[#0d5c63] focus:shadow-[0_0_0_3px_rgba(13,92,99,0.12)]';

  return (
    <textarea
      className={`
        w-full px-4 py-3 rounded-lg bg-white resize-y min-h-[94px]
        font-['Outfit'] text-[15px] text-[#111827] placeholder-[#9ca3af] leading-relaxed
        border-[1.5px] outline-none transition-all duration-200
        ${borderClass} ${className}
      `}
      {...props}
    />
  );
};

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  isValid?: boolean;
  hasError?: boolean;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const SelectInput: React.FC<SelectInputProps> = ({
  isValid,
  hasError,
  options,
  placeholder = 'Select an option',
  className = '',
  ...props
}) => {
  const borderClass = hasError
    ? 'border-red-400/60 shadow-[0_0_0_3px_rgba(239,68,68,0.08)]'
    : isValid
    ? 'border-emerald-400/50 focus:border-[#0d5c63] focus:shadow-[0_0_0_3px_rgba(13,92,99,0.12)]'
    : 'border-[#0f1e3c]/15 hover:border-[#0f1e3c]/28 focus:border-[#0d5c63] focus:shadow-[0_0_0_3px_rgba(13,92,99,0.12)]';

  return (
    <select
      className={`
        w-full px-4 py-3 pr-10 min-h-[48px] rounded-lg bg-white cursor-pointer appearance-none
        font-['Outfit'] text-[15px] text-[#111827]
        border-[1.5px] outline-none transition-all duration-200
        bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%234b5563' stroke-width='2' stroke-linecap='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")]
        bg-no-repeat bg-[right_14px_center]
        ${borderClass} ${className}
      `}
      {...props}
    >
      <option value="" disabled>{placeholder}</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  );
};
