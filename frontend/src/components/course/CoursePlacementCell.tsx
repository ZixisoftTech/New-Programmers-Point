'use client';

import React from 'react';
import Image from 'next/image';
import { PlacementRole } from '@/data/fullStackCourseData';

interface CoursePlacementCellProps {
  roles: PlacementRole[];
  hiringPartners?: { name: string; src?: string; logoUrl?: string; tier?: string }[];
  hiringPartnersHeading?: string;
  hiringPartnersTag?: string;
  onOpenEnquiryModal: (context?: string) => void;
}

export default function CoursePlacementCell({
  roles,
  hiringPartners,
  hiringPartnersHeading,
  hiringPartnersTag,
  onOpenEnquiryModal,
}: CoursePlacementCellProps) {
  const defaultHiringLogos: { name: string; src?: string; logoUrl?: string; tier?: string }[] = [
    { name: 'Cognizant', src: '/images/logos/cognizant.png' },
    { name: 'TCS', src: '/images/logos/tcs.png' },
    { name: 'Infosys', src: '/images/logos/infosys.png' },
    { name: 'Tech Mahindra', src: '/images/logos/tech_mahindra.png' },
    { name: 'Wipro', src: '/images/logos/wipro.png' },
    { name: 'HCL', src: '/images/logos/hcl.png' },
    { name: 'Mindtree', src: '/images/logos/mindtree.png' },
    { name: 'L&T Infotech', src: '/images/logos/lt_infotech.png' },
    { name: 'Deloitte', src: '/images/logos/deloitte.png' },
    { name: 'IBM', src: '/images/logos/ibm.png' },
  ];

  const partnersToRender = (hiringPartners && hiringPartners.length > 0)
    ? hiringPartners
    : defaultHiringLogos;

  const tag = hiringPartnersTag || 'HIRING ECOSYSTEM';
  const heading = hiringPartnersHeading || '350+ Top IT Companies Actively Recruit Our Graduates';

  return (
    <section className="w-full py-6 sm:py-8 lg:py-10 bg-surface-white border-b border-subtle">
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-4 sm:space-y-5">
        {/* Section Header */}
        <div className="max-w-3xl space-y-1">
          <span className="text-xs font-bold text-accent-green uppercase tracking-wider flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px]">work</span>
            CAREER ROI &amp; HIRING PIPELINE
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">
            Career Opportunities &amp; Dedicated Placement Cell
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-normal">
            From full-stack development to cloud engineering, our alumni thrive across leading tech startups, IT
            services giants, and tier-1 product MNCs.
          </p>
        </div>

        {/* 4 Career Role Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {roles.map((role, idx) => (
            <div
              key={idx}
              className="p-3 sm:p-3.5 rounded-xl bg-surface border border-subtle shadow-2xs hover:shadow-sm transition-shadow flex flex-col justify-between"
            >
              <div className="w-8 h-8 rounded-lg bg-surface-white border border-subtle flex items-center justify-center text-primary mb-2 shadow-2xs">
                <span className="material-symbols-outlined text-[18px]">{role.icon}</span>
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-primary">
                  {role.title}
                </h3>
                <span className="block text-base sm:text-lg font-extrabold text-secondary mt-0.5">
                  {role.salaryRange}
                </span>
                <span className="block text-[10px] text-text-muted mt-0.5">
                  Annual Compensation Target
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Corporate Recruitment Partners Strip */}
        <div className="p-3 sm:p-4 rounded-xl bg-surface border border-subtle space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
            <div>
              <span className="text-[10px] font-bold text-text-muted uppercase">
                {tag}
              </span>
              <h3 className="text-xs sm:text-sm font-bold text-primary">
                {heading}
              </h3>
            </div>
            <button
              onClick={() => onOpenEnquiryModal('Placement Partner Network')}
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-secondary self-start sm:self-auto"
            >
              View Full Hiring Partner Directory &rarr;
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
            {partnersToRender.map((logo, lIdx) => {
              const imgSrc = logo.src || logo.logoUrl;
              return (
                <div
                  key={lIdx}
                  className="h-11 p-1.5 rounded-lg bg-surface-white border border-subtle shadow-2xs flex items-center justify-center grayscale hover:grayscale-0 transition-all"
                  title={logo.name}
                >
                  {imgSrc ? (
                    <div className="relative w-24 h-6">
                      <Image
                        src={imgSrc}
                        alt={logo.name || 'Hiring Partner'}
                        fill
                        className="object-contain"
                        sizes="96px"
                      />
                    </div>
                  ) : (
                    <span className="text-xs font-bold text-primary tracking-wide truncate max-w-[120px]">
                      {logo.name}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
