'use client';

import React, { useState } from 'react';
import { CreditCardIcon } from './Icons';
import type { PaymentInfo } from '@/types';

interface PaymentBoxProps {
  payments: PaymentInfo[];
}

export const PaymentBox: React.FC<PaymentBoxProps> = ({ payments }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <div className="rounded-lg border-[1.5px] border-[#0d5c63]/22 bg-gradient-to-br from-[#0f1e3c]/4 to-[#0d5c63]/6 p-5">
      <div className="flex items-center gap-2 mb-3 text-[12px] font-bold text-[#0d5c63] uppercase tracking-wider">
        <CreditCardIcon className="w-3.5 h-3.5 flex-shrink-0" />
        Transfer Registration Fee To
      </div>
      <div className="flex flex-col">
        {payments.map((item, i) => (
          <div
            key={i}
            className={`flex items-center justify-between py-1.5 gap-2 ${
              i < payments.length - 1 ? 'border-b border-[#0f1e3c]/7' : ''
            }`}
          >
            <span className="text-[11px] font-semibold text-[#9ca3af] uppercase tracking-wider flex-shrink-0 min-w-[70px]">
              {item.label}
            </span>
            <span
              id={item.copyId}
              className={`text-[12.5px] font-medium text-[#111827] text-right break-all ${
                item.copyable ? 'font-mono' : 'font-semibold font-[Outfit]'
              }`}
            >
              {item.value}
            </span>
            {item.copyable && item.copyId && (
              <button
                type="button"
                onClick={() => handleCopy(item.value, item.copyId!)}
                className={`
                  flex-shrink-0 px-2 py-0.5 text-[11px] font-semibold rounded border transition-all duration-200
                  ${copiedId === item.copyId
                    ? 'bg-[#0d5c63] text-white border-[#0d5c63]'
                    : 'text-[#0d5c63] border-[#0d5c63]/28 hover:bg-[#0d5c63] hover:text-white'
                  }
                `}
              >
                {copiedId === item.copyId ? 'Copied!' : 'Copy'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
