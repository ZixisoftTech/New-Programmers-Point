'use client';

import React from 'react';
import { PedagogyStage } from '@/data/fullStackCourseData';

interface CoursePedagogyProps {
  pedagogy: PedagogyStage[];
}

export default function CoursePedagogy({ pedagogy }: CoursePedagogyProps) {
  return (
    <section className="w-full py-6 sm:py-8 lg:py-10 bg-surface-white border-b border-subtle">
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-4 sm:space-y-5">
        {/* Section Header */}
        <div className="max-w-3xl space-y-1">
          <span className="text-xs font-bold text-secondary uppercase tracking-wider">
            PEDAGOGICAL EXCELLENCE
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">
            Our 4-Stage Training Methodology
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-normal">
            A high-intensity framework engineered to transform complete beginners into confident corporate software engineers.
          </p>
        </div>

        {/* 4 Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {pedagogy.map((stage, idx) => (
            <div
              key={idx}
              className="p-3.5 sm:p-4 rounded-xl bg-surface border border-subtle shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between space-y-2.5"
            >
              <div className="space-y-1.5">
                <span className="w-8 h-8 rounded-lg bg-primary text-on-primary font-bold text-xs flex items-center justify-center">
                  {stage.number}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-primary">
                  {stage.name}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {stage.description}
                </p>
              </div>

              <div className="pt-1.5 border-t border-subtle">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-secondary">
                  <span className="material-symbols-outlined text-[14px]">verified</span>
                  {stage.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
