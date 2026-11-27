'use client';

import React from 'react';
import { CourseQuickFact, CourseOverviewCards } from '@/data/fullStackCourseData';

interface CourseOverviewProps {
  quickFacts: CourseQuickFact[];
  overviewCards?: CourseOverviewCards;
  onOpenEnquiryModal: (context?: string) => void;
}

export default function CourseOverview({
  quickFacts,
  overviewCards,
  onOpenEnquiryModal,
}: CourseOverviewProps) {
  const campusBadge = overviewCards?.campusHub?.badge || 'Dual Flagship Campuses in Indore';
  const campusTitle = overviewCards?.campusHub?.title || 'Bhawarkua (HQ) & Vijay Nagar Tech Corridor';
  const campusDesc = overviewCards?.campusHub?.description || 'Attend hands-on lab sessions at Tower Square, Bhawarkua or Scheme 54, Vijay Nagar with air-conditioned gigabit coding pods, dual-monitor workstations, and on-site architect mentoring.';
  const campusFeatures = overviewCards?.campusHub?.features || ['Mon – Sat: 8 AM – 9 PM', 'Free High-Speed Wi-Fi'];

  const learningBadge = overviewCards?.learningModes?.badge || 'Flexible Learning Modes';
  const learningTitle = overviewCards?.learningModes?.title || 'Classroom, Live Interactive Online & Hybrid';
  const learningDesc = overviewCards?.learningModes?.description || 'Seamlessly toggle between in-person classroom labs and live 2-way online streaming. All lectures recorded in HD and uploaded to your student portal with lifetime access and cloud sandboxes.';
  const counsellorText = overviewCards?.learningModes?.counsellorText || 'Need help picking your mode? Talk to counsellor →';
  return (
    <section id="overview" className="w-full py-6 sm:py-8 lg:py-10 bg-surface border-b border-subtle">
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-4 sm:space-y-6">
        {/* Section Header */}
        <div className="max-w-3xl space-y-1">
          <span className="text-xs font-bold text-brand-red uppercase tracking-wider">
            KEY PROGRAM HIGHLIGHTS
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">
            Course Overview &amp; Quick Facts
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-normal">
            An industry-accredited master diploma co-developed with engineering leads at tier-1 product companies
            and high-growth startups to bridge the college-to-corporate skills gap.
          </p>
        </div>

        {/* 6 Metric Fact Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {quickFacts.map((fact, idx) => (
            <div
              key={idx}
              className="p-3 sm:p-3.5 rounded-xl bg-surface-white border border-subtle shadow-2xs hover:shadow-sm transition-shadow flex flex-col justify-between"
            >
              <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-2">
                <span className="material-symbols-outlined text-[18px]">{fact.icon}</span>
              </div>
              <div>
                <span className="block text-[11px] font-semibold text-text-muted">
                  {fact.label}
                </span>
                <span className="block text-base sm:text-lg font-extrabold text-primary mt-0.5 leading-tight">
                  {fact.value}
                </span>
                <span className="block text-[10px] text-text-muted mt-0.5 leading-tight">
                  {fact.sublabel}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Dual Campus Hubs & Hybrid Modes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 pt-1">
          {/* Dual Offline Campuses in Indore */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-surface-white border border-subtle shadow-2xs flex flex-col sm:flex-row gap-3 items-start">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]">apartment</span>
            </div>
            <div className="space-y-1 flex-1">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary uppercase">
                {campusBadge}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-primary">
                {campusTitle}
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {campusDesc}
              </p>
              {campusFeatures.length > 0 && (
                <div className="pt-1 flex flex-wrap gap-2 text-[11px] font-semibold text-text-muted">
                  {campusFeatures.map((feat, fIdx) => (
                    <span key={fIdx} className="inline-flex items-center gap-1">
                      <span className="material-symbols-outlined text-accent-green text-[14px]">check</span> {feat}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Flexible Learning Modes */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-surface-white border border-subtle shadow-2xs flex flex-col sm:flex-row gap-3 items-start">
            <div className="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]">devices</span>
            </div>
            <div className="space-y-1 flex-1">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-secondary/10 text-secondary uppercase">
                {learningBadge}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-primary">
                {learningTitle}
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {learningDesc}
              </p>
              <div className="pt-1">
                <button
                  onClick={() => onOpenEnquiryModal('Learning Mode Advice')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-secondary transition-colors"
                >
                  {counsellorText}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
