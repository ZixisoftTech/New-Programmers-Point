'use client';

import React from 'react';

export default function StitchBatchSchedule() {
  const batches = [
    {
      course: 'Python Full Stack with AI',
      timing: 'Mon - Fri • 8:00 AM - 10:00 AM',
      seats: '4 Seats Left',
      seatBadgeColor: 'text-brand-red bg-rose-50 border-rose-200',
    },
    {
      course: 'AI & Data Science Master',
      timing: 'Mon - Fri • 5:30 PM - 7:30 PM',
      seats: '6 Seats Left',
      seatBadgeColor: 'text-brand-red bg-rose-50 border-rose-200',
    },
    {
      course: 'Data Analytics & Power BI',
      timing: 'Sat & Sun • 10:00 AM - 2:00 PM',
      seats: 'Filling Fast',
      seatBadgeColor: 'text-accent-green bg-emerald-50 border-emerald-200',
    },
    {
      course: 'Full Stack MERN Development',
      timing: 'Mon - Fri • 11:00 AM - 1:00 PM',
      seats: '3 Seats Left',
      seatBadgeColor: 'text-brand-red bg-rose-50 border-rose-200',
    },
  ];

  const openEnquiry = (title = 'Fee Structure & Batch Schedule') => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-lead-modal', {
          detail: {
            title,
            course: 'Batch Reservation & Fees',
            intention: 'fees',
          },
        })
      );
    }
  };

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-surface-white border-y border-subtle" id="fees-batches">
      <div className="max-w-[1240px] mx-auto px-gutter">
        <div className="bg-surface-container rounded-2xl p-3.5 sm:p-5 lg:p-6 shadow-md border border-subtle">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
            {/* Left Column: Transparent Value */}
            <div className="lg:col-span-7 space-y-3">
              <div>
                <span className="font-label-badge text-[11px] uppercase tracking-wider text-brand-red font-bold">
                  TRANSPARENT VALUE
                </span>
                <h2 className="font-headline-lg text-xl sm:text-2xl lg:text-3xl text-primary font-bold mt-0.5">
                  Get Course Fees, Duration &amp; Upcoming Batch Details
                </h2>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">
                  We believe in complete transparency. We offer flexible installment plans, zero-cost EMI assistance, and scholarship tests for deserving engineering students in Madhya Pradesh.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                <div className="p-3 sm:p-3.5 rounded-xl bg-surface-white shadow-2xs border border-subtle space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px]">payments</span>
                    <span className="font-label-md text-xs sm:text-sm text-primary font-bold">Flexible Installments</span>
                  </div>
                  <p className="font-body-sm text-[11px] sm:text-xs text-text-muted leading-relaxed">
                    Pay course fees in 3 to 4 easy milestones linked to your curriculum progress and practical lab evaluations.
                  </p>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl bg-surface-white shadow-2xs border border-subtle space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px]">credit_card</span>
                    <span className="font-label-md text-xs sm:text-sm text-primary font-bold">Zero-Cost EMI</span>
                  </div>
                  <p className="font-body-sm text-[11px] sm:text-xs text-text-muted leading-relaxed">
                    Monthly payment plans starting at ₹3,500/month through verified banking partners with zero interest.
                  </p>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl bg-surface-white shadow-2xs border border-subtle space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-red text-[18px]">military_tech</span>
                    <span className="font-label-md text-xs sm:text-sm text-primary font-bold">Merit Scholarships</span>
                  </div>
                  <p className="font-body-sm text-[11px] sm:text-xs text-text-muted leading-relaxed">
                    Up to 25% fee waiver for top scorers in our technical aptitude screening test conducted weekly at Indore campuses.
                  </p>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl bg-surface-white shadow-2xs border border-subtle space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-green text-[18px]">verified_user</span>
                    <span className="font-label-md text-sm text-primary font-bold">Transparent Refund</span>
                  </div>
                  <p className="font-body-sm text-xs text-text-muted leading-relaxed">
                    Attend the first 3 sessions risk-free. 100% money-back guarantee within the first 7 days if not satisfied.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Upcoming Batch Schedule */}
            <div className="lg:col-span-5 bg-surface-white p-space-md sm:p-space-lg rounded-xl shadow-md border border-subtle space-y-space-md" id="batch-schedule">
              <div>
                <span className="font-label-badge text-xs uppercase tracking-wider text-primary font-bold">
                  FAST-FILLING COHORTS
                </span>
                <h3 className="font-headline-sm text-lg sm:text-headline-sm text-primary font-bold mt-1">
                  Upcoming Batch Schedule
                </h3>
                <p className="font-body-sm text-xs text-text-muted mt-1">
                  Admissions open for next week&apos;s morning and evening batches in Bhawarkua &amp; Vijay Nagar.
                </p>
              </div>

              <div className="space-y-space-xs font-body-sm text-sm">
                {batches.map((b, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low border border-subtle/80"
                  >
                    <div>
                      <span className="font-semibold text-on-surface text-sm block">{b.course}</span>
                      <div className="text-text-muted text-xs flex items-center gap-1 mt-0.5">
                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                        <span>{b.timing}</span>
                      </div>
                    </div>
                    <span
                      className={`font-label-badge text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border ${b.seatBadgeColor}`}
                    >
                      {b.seats}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-space-xs space-y-2">
                <button
                  type="button"
                  onClick={() => openEnquiry('Request Batch Schedule & Fees PDF')}
                  className="w-full py-3 rounded-lg bg-primary-container text-on-primary font-label-lg text-sm font-bold hover:bg-secondary transition-all shadow-md cursor-pointer"
                >
                  Request Batch Schedule &amp; Fees PDF
                </button>
                <button
                  type="button"
                  onClick={() => openEnquiry('Check Scholarship Eligibility')}
                  className="w-full py-2.5 rounded-lg text-brand-red font-label-md text-xs font-bold hover:bg-surface-container-low transition-all text-center block cursor-pointer"
                >
                  Check Scholarship Eligibility →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
