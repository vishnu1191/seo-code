import React, { useEffect, useState } from 'react';
import { X, ArrowRight, MessageCircle } from 'lucide-react';
import { CaseStudy } from '../types';
import { CASE_STUDY_MEDIA_CONFIG } from '../data/caseStudyMedia';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onOpenInquiry: (initialService?: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ study, onClose, onOpenInquiry }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [study?.id]);

  useEffect(() => {
    if (!study) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  const visual = CASE_STUDY_MEDIA_CONFIG[study.id];
  const showPhoto = Boolean(visual?.src && !imgFailed);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[#0A0810] border border-[#8B3DFF]/35 shadow-[0_25px_60px_-15px_rgba(75,20,127,0.5)] text-left"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-20 w-10 h-10 rounded-full bg-[#0A0810]/85 border border-white/15 text-[#D7BFFF] hover:text-white hover:border-[#8B3DFF] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Featured Hero Visual */}
        {showPhoto && (
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden bg-[#0D0A16]">
            <img
              src={visual.src}
              alt={`${study.brand} — ${study.industry}`}
              width={800}
              height={600}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`w-full h-full object-cover ${visual.objectPosition || 'object-center'}`}
            />
            {visual.tintClass && (
              <div
                className={`absolute inset-0 pointer-events-none ${visual.tintClass}`}
                aria-hidden="true"
              />
            )}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0A0810] via-[#0A0810]/35 to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>
        )}

        <div className={`p-5 sm:p-8 lg:p-10 ${showPhoto ? '-mt-10 relative z-10' : 'pt-12 sm:pt-10'}`}>
          {/* Clean Unboxed Metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A7A3B1] mb-3 pr-10">
            <span className="font-['Space_Grotesk'] font-bold text-[#D7BFFF] uppercase tracking-wider">
              {study.brand}
            </span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span>{study.industry}</span>
          </div>

          {/* Title */}
          <h2
            id="case-study-modal-title"
            className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white mb-3 leading-tight text-balance"
          >
            {study.title}
          </h2>
          <p className="text-sm sm:text-base text-[#A7A3B1] mb-6 sm:mb-8 leading-relaxed">
            {study.tagline}
          </p>

          {/* Key Highlight Metric Grid */}
          {study.results.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 sm:p-5 rounded-2xl bg-[#130D21] border border-white/10 mb-6 sm:mb-8">
              {study.results.map((res, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-['Space_Grotesk'] text-lg sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#B15CFF] to-[#D7BFFF] tabular-nums">
                    {res.value}
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#9A96A4] font-medium mt-1 leading-snug">
                    {res.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Challenge & Solution Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="p-4 sm:p-5 rounded-2xl bg-[#07070B] border border-white/8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#B15CFF] mb-2">
                The Challenge
              </h3>
              <p className="text-xs sm:text-sm text-[#A7A3B1] leading-relaxed">
                {study.challenge}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#07070B] border border-white/8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
                The Strategic Solution
              </h3>
              <p className="text-xs sm:text-sm text-[#A7A3B1] leading-relaxed">
                {study.solution}
              </p>
            </div>
          </div>

          {/* Technology & Channel Stack */}
          {study.technologies.length > 0 && (
            <div className="mb-6 sm:mb-8">
              <h3 className="text-xs font-semibold tracking-wider text-[#85818E] uppercase mb-2.5">
                Execution Stack &amp; Channels
              </h3>
              <p className="text-xs sm:text-sm text-[#D7BFFF] leading-relaxed">
                {study.technologies.join(' · ')}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-5 sm:pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#9A96A4]">
              Looking for a similar growth roadmap for your business?
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={`https://wa.me/917014799233?text=${encodeURIComponent(`Hi SEO in Jaipur Team, I am looking for growth results similar to the ${study.brand} case study.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-black bg-[#25D366] hover:bg-[#20bd5a] flex items-center justify-center gap-2 transition-colors whitespace-nowrap min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>WhatsApp Inquiry</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenInquiry(`Project inspired by ${study.brand}`);
                }}
                className="px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#8B3DFF] hover:bg-[#9B4DFF] flex items-center justify-center gap-2 transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
              >
                <span>Discuss This Strategy</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
