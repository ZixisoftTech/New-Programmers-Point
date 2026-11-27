'use client';

import React from 'react';
import { FullStackCoursePageData } from '@/data/fullStackCourseData';

interface CourseCorporateBannerProps {
  corporateOffers?: FullStackCoursePageData['corporateOffers'];
  onOpenEnquiryModal: (context?: string) => void;
}

export default function CourseCorporateBanner({
  corporateOffers,
  onOpenEnquiryModal,
}: CourseCorporateBannerProps) {
  const corpBadge = corporateOffers?.corporate?.badge || 'Enterprise Solutions';
  const corpTitle = corporateOffers?.corporate?.title || 'Corporate Training for Engineering Teams';
  const corpDesc = corporateOffers?.corporate?.desc || 'Want to upskill your tech workforce in modern Full Stack, React 19, Python FastAPI, Cloud DevOps, and Generative AI workflows? We deliver custom syllabus design, batch flexibilities, and corporate trainer deployment on-site or online.';
  const corpHighlights = corporateOffers?.corporate?.highlights || ['Custom Syllabus', 'Weekend Batches', 'Corporate Invoice'];
  const corpTrustedBy = corporateOffers?.corporate?.trustedBy || 'Trusted by 50+ IT tech companies across MP';
  const corpButtonText = corporateOffers?.corporate?.buttonText || 'Contact Corporate';

  const groupBadge = corporateOffers?.groupDiscount?.badge || 'Group Admission Benefit';
  const groupTitle = corporateOffers?.groupDiscount?.title || 'Group Admission Discount (15% to 25% Off)';
  const groupDesc = corporateOffers?.groupDiscount?.desc || 'Enrolling together with 2 or more college friends or working colleagues? Avail special group fee concessions alongside no-cost 0% EMI options. Study together in high-speed coding labs and collaborate on full-stack capstone projects.';
  const groupTiers = corporateOffers?.groupDiscount?.tiers || ['2-3 Learners: Flat 15% Off', '4+ Learners: Flat 25% Off'];
  const groupInstantQuote = corporateOffers?.groupDiscount?.instantQuoteText || 'Instant quote generated on WhatsApp';
  const groupButtonText = corporateOffers?.groupDiscount?.buttonText || 'Claim Discount';

  return (
    <section id="corporate-group-offers" className="w-full py-6 sm:py-8 bg-surface border-b border-subtle">
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {/* Corporate Training Card */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-surface-white border border-subtle shadow-2xs flex flex-col justify-between space-y-2.5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">corporate_fare</span>
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary uppercase">
                  {corpBadge}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-primary">
                {corpTitle}
              </h3>

              <p className="text-xs text-on-surface-variant leading-relaxed">
                {corpDesc}
              </p>

              {corpHighlights.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {corpHighlights.map((hl, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-surface text-primary font-bold text-[10px] border border-subtle">
                      {hl}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-subtle flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-text-muted">
                {corpTrustedBy}
              </span>
              <button
                onClick={() => onOpenEnquiryModal('Corporate Team Training')}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-primary text-on-primary hover:bg-primary-container transition-colors shadow-2xs shrink-0 flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">call</span>
                {corpButtonText}
              </button>
            </div>
          </div>

          {/* Group Admission Card */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-surface-white border border-subtle shadow-2xs flex flex-col justify-between space-y-2.5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-brand-red/10 text-brand-red flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">group_add</span>
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-red/10 text-brand-red uppercase">
                  {groupBadge}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-primary">
                {groupTitle}
              </h3>

              <p className="text-xs text-on-surface-variant leading-relaxed">
                {groupDesc}
              </p>

              {groupTiers.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {groupTiers.map((tier, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-brand-red/10 text-brand-red font-bold text-[10px] border border-brand-red/20">
                      {tier}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-subtle flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-text-muted">
                {groupInstantQuote}
              </span>
              <button
                onClick={() => onOpenEnquiryModal('Group Admission Discount')}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-brand-red text-white hover:bg-brand-red/90 transition-colors shadow-2xs shrink-0 flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">percent</span>
                {groupButtonText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
