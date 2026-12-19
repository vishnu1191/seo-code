import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CaseStudy } from '../types';
import { CASE_STUDY_MEDIA } from '../data/caseStudyMedia';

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

const CATEGORY_ACCENTS: Record<string, string> = {
  luxury: 'from-[#2A144D] via-[#130921] to-[#08060F]',
  realestate: 'from-[#18223D] via-[#0E1324] to-[#08060F]',
  hospitality: 'from-[#362018] via-[#1A100F] to-[#08060F]',
  gym: 'from-[#102A28] via-[#0A1718] to-[#08060F]',
  fashion: 'from-[#311635] via-[#160B1D] to-[#08060F]',
};

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ study, onSelect }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const localMedia = CASE_STUDY_MEDIA[study.id];
  const hasPhoto = Boolean(localMedia && !imgFailed);
  const categoryLabel = CATEGORY_LABELS[study.category || ''] || 'Growth';
  const fallbackBg = CATEGORY_ACCENTS[study.category || ''] || 'from-[#201238] via-[#10091B] to-[#08060F]';

  const initials = study.brand
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || '')
    .join('');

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
          <img
            src={localMedia}
            alt={`${study.brand} — ${study.industry}`}
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className={`relative w-full h-full bg-gradient-to-br ${fallbackBg} flex flex-col justify-between p-5`}>
            <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" aria-hidden="true" />
            <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-medium text-[#C5C2CE]">
              <span className="truncate">{categoryLabel}</span>
              <span className="font-mono text-[#A7A3B1] tabular-nums">{study.results[0]?.value || study.metricHighlight}</span>
            </div>
            <div className="relative z-10 flex items-end justify-between gap-3">
              <div>
                <div className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold tracking-tight text-white/90 leading-none">
                  {initials}
                </div>
                <div className="text-[11px] text-[#A7A3B1] mt-1.5 line-clamp-1">
                  {study.brand}
                </div>
              </div>
              <div className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#D7BFFF] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
          </div>
        )}

        {/* Measured Scrim for Crisp Bottom Contrast */}
        {hasPhoto && (
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0A0810] via-[#0A0810]/25 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        )}

        {/* Headline Metric Overlay (Clean unboxed typography on photo cards) */}
        {hasPhoto && (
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
          {hasPhoto ? (
            <span className="text-[11px] text-[#85818E] truncate">
              {study.technologies.slice(0, 2).join(' · ')}
            </span>
          ) : (
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span className="font-['Space_Grotesk'] text-sm font-bold text-white tabular-nums shrink-0">
                {study.metricHighlight}
              </span>
              <span className="text-[11px] text-[#85818E] truncate">
                {study.metricLabel}
              </span>
            </div>
          )}

          <span className="text-[11px] font-semibold text-[#D7BFFF] whitespace-nowrap shrink-0 flex items-center gap-1 group-hover:text-white transition-colors">
            Case study
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </button>
  );
};
