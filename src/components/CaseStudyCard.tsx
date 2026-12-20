import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CaseStudy } from '../types';
import { CASE_STUDY_MEDIA_CONFIG } from '../data/caseStudyMedia';

interface CaseStudyCardProps {
  study: CaseStudy;
  onSelect: (study: CaseStudy) => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  luxury: 'Luxury',
  realestate: 'Real Estate',
  hospitality: 'Hospitality',
  gym: 'Gym & Wellness',
  fashion: 'Fashion',
};

const CATEGORY_ACCENTS: Record<string, { bg: string; bar: string; label: string }> = {
  luxury: {
    bg: 'from-[#23113E] via-[#10091E] to-[#08060F]',
    bar: 'bg-gradient-to-r from-[#8B3DFF] to-[#D7BFFF]',
    label: 'text-[#D7BFFF]',
  },
  realestate: {
    bg: 'from-[#121D38] via-[#0B1121] to-[#08060F]',
    bar: 'bg-gradient-to-r from-indigo-500 to-sky-300',
    label: 'text-sky-200',
  },
  hospitality: {
    bg: 'from-[#2F1A15] via-[#150E0E] to-[#08060F]',
    bar: 'bg-gradient-to-r from-amber-500 to-orange-200',
    label: 'text-amber-200',
  },
  gym: {
    bg: 'from-[#0E2625] via-[#091417] to-[#08060F]',
    bar: 'bg-gradient-to-r from-emerald-500 to-teal-200',
    label: 'text-emerald-200',
  },
  fashion: {
    bg: 'from-[#2D1430] via-[#140A1A] to-[#08060F]',
    bar: 'bg-gradient-to-r from-fuchsia-500 to-rose-200',
    label: 'text-rose-200',
  },
};

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ study, onSelect }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const visual = CASE_STUDY_MEDIA_CONFIG[study.id];
  const hasPhoto = Boolean(visual?.src && !imgFailed);
  const categoryLabel = CATEGORY_LABELS[study.category || ''] || 'Growth';
  const accent = CATEGORY_ACCENTS[study.category || ''] || CATEGORY_ACCENTS.luxury;

  const snapshotRows = study.results.slice(0, 3);
  const barWidths = ['w-[92%]', 'w-[74%]', 'w-[60%]'];

  return (
    <button
      type="button"
      onClick={() => onSelect(study)}
      aria-label={`View ${study.brand} case study`}
      className="group relative flex flex-col h-full w-full text-left rounded-2xl overflow-hidden bg-[#0A0810] border border-white/10 hover:border-[#8B3DFF]/55 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050508] cursor-pointer"
    >
      {/* Fixed 4:3 Media Frame — Zero Layout Shift */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#0D0A16] shrink-0">
        {hasPhoto ? (
          <>
            <img
              src={visual.src}
              alt={`${study.brand} — ${study.industry}`}
              width={800}
              height={600}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.05] ${
                visual.objectPosition || 'object-center'
              } ${visual.scaleClass || ''}`}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0A0810] via-[#0A0810]/30 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
              <div>
                <div className="font-['Space_Grotesk'] text-2xl sm:text-[26px] font-bold tracking-tight text-white leading-none tabular-nums">
                  {study.metricHighlight}
                </div>
                <div className="text-[11px] text-[#D7BFFF] font-medium mt-1 leading-tight">
                  {study.metricLabel}
                </div>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#0A0810]/80 border border-white/15 flex items-center justify-center text-white shrink-0 transition-transform duration-200 group-hover:bg-[#8B3DFF] group-hover:border-[#8B3DFF]">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </>
        ) : (
          /* Distinct Campaign Outcome Snapshot (Zero Repeated Images) */
          <div className={`relative w-full h-full bg-gradient-to-br ${accent.bg} flex flex-col justify-between p-4 sm:p-5`}>
            <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" aria-hidden="true" />

            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className={`text-[11px] font-semibold tracking-wide ${accent.label}`}>
                  Campaign Snapshot
                </div>
                <div className="font-['Space_Grotesk'] text-2xl sm:text-[26px] font-bold tracking-tight text-white leading-tight tabular-nums mt-0.5">
                  {study.metricHighlight}
                </div>
                <div className="text-[11px] text-[#B5B1BF] line-clamp-1">
                  {study.metricLabel}
                </div>
              </div>
              <span className="w-8 h-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white shrink-0 transition-colors duration-200 group-hover:bg-[#8B3DFF] group-hover:border-[#8B3DFF]">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            <div className="relative z-10 space-y-2.5 pt-3 border-t border-white/10">
              {snapshotRows.map((row, idx) => (
                <div key={row.label}>
                  <div className="flex items-baseline justify-between gap-2 text-[11px] mb-1">
                    <span className="text-[#C5C2CE] truncate">{row.label}</span>
                    <span className="font-mono font-semibold text-white whitespace-nowrap shrink-0 tabular-nums">
                      {row.value}
                    </span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className={`h-full rounded-full ${accent.bar} ${barWidths[idx] || 'w-[60%]'}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        {/* Clean Unboxed Metadata (Zero-Pill Discipline) */}
        <div className="flex items-center gap-1.5 text-[11px] text-[#A7A3B1] mb-2 min-w-0">
          <span className="font-semibold text-[#D7BFFF] truncate">{study.brand}</span>
          <span aria-hidden="true" className="text-white/25 shrink-0">·</span>
          <span className="truncate">{categoryLabel}</span>
        </div>

        <h3 className="font-['Space_Grotesk'] text-[16px] sm:text-[17px] font-bold text-white leading-snug line-clamp-2 mb-2 group-hover:text-[#D7BFFF] transition-colors">
          {study.title}
        </h3>

        <p className="text-xs sm:text-[13px] text-[#9A96A4] leading-relaxed line-clamp-2 mb-4">
          {study.tagline}
        </p>

        {/* Bottom Summary Row */}
        <div className="mt-auto pt-3 border-t border-white/8 flex items-center justify-between gap-3">
          <span className="text-[11px] text-[#85818E] truncate">
            {study.technologies.slice(0, 2).join(' · ')}
          </span>

          <span className="text-[11px] font-semibold text-[#D7BFFF] whitespace-nowrap shrink-0 flex items-center gap-1 group-hover:text-white transition-colors">
            Case study
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </button>
  );
};
