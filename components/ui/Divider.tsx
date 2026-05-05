import React from 'react';

interface DividerProps {
  text: string;
}

export const SectionDivider: React.FC<DividerProps> = ({ text }) => (
  <div className="flex items-center gap-3 my-6" aria-hidden="true">
    <div className="flex-1 h-px bg-[#0f1e3c]/12" />
    <span className="text-[11px] font-semibold tracking-widest uppercase text-[#9ca3af] whitespace-nowrap">
      {text}
    </span>
    <div className="flex-1 h-px bg-[#0f1e3c]/12" />
  </div>
);
