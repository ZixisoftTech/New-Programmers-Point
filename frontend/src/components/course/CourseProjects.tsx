'use client';

import React from 'react';
import Image from 'next/image';
import { CapstoneProject } from '@/data/fullStackCourseData';

interface CourseProjectsProps {
  projects: CapstoneProject[];
  onOpenEnquiryModal: (context?: string) => void;
}

export default function CourseProjects({ projects, onOpenEnquiryModal }: CourseProjectsProps) {
  return (
    <section id="projects" className="w-full py-6 sm:py-8 lg:py-10 bg-surface border-b border-subtle">
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-4 sm:space-y-5">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="max-w-3xl space-y-1">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider">
              APPLIED ARCHITECTURES
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">
              Production-Grade Capstone Projects
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-normal">
              We do not build toy calculators or to-do apps. Every student graduates with production-deployable
              portfolios inspected by senior architects.
            </p>
          </div>

          <button
            onClick={() => onOpenEnquiryModal('Inspect GitHub Repositories')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-surface-white text-primary border border-subtle hover:bg-surface-container-low transition-colors shadow-2xs self-start md:self-auto shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">folder_code</span>
            View Complete GitHub Repositories
          </button>
        </div>

        {/* 4 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="group rounded-xl bg-surface-white border border-subtle shadow-2xs hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Visual Image Banner */}
                <div className="relative h-36 sm:h-40 w-full bg-surface-container-low overflow-hidden">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    loading="eager"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                  <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-surface-white/90 text-primary backdrop-blur-xs shadow-2xs">
                      {proj.category}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 right-2.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-primary-container text-white backdrop-blur-xs">
                      {proj.deploymentBadge}
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-3 sm:p-4 space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-primary leading-snug">
                    <span className="md:hidden">{proj.shortTitle || proj.title}</span>
                    <span className="hidden md:inline">{proj.title}</span>
                  </h3>

                  <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">
                    {proj.description}
                  </p>

                  {/* Architecture Highlights */}
                  <div className="space-y-1 pt-1">
                    <span className="block text-[10px] font-bold text-text-muted uppercase">
                      Architecture Highlights:
                    </span>
                    <ul className="space-y-0.5 text-xs text-on-surface">
                      {proj.architectureHighlights.slice(0, 2).map((hl, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-1">
                          <span className="material-symbols-outlined text-secondary text-[14px] shrink-0 mt-0.5">
                            arrow_right
                          </span>
                          <span className="truncate">{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {proj.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-1.5 py-0.5 rounded bg-surface text-primary border border-subtle text-[10px] font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-3 sm:px-4 py-2 bg-surface border-t border-subtle flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onOpenEnquiryModal(`Inspect Code: ${proj.title}`)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-secondary transition-colors"
                >
                  <span className="material-symbols-outlined text-[14px]">code</span>
                  Inspect Architecture &amp; Code
                </button>
                <button
                  type="button"
                  onClick={() => onOpenEnquiryModal(`Live Demo: ${proj.title}`)}
                  className="inline-flex items-center gap-0.5 text-xs font-bold text-secondary hover:text-primary transition-colors"
                >
                  Live Demo
                  <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
