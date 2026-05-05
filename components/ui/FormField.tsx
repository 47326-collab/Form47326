'use client';

import React from 'react';
import { CheckCircleIcon, XCircleIcon, ExclamationCircleIcon } from './Icons';

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  isValid?: boolean;
  hasError?: boolean;
  errorMessage?: string;
  children: React.ReactNode;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  required = false,
  isValid = false,
  hasError = false,
  errorMessage,
  children,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col gap-1.5 ${className}`}
      data-valid={isValid}
      data-error={hasError}
    >
      <div className="flex items-center justify-between">
        <label
          htmlFor={id}
          className="text-[13px] font-semibold text-[#111827] tracking-wide"
        >
          {label}
          {required && <span className="text-[#0d5c63] ml-0.5">*</span>}
        </label>
        <div className="w-5 h-5 flex items-center justify-center">
          {isValid && (
            <span className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircleIcon className="w-3 h-3 text-emerald-600" />
            </span>
          )}
          {hasError && (
            <span className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
              <XCircleIcon className="w-3 h-3 text-red-600" />
            </span>
          )}
        </div>
      </div>

      {children}

      <div
        className={`flex items-center gap-1.5 text-[12px] text-red-700 overflow-hidden transition-all duration-200 ${
          hasError ? 'max-h-6 opacity-100' : 'max-h-0 opacity-0'
        }`}
        role="alert"
        aria-live="polite"
      >
        <ExclamationCircleIcon className="w-3 h-3 flex-shrink-0" />
        {errorMessage}
      </div>
    </div>
  );
};
