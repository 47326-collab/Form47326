"use client";

import React from "react";

interface Props {
  title: string;
  value: string | number;
  subtitle?: string;
}

export const StatsCard: React.FC<Props> = ({ title, value, subtitle }) => {
  return (
    <div className="p-6 bg-white shadow-sm border border-gray-200 rounded-lg relative overflow-hidden">
      <div className="flex justify-between items-start mb-4">
        <div className="text-xs font-bold text-gray-500 tracking-wider">{title}</div>
        <div className="text-gray-400">
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
           </svg>
        </div>
      </div>
      <div className="text-[32px] font-bold tracking-tight leading-none mb-4">{value}</div>
      {subtitle && (
        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
          <span className="text-gray-500 flex items-center gap-0.5">
            {subtitle}
          </span>
        </div>
      )}
    </div>
  );
};
