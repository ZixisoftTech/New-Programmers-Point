'use client';

import React from 'react';
import { TechCategory } from '@/data/fullStackCourseData';

interface CourseTechnologiesProps {
  technologies: TechCategory[];
}

export default function CourseTechnologies({ technologies }: CourseTechnologiesProps) {
  return (
    <section id="skills" className="w-full py-6 sm:py-8 lg:py-10 bg-surface border-b border-subtle">
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-4 sm:space-y-5">
        {/* Section Header */}
        <div className="max-w-3xl space-y-1">
          <span className="text-xs font-bold text-secondary uppercase tracking-wider">
            MODERN ENGINEERING TOOLKIT
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">
            Technologies &amp; Frameworks You Will Master
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-normal">
            Curated directly against technical screening benchmarks of tier-1 tech firms and fast-growing Indian software startups.
          </p>
        </div>

        {/* 6 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {technologies.map((cat, idx) => (
            <div
              key={idx}
              className="p-3.5 sm:p-4 rounded-xl bg-surface-white border border-subtle shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[18px]">{cat.icon}</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-primary">
                    {cat.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface border border-subtle text-xs font-semibold text-on-surface hover:border-primary transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
