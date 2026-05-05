import React from 'react';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export const StatCard: React.FC<StatCardProps> = ({ icon, label, value }) => (
  <div className="flex items-center gap-3.5 px-4 py-3.5 rounded-lg bg-white/7 border border-white/10 backdrop-blur-md">
    <div className="w-9 h-9 rounded-[9px] bg-[rgba(200,168,78,0.18)] flex items-center justify-center flex-shrink-0 text-[#c8a84e]">
      {icon}
    </div>
    <div>
      <div className="text-[10px] text-white/45 uppercase tracking-wider mb-0.5">{label}</div>
      <div className="text-[13.5px] font-medium text-white">{value}</div>
    </div>
  </div>
);
