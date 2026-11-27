'use client';

import React from 'react';
import { WhyLearnReason, WhyLearnHeader } from '@/data/fullStackCourseData';

interface CourseWhyLearnProps {
  reasons: WhyLearnReason[];
  header?: WhyLearnHeader;
}

export default function CourseWhyLearn({ reasons, header }: CourseWhyLearnProps) {
  const tag = header?.tag || 'INDUSTRY MACRO TRENDS & CAREER ROI';
  const title = header?.title || 'Why Master Full Stack Development in 2025?';
  const description = header?.description || 'Software engineering teams in Indore, Pune, Hyderabad, and Bangalore demand versatile engineers who write clean, testable code and own the complete lifecycle from browser to cloud.';

  return (
    <section id="why-learn" className="w-full py-6 sm:py-8 lg:py-10 bg-surface-white border-b border-subtle">
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-4 sm:space-y-5">
        {/* Section Header */}
        <div className="max-w-3xl space-y-1">
          <span className="text-xs font-bold text-secondary uppercase tracking-wider">
            {tag}
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-normal">
            {description}
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              className="p-3.5 sm:p-4 rounded-xl bg-surface border border-subtle shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="w-9 h-9 rounded-lg bg-surface-white border border-subtle flex items-center justify-center text-primary shadow-2xs">
                  <span className="material-symbols-outlined text-[20px]">{reason.icon}</span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-primary">
                  {reason.title}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {reason.description}
                </p>
              </div>

              <div className="pt-2 border-t border-subtle">
                <span className="block text-xl sm:text-2xl font-extrabold text-secondary">
                  {reason.stat}
                </span>
                <span className="block text-[11px] font-semibold text-text-muted mt-0.5">
                  {reason.statLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
