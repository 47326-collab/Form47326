import React from "react";
import { StatCard } from "@/components/ui/StatCard";
import { UsersIcon, ClockIcon, ShieldIcon } from "@/components/ui/Icons";

export const HeroPanel: React.FC = () => {
  const stats = [
    {
      icon: <UsersIcon className="w-[18px] h-[18px]" />,
      label: "Topics Covered",
      value: "Admissions & Trade Logistics",
    },
    {
      icon: <ClockIcon className="w-[18px] h-[18px]" />,
      label: "Format",
      value: "Professional Briefing Session",
    },
    {
      icon: <ShieldIcon className="w-[18px] h-[18px]" />,
      label: "Access",
      value: "By Registration Only",
    },
  ];

  return (
    <section
      aria-label="Event information"
      className="
        relative overflow-hidden h-full
        bg-gradient-to-br from-[#0f1e3c] via-[#1a3060] to-[#0d5c63]
        px-[52px] py-16 flex flex-col justify-between
        animate-fadeSlideLeft
      "
    >
      {/* Decorative rings */}
      <div className="absolute w-[380px] h-[380px] rounded-full border border-[rgba(200,168,78,0.14)] -top-[110px] -right-[140px] pointer-events-none" />
      <div className="absolute w-[240px] h-[240px] rounded-full border border-[rgba(200,168,78,0.09)] bottom-[50px] -left-[90px] pointer-events-none" />

      <div className="relative z-10">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-9">
          <div className="w-7 h-[1.5px] bg-[#c8a84e]" />
          <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#c8a84e]">
            Registration Open
          </span>
        </div>

        {/* Title */}
        <h1 className="font-['Playfair_Display'] text-[clamp(30px,3.2vw,46px)] font-bold text-white leading-[1.1] mb-5">
          Secure Your
          <br />
          <em className="not-italic font-semibold text-[#c8a84e]">
            Seat at the Table
          </em>
        </h1>

        {/* Description */}
        <p className="text-[15px] font-light text-white/68 leading-[1.72] max-w-[340px] mb-12">
          An exclusive professional meeting bringing together students,
          entrepreneurs, and business leaders to explore high-value
          opportunities between China and Pakistan.
        </p>

        {/* Stats */}
        <div className="flex flex-col gap-3.5">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-12 pt-6 border-t border-white/10">
        <p className="text-[12px] text-white/38 leading-[1.65]">
          Submissions are handled securely via{" "}
          <a
            href="https://formspree.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c8a84e] no-underline hover:underline"
          >
            Formspree
          </a>
          . Your information is never shared with third parties.
        </p>
      </footer>
    </section>
  );
};
