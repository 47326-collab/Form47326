'use client';

import React from 'react';

export const SuccessOverlay: React.FC = () => (
  <div
    className="flex flex-col items-center text-center py-5 animate-fadeUp"
    role="status"
    aria-live="assertive"
    tabIndex={-1}
  >
    {/* Animated ring + check */}
    <div className="relative w-[76px] h-[76px] mb-6">
      <svg
        className="absolute inset-0 w-[76px] h-[76px] -rotate-90"
        viewBox="0 0 76 76"
      >
        <circle
          cx="38"
          cy="38"
          r="33"
          fill="none"
          stroke="#0d5c63"
          strokeWidth="2.5"
          strokeDasharray="210"
          strokeDashoffset="210"
          strokeLinecap="round"
          className="animate-ringFill"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center animate-popIn">
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
    </div>

    <h3 className="font-['Playfair_Display'] text-[26px] font-bold text-[#111827] mb-2.5">
      You&apos;re Registered!
    </h3>
    <p className="text-[15px] text-[#4b5563] leading-relaxed max-w-[330px]">
      Thank you for signing up. We&apos;ve received your details and will be in touch with
      meeting information very soon.
    </p>
  </div>
);
