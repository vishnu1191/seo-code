import React, { useMemo, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { CASE_STUDIES } from '../data/agencyData';
import { FEATURED_CASE_STUDY_IDS } from '../data/caseStudyMedia';
import { CaseStudy } from '../types';
import { CaseStudyCard } from './CaseStudyCard';

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
  onNavigate?: (page: string) => void;
  onOpenInquiry?: (initialService?: string) => void;
}

const FILTER_TABS = [
  { id: 'all', label: 'Featured' },
  { id: 'luxury', label: 'Luxury' },
  { id: 'realestate', label: 'Real Estate' },
  { id: 'hospitality', label: 'Hospitality' },
  { id: 'gym', label: 'Gym & Wellness' },
];

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  onSelectCaseStudy,
  onNavigate,
  onOpenInquiry,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const featuredProjects = useMemo(() => {
    const byId = new Map(CASE_STUDIES.map((study) => [study.id, study]));
    return FEATURED_CASE_STUDY_IDS.map((id) => byId.get(id)).filter(
      (study): study is CaseStudy => Boolean(study)
    );
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return featuredProjects.slice(0, 2);
    return CASE_STUDIES.filter((study) => study.category === activeFilter).slice(0, 2);
  }, [activeFilter, featuredProjects]);

  const handleOpenPortfolio = () => {
    if (onNavigate) {
      onNavigate('work');
    } else {
      window.location.href = '/work/';
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="work-section-heading"
      className="relative py-16 sm:py-20 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B15CFF] mb-3">
              Selected Work · Portfolio
            </p>
            <h2
              id="work-section-heading"
              className="font-['Space_Grotesk'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1] text-balance mb-3"
            >
              Campaigns built to drive real business growth.
            </h2>
            <p className="text-sm sm:text-base text-[#A7A3B1] leading-relaxed">
              Explore featured case studies across luxury, real estate, hospitality, and fitness. Click any project to review the challenge, execution strategy, and outcomes.
            </p>
          </div>

          {/* Compact Proof Summary */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-8 shrink-0">
            <div>
              <div className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white leading-none tabular-nums">
                {CASE_STUDIES.length}
              </div>
              <div className="text-[11px] sm:text-xs text-[#9A96A4] mt-1">
                Case studies
              </div>
            </div>
            <div>
              <div className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white leading-none tabular-nums">
                5
              </div>
              <div className="text-[11px] sm:text-xs text-[#9A96A4] mt-1">
                Industries
              </div>
            </div>
            <div>
              <div className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-[#D7BFFF] leading-none tabular-nums">
                GA4
              </div>
              <div className="text-[11px] sm:text-xs text-[#9A96A4] mt-1">
                Tracked setup
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Bar (Single-line scrollable on mobile) */}
        <div
          role="tablist"
          aria-label="Filter featured projects by industry"
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-7 sm:mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 min-h-[40px] transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#8B3DFF] text-white'
                    : 'bg-[#0E0A17] text-[#B5B1BF] border border-white/10 hover:text-white hover:border-[#8B3DFF]/45'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Compact 2-Card Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
          {visibleProjects.map((study) => (
            <CaseStudyCard
              key={study.id}
              study={study}
              onSelect={onSelectCaseStudy}
            />
          ))}
        </div>

        {/* Bottom Actions Row */}
        <div className="mt-8 sm:mt-10 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-[13px] text-[#9A96A4] text-center sm:text-left">
            Showing {visibleProjects.length} of {CASE_STUDIES.length} portfolio projects. Full library available with search and filters.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {onOpenInquiry ? (
              <button
                type="button"
                onClick={() => onOpenInquiry('Portfolio Inquiry — Similar Growth Strategy')}
                className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-[#F7F5FA] border border-white/15 hover:border-[#8B3DFF]/55 hover:bg-white/5 transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
              >
                Discuss Your Project
              </button>
            ) : (
              <a
                href="https://wa.me/917014799233?text=Hi%20SEO%20in%20Jaipur%20Team%2C%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-[#F7F5FA] border border-white/15 hover:border-[#25D366]/60 hover:bg-white/5 transition-colors whitespace-nowrap min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleOpenPortfolio}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#8B3DFF] hover:bg-[#9B4DFF] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
            >
              <span>View All {CASE_STUDIES.length} Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
