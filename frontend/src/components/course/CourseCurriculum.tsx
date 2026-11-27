'use client';

import React, { useState } from 'react';
import { CurriculumModule } from '@/data/fullStackCourseData';

interface CourseCurriculumProps {
  curriculum: CurriculumModule[];
  onOpenEnquiryModal: (context?: string, extra?: any) => void;
}

export default function CourseCurriculum({ curriculum, onOpenEnquiryModal }: CourseCurriculumProps) {
  // State for opened modules: by default open module 1
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({
    '01': true,
  });

  const toggleModule = (modNum: string) => {
    setOpenModules((prev) => ({
      ...prev,
      [modNum]: !prev[modNum],
    }));
  };

  const handleExpandAll = () => {
    const allOpen: Record<string, boolean> = {};
    curriculum.forEach((m) => {
      allOpen[m.moduleNumber] = true;
    });
    setOpenModules(allOpen);
  };

  const handleCollapseAll = () => {
    setOpenModules({});
  };

  const isAllExpanded = curriculum.every((m) => openModules[m.moduleNumber]);

  return (
    <section id="curriculum" className="w-full py-6 sm:py-8 lg:py-10 bg-surface-white border-b border-subtle">
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-4 sm:space-y-5">
        {/* Section Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="max-w-3xl space-y-1">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider">
              FULL STACK MASTERS PROGRAM DETAILED SYLLABUS (2025 EDITION)
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">
              Comprehensive 8-Module Syllabus
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-normal">
              320+ total training hours with 70% dedicated hands-on coding, live code reviews, and enterprise
              architecture capstone defences.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
            <button
              onClick={isAllExpanded ? handleCollapseAll : handleExpandAll}
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-primary bg-surface border border-subtle hover:bg-surface-container transition-colors"
            >
              {isAllExpanded ? 'Collapse All' : 'Expand All'}
            </button>
            <button
              type="button"
              onClick={() => onOpenEnquiryModal('Curriculum Download PDF', {
                intention: 'syllabus',
                title: 'Download Full Curriculum & Syllabus (PDF)',
                subtitle: 'Fill in your details below to instantly download the detailed curriculum breakdown.',
                buttonText: 'Download Syllabus Now',
              })}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-primary text-on-primary hover:bg-primary-container transition-colors shadow-2xs cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">download</span>
              Download PDF
            </button>
          </div>
        </div>

        {/* 8 Expandable Modules Accordion */}
        <div className="space-y-2.5">
          {curriculum.map((mod) => {
            const isOpen = !!openModules[mod.moduleNumber];
            return (
              <div
                key={mod.moduleNumber}
                className="rounded-xl border border-subtle bg-surface-white overflow-hidden shadow-2xs hover:border-primary/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.moduleNumber)}
                  className="w-full p-3 sm:p-3.5 flex items-center justify-between gap-3 text-left bg-surface-white hover:bg-surface-container-low/40 transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-lg bg-primary-container text-on-primary font-bold text-xs flex items-center justify-center shrink-0">
                      {mod.moduleNumber}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-primary truncate sm:text-clip leading-snug">
                        <span className="md:hidden">{mod.shortTitle}</span>
                        <span className="hidden md:inline">{mod.title}</span>
                      </h3>
                      <span className="block text-[11px] text-text-muted mt-0.5 truncate leading-tight">
                        {mod.duration}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`material-symbols-outlined text-text-muted transition-transform duration-200 shrink-0 text-[20px] ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>

                {isOpen && (
                  <div className="px-3.5 sm:px-5 pb-4 pt-1.5 border-t border-subtle bg-surface-white space-y-3 animate-in fade-in duration-200">
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {mod.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {/* Core Technical Syllabus */}
                      <div className="p-3 rounded-lg bg-surface border border-subtle space-y-1.5">
                        <h4 className="text-xs font-bold text-primary flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[16px]">menu_book</span>
                          Core Technical Syllabus
                        </h4>
                        <ul className="space-y-1 text-xs">
                          {mod.coreSyllabus.map((item, iIdx) => (
                            <li key={iIdx} className="flex items-start gap-1.5 text-on-surface">
                              <span className="material-symbols-outlined text-accent-green text-[15px] shrink-0 mt-0.5">
                                check_circle
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Hands-on Lab Assignments */}
                      <div className="p-3 rounded-lg bg-surface border border-subtle space-y-1.5">
                        <h4 className="text-xs font-bold text-secondary flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[16px]">terminal</span>
                          Hands-on Lab Assignments
                        </h4>
                        <ul className="space-y-1 text-xs">
                          {mod.handsOnLab.map((item, iIdx) => (
                            <li key={iIdx} className="flex items-start gap-1.5 text-on-surface">
                              <span className="material-symbols-outlined text-secondary text-[15px] shrink-0 mt-0.5">
                                play_arrow
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Tools Used Tags */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-subtle">
                      <span className="text-[11px] font-bold text-text-muted">Tools Used:</span>
                      {mod.toolsUsed.map((tool, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-md bg-surface-container text-primary font-semibold text-[11px]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Curriculum CTA */}
        <div className="pt-2 text-center">
          <button
            onClick={() => onOpenEnquiryModal('Full Curriculum Consultation')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-surface-container text-primary hover:bg-primary-container hover:text-on-primary transition-colors border border-subtle"
          >
            <span className="material-symbols-outlined text-[16px]">support_agent</span>
            Want detailed day-by-day lesson breakdown? Speak with Curriculum Dean &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
