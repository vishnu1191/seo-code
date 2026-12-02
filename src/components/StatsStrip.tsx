import React from 'react';
import { Layers, ShieldCheck, TrendingUp, Zap } from 'lucide-react';
import { HERO_STATS } from '../data/heroStats';

const iconMap: Record<string, React.ReactNode> = {
  Layers: <Layers className="w-5 h-5" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5" />,
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
};

export const StatsStrip: React.FC = () => {
  const formatStatValue = (val: string) => {
    const match = val.match(/^(\d[\d.,]*)(.*)$/);

    if (match) {
      return (
        <>
          {match[1]}
          <span className="text-[#8B3DFF]">{match[2]}</span>
        </>
      );
    }

    return val;
  };

  return (
    <section
      id="stats-strip"
      className="relative z-20 -mt-6 sm:-mt-10 mb-16 lg:mb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          id="stats-floating-bar"
          className="relative rounded-2xl lg:rounded-3xl bg-[#0A0810]/80 backdrop-blur-2xl border border-white/5 shadow-[0_15px_45px_-10px_rgba(75,20,127,0.25)] p-3.5 sm:p-6 lg:p-8"
        >
          <div className="absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B3DFF]/40 to-transparent" />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-8 lg:divide-x lg:divide-white/5">
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                id={`stat-item-${stat.id}`}
                className={`flex flex-col items-start sm:flex-row sm:items-center gap-2.5 sm:gap-3.5 lg:gap-4 max-lg:p-3.5 sm:max-lg:p-4 max-lg:rounded-xl max-lg:bg-white/[0.025] max-lg:border max-lg:border-white/5 transition-all duration-300 group cursor-default ${
                  idx > 0 ? 'lg:pl-8' : ''
                }`}
              >
                <div
                  className="relative w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#1F1235] to-[#0D0818] border border-[#8B3DFF]/30 flex items-center justify-center text-[#D7BFFF] shadow-[0_0_15px_rgba(139,61,255,0.2)] group-hover:shadow-[0_0_22px_rgba(177,92,255,0.45)] group-hover:border-[#B15CFF]/50 transition-all duration-300 shrink-0"
                >
                  {iconMap[stat.iconName] || <Zap className="w-5 h-5" />}
                </div>

                <div className="flex flex-col min-w-0">
                  <div className="flex items-baseline gap-1">
                    <span className="font-['Space_Grotesk'] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-none text-white transition-colors group-hover:text-[#D7BFFF]">
                      {formatStatValue(stat.value)}
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#F7F5FA] tracking-wide leading-snug mt-1.5 sm:mt-1">
                    {stat.label}
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#85818E] tracking-normal font-normal leading-snug mt-0.5">
                    {stat.subtext}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
