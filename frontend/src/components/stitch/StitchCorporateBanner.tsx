'use client';

import React from 'react';

export default function StitchCorporateBanner() {
  const openEnquiry = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-lead-modal', {
          detail: {
            title: 'Corporate & College Bootcamp Enquiry',
            course: 'Corporate / College Training',
            intention: 'corporate',
          },
        })
      );
    }
  };

  return (
    <section className="py-6 sm:py-8 bg-surface-white border-y border-subtle" id="corporate-training">
      <div className="max-w-[1240px] mx-auto px-gutter">
        <div className="bg-primary rounded-2xl p-4 sm:p-5 lg:p-6 text-on-primary flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 shadow-md">
          <div className="space-y-1 max-w-2xl text-center lg:text-left">
            <span className="font-label-badge text-[11px] uppercase tracking-wider text-amber-300 font-bold">
              B2B &amp; CAMPUS COLLABORATION
            </span>
            <h3 className="font-headline-lg text-lg sm:text-xl lg:text-2xl text-white font-bold">
              Looking for Corporate Training or College Bootcamps?
            </h3>
            <p className="font-body-md text-xs sm:text-sm text-slate-200 leading-relaxed">
              We deliver bespoke technical bootcamps for engineering faculties, university departments (SGSITS, DAVV, IET, Medicaps), and corporate engineering teams in Madhya Pradesh.
            </p>
          </div>

          <button
            type="button"
            onClick={openEnquiry}
            className="px-4 py-2.5 rounded-xl bg-brand-red text-white font-label-lg text-xs sm:text-sm font-bold hover:brightness-110 transition-all shadow-md shrink-0 cursor-pointer"
          >
            Enquire for Corporate Training
          </button>
        </div>
      </div>
    </section>
  );
}
