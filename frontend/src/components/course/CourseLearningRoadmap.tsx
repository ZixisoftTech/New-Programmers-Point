'use client';

import React from 'react';
import { RoadmapStage, RoadmapHeader } from '@/data/fullStackCourseData';

interface CourseLearningRoadmapProps {
  roadmap: RoadmapStage[];
  header?: RoadmapHeader;
}

export default function CourseLearningRoadmap({ roadmap, header }: CourseLearningRoadmapProps) {
  const tag = header?.tag || 'STEP-BY-STEP TRANSFORMATION';
  const title = header?.title || 'Full Stack Master Program Learning Roadmap & Career Flow';
  const description = header?.description || 'From fundamental computer science logic to production cloud architectures and GenAI workflow deployment.';

  return (
    <section id="learning-flow" className="w-full py-6 sm:py-8 lg:py-10 bg-surface-white border-b border-subtle">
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

        {/* 6-Stage Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {roadmap.map((stage, idx) => (
            <div
              key={idx}
              className="relative p-3.5 sm:p-4 rounded-xl bg-surface border border-subtle shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-primary text-on-primary font-bold text-xs flex items-center justify-center shrink-0">
                    {stage.step}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-secondary/10 text-secondary">
                    {stage.duration}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                    {stage.stageName}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-primary mt-0.5">
                    {stage.title}
                  </h3>
                </div>

                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {stage.description}
                </p>
              </div>

              <div className="pt-2 mt-2 border-t border-subtle flex flex-wrap gap-1">
                {stage.skills.map((sk, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2 py-0.5 rounded-md bg-surface-white border border-subtle text-[10px] font-semibold text-primary"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
