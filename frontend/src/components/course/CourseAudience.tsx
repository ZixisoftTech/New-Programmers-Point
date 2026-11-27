'use client';

import React from 'react';
import { WhoShouldJoinItem, AudienceHeader } from '@/data/fullStackCourseData';

interface CourseAudienceProps {
  audience: WhoShouldJoinItem[];
  header?: AudienceHeader;
}

export default function CourseAudience({ audience, header }: CourseAudienceProps) {
  const tag = header?.tag || 'ELIGIBILITY & TARGET AUDIENCE';
  const title = header?.title || 'Who Should Join This Master Program?';
  const description = header?.description || 'Tailored learning tracks designed for students and working professionals aiming for guaranteed tech competency.';

  return (
    <section className="w-full py-6 sm:py-8 lg:py-10 bg-surface border-b border-subtle">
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

        {/* 4 Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {audience.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 sm:p-4 rounded-xl bg-surface-white border border-subtle shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between space-y-2.5"
            >
              <div className="space-y-1.5">
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shadow-2xs">
                  <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-primary">
                  {item.title}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-1.5 border-t border-subtle">
                <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-primary/10 text-primary">
                  {item.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
