import React, { useMemo, useState } from 'react';
import { ArrowRight, MessageCircle, Search, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { CASE_STUDIES } from '../data/agencyData';
import { PRIORITY_CASE_STUDY_IDS } from '../data/caseStudyMedia';
import { CaseStudy } from '../types';

interface WorkPageProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
  onOpenInquiry: (service?: string) => void;
  onNavigate: (page: string) => void;
}

const INITIAL_BATCH = 12;
const BATCH_STEP = 9;

export const WorkPage: React.FC<WorkPageProps> = ({
  onSelectCaseStudy,
  onOpenInquiry,
  onNavigate,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_BATCH);

  // Place all 12 unique-photo case studies first so every card in the initial grid has a distinct photograph
  const orderedStudies = useMemo(() => {
    const prioritySet = new Set<string>(PRIORITY_CASE_STUDY_IDS);
    const priority: CaseStudy[] = [];
    const rest: CaseStudy[] = [];

    for (const id of PRIORITY_CASE_STUDY_IDS) {
      const match = CASE_STUDIES.find((item) => item.id === id);
      if (match) priority.push(match);
    }
    for (const study of CASE_STUDIES) {
      if (!prioritySet.has(study.id)) rest.push(study);
    }
    return [...priority, ...rest];
  }, []);

  const categories = useMemo(
    () => [
      { id: 'all', label: 'All Projects', count: orderedStudies.length },
      { id: 'luxury', label: 'Luxury', count: orderedStudies.filter((s) => s.category === 'luxury').length },
      { id: 'realestate', label: 'Real Estate', count: orderedStudies.filter((s) => s.category === 'realestate').length },
      { id: 'hospitality', label: 'Hospitality', count: orderedStudies.filter((s) => s.category === 'hospitality').length },
      { id: 'gym', label: 'Gym & Wellness', count: orderedStudies.filter((s) => s.category === 'gym').length },
      { id: 'fashion', label: 'Fashion', count: orderedStudies.filter((s) => s.category === 'fashion').length },
    ],
    [orderedStudies]
  );

  const filteredStudies = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return orderedStudies.filter((study) => {
      const matchesCategory = activeCategory === 'all' || study.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        study.brand.toLowerCase().includes(query) ||
        study.industry.toLowerCase().includes(query) ||
        study.title.toLowerCase().includes(query) ||
        study.summary.toLowerCase().includes(query) ||
        study.technologies.some((tech) => tech.toLowerCase().includes(query))
      );
    });
  }, [activeCategory, orderedStudies, searchQuery]);

  const displayedStudies = filteredStudies.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredStudies.length - displayedStudies.length);

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setVisibleCount(INITIAL_BATCH);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(INITIAL_BATCH);
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setVisibleCount(INITIAL_BATCH);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#050508]">
      <Breadcrumbs currentPage="work" onNavigate={onNavigate} />

      <section className="pt-10 sm:pt-14 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Compact Editorial Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-white/10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B15CFF] mb-3">
                Portfolio · Complete Archive
              </p>
              <h1 className="font-['Space_Grotesk'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08] text-balance mb-3">
                Work built for measurable growth.
              </h1>
              <p className="text-sm sm:text-base text-[#A7A3B1] leading-relaxed">
                Browse all {CASE_STUDIES.length} case studies spanning SEO, paid acquisition, conversion websites, and full-funnel growth across five industries.
              </p>
            </div>

            {/* Search Control */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-[#85818E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search brand, industry, or channel"
                aria-label="Search portfolio projects"
                className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-xl bg-[#0D0A16] border border-white/12 text-sm text-white placeholder:text-[#7D7988] focus:outline-none focus:border-[#8B3DFF] focus:ring-1 focus:ring-[#8B3DFF]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#9A96A4] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div
              role="tablist"
              aria-label="Filter portfolio by industry"
              className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 min-h-[40px] transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#8B3DFF] text-white'
                        : 'bg-[#0E0A17] text-[#B5B1BF] border border-white/10 hover:text-white hover:border-[#8B3DFF]/45'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={`ml-1.5 tabular-nums ${isActive ? 'text-white/80' : 'text-[#7D7988]'}`}>
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-[#9A96A4] whitespace-nowrap shrink-0 tabular-nums">
              Showing {displayedStudies.length} of {filteredStudies.length} matching projects
            </div>
          </div>

          {/* Portfolio Grid or Empty State */}
          {displayedStudies.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                {displayedStudies.map((study) => (
                  <CaseStudyCard
                    key={study.id}
                    study={study}
                    onSelect={onSelectCaseStudy}
                  />
                ))}
              </div>

              {remainingCount > 0 && (
                <div className="flex justify-center mt-10">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + BATCH_STEP)}
                    className="px-7 py-3 rounded-xl bg-[#120C21] hover:bg-[#1A1130] border border-[#8B3DFF]/40 text-white text-sm font-semibold transition-colors min-h-[44px] cursor-pointer"
                  >
                    Load More Projects ({remainingCount} remaining)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#0A0810] p-10 text-center">
              <p className="font-['Space_Grotesk'] text-lg font-bold text-white mb-2">
                No matching case studies found
              </p>
              <p className="text-sm text-[#9A96A4] mb-5">
                Try a different keyword or reset filters to browse all {CASE_STUDIES.length} portfolio projects.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl bg-[#8B3DFF] hover:bg-[#9B4DFF] text-white text-sm font-semibold transition-colors min-h-[44px] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Client Trust CTA Band */}
          <div className="mt-16 rounded-2xl border border-[#8B3DFF]/30 bg-gradient-to-br from-[#120B22] via-[#0A0810] to-[#08060E] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B15CFF] mb-2">
                Start a Conversation
              </p>
              <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white mb-2 text-balance">
                Want a practical growth plan for your business?
              </h2>
              <p className="text-sm text-[#A7A3B1] leading-relaxed">
                Share your website and target market. We will walk you through the right SEO, Google Ads, or Meta Ads roadmap with transparent deliverables and reporting.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href="https://wa.me/917014799233?text=Hi%20SEO%20in%20Jaipur%20Team%2C%20I%20explored%20your%20portfolio%20and%20want%20to%20discuss%20my%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black text-sm font-bold transition-colors whitespace-nowrap min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenInquiry('SEO, Google Ads & Meta Ads Growth Plan')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#8B3DFF] hover:bg-[#9B4DFF] text-white text-sm font-semibold transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
              >
                <span>Request Free Audit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
