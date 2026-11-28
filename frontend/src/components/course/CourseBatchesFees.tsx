'use client';

import React, { useState } from 'react';
import { CourseBatchData } from '@/data/fullStackCourseData';

interface CourseBatchesFeesProps {
  batches: CourseBatchData[];
  feesAndEmi: {
    baseFee: number;
    discountedFee: number;
    discountPercent: number;
    emiTenures: { months: number; monthlyAmount: string; label: string; isDefault?: boolean }[];
    paymentPlans: { title: string; desc: string; badge?: string }[];
  };
  onOpenEnquiryModal: (context?: string) => void;
}

export default function CourseBatchesFees({
  batches,
  feesAndEmi,
  onOpenEnquiryModal,
}: CourseBatchesFeesProps) {
  const [selectedMonths, setSelectedMonths] = useState<number>(9);

  const fallbackTenures = [
    { months: 3, monthlyAmount: '₹11,999', label: '3 Mo' },
    { months: 6, monthlyAmount: '₹5,999', label: '6 Mo' },
    { months: 9, monthlyAmount: '₹3,999', label: '9 Mo', isDefault: true },
    { months: 12, monthlyAmount: '₹3,199', label: '12 Mo' },
  ];

  const tenures =
    feesAndEmi?.emiTenures && feesAndEmi.emiTenures.length > 0
      ? feesAndEmi.emiTenures
      : fallbackTenures;

  const selectedTenure =
    tenures.find((t) => t.months === selectedMonths) || tenures[0] || fallbackTenures[0];

  const handleWhatsAppInstant = () => {
    const text = encodeURIComponent(
      'Hi Programmers Point Team, please share the 2025 Syllabus PDF, fee breakdown, and EMI options for Full Stack Web Development.'
    );
    window.open(`https://wa.me/919340785115?text=${text}`, '_blank');
  };

  return (
    <section id="batches-fees" className="w-full py-6 sm:py-8 lg:py-10 bg-surface-white border-b border-subtle">
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-4 sm:space-y-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="max-w-3xl space-y-1">
            <span className="text-xs font-bold text-brand-red uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-red animate-ping" />
              Admissions Closing Soon • High Urgency
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">
              Upcoming Batch Schedule &amp; Reserve Your Spot
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-normal">
              Strict cohort limit of 25 learners per classroom batch for dedicated 1-on-1 lab guidance. Lock your
              seat online with a token amount or claim a 100% Free 2-Day Demo Pass.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-accent-green/10 text-accent-green border border-accent-green/20 self-start md:self-auto shrink-0">
            <span className="material-symbols-outlined text-[15px]">verified</span>
            ISO 9001:2015 Verified Curriculum
          </span>
        </div>

        {/* Real Batch Cards Grid or Enquiry Fallback */}
        {batches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
            {batches.map((batch, idx) => (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-xl bg-surface border border-subtle shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-primary text-white">
                      {batch.type}
                    </span>
                    {batch.seatsStatus && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${batch.seatsColor || ''}`}>
                        {batch.seatsStatus}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-primary">
                      {batch.campus}
                    </h3>
                    <p className="text-xs text-text-muted mt-0.5 leading-snug">
                      {batch.location}
                    </p>
                  </div>

                  <div className="space-y-1 pt-1.5 border-t border-subtle text-xs">
                    {batch.startDate && (
                      <div className="flex items-center gap-1.5 text-on-surface">
                        <span className="material-symbols-outlined text-primary text-[16px]">calendar_today</span>
                        <span className="font-semibold">{batch.startDate}</span>
                      </div>
                    )}
                    {batch.timing && (
                      <div className="flex items-center gap-1.5 text-on-surface">
                        <span className="material-symbols-outlined text-primary text-[16px]">schedule</span>
                        <span>{batch.timing}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 text-on-surface">
                      <span className="material-symbols-outlined text-primary text-[16px]">terminal</span>
                      <span>{batch.tag}</span>
                    </div>
                  </div>

                  {batch.note && (
                    <div className="p-2 rounded-lg bg-surface-white border border-subtle text-[11px] font-semibold text-secondary">
                      💡 {batch.note}
                    </div>
                  )}
                </div>

                <div className="pt-2.5 mt-2.5 border-t border-subtle flex items-center justify-between gap-2">
                  <button
                    onClick={() => onOpenEnquiryModal(`Batch: ${batch.campus}`)}
                    className="w-full py-2 rounded-lg text-xs font-bold bg-primary text-on-primary hover:bg-primary-container transition-colors shadow-2xs text-center"
                  >
                    {batch.reserveFee ? `Reserve Seat @ ${batch.reserveFee}` : 'Request Batch Details & Demo'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-5 sm:p-6 rounded-xl bg-surface border border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-bold text-primary">
                Next Cohort Schedule Available on Request
              </h3>
              <p className="text-xs sm:text-sm text-text-muted max-w-2xl">
                Connect with our admissions team to receive verified upcoming batch dates, timings, and a complimentary demo session tailored to your availability.
              </p>
            </div>
            <button
              onClick={() => onOpenEnquiryModal('Request Upcoming Batch Schedule')}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-primary text-white hover:bg-primary-container transition shadow-2xs shrink-0"
            >
              Get Upcoming Batch Schedule →
            </button>
          </div>
        )}

        {/* Instant WhatsApp Placement & Syllabus Report Trigger */}
        <div className="p-3 sm:p-4 rounded-xl bg-accent-green/5 border border-accent-green/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-lg bg-accent-green text-white flex items-center justify-center shrink-0 shadow-xs">
              <span className="material-symbols-outlined text-[20px]">chat</span>
            </span>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-primary">
                Get Syllabus PDF &amp; 2024-25 Placement Report on WhatsApp
              </h3>
              <p className="text-[11px] text-text-muted mt-0.5">
                Instant delivery to your WhatsApp in 30 seconds. No waiting for callback.
              </p>
            </div>
          </div>
          <button
            onClick={handleWhatsAppInstant}
            className="w-full sm:w-auto px-4 py-2 rounded-lg text-xs font-bold bg-accent-green text-white hover:bg-accent-green/90 transition-colors shadow-xs shrink-0 flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">send</span>
            WhatsApp Me PDF Now
          </button>
        </div>

        {/* Interactive Course Fee & EMI Calculator */}
        <div className="rounded-xl bg-surface border border-subtle p-3.5 sm:p-5 space-y-3">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Left Calculator Controls */}
            <div className="lg:col-span-6 space-y-2">
              <span className="text-xs font-bold text-secondary uppercase tracking-wider">
                TRANSPARENT PRICING &amp; ZERO-COST FINANCING
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-primary">
                Interactive Course Fee &amp; EMI Calculator
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Calculate your flexible zero-cost monthly installments with partner NBFCs. Merit scholarships up to
                15% applied automatically for eligible candidates.
              </p>

              {/* Select Tenure Chips */}
              <div className="pt-1 space-y-1.5">
                <span className="block text-xs font-bold text-on-surface">
                  Select Repayment Tenure:
                </span>
                <div id="tenureChips" className="inline-flex p-0.5 bg-surface-white rounded-lg border border-subtle gap-1">
                  {tenures.map((t) => {
                    const isSelected = selectedMonths === t.months;
                    return (
                      <button
                        key={t.months}
                        type="button"
                        onClick={() => setSelectedMonths(t.months)}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                          isSelected
                            ? 'bg-primary-container text-on-primary shadow-2xs'
                            : 'bg-surface-container text-primary hover:bg-primary-container/20'
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Result Card */}
            <div className="lg:col-span-6 bg-surface-white rounded-xl p-3.5 sm:p-4 border border-subtle shadow-sm space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-subtle">
                <div>
                  <span className="text-xs text-text-muted">Monthly EMI starting at</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span id="emiDisplay" className="text-2xl sm:text-3xl font-extrabold text-primary">
                      {selectedTenure.monthlyAmount}
                    </span>
                    <span className="text-xs text-text-muted">/ month</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-accent-green/10 text-accent-green">
                    0% Interest • Zero Downpayment
                  </span>
                  <span className="block text-[11px] text-text-muted mt-0.5">
                    Instant approval via Aadhaar
                  </span>
                </div>
              </div>

              {/* Fee Breakdown */}
              <div className="space-y-1 text-xs pt-1">
                <div className="flex justify-between text-text-muted">
                  <span>Regular Master Diploma Fee:</span>
                  <span className="line-through">₹{feesAndEmi.baseFee.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-accent-green font-semibold">
                  <span>Early Bird Scholarship (15% Off):</span>
                  <span>- ₹{(feesAndEmi.baseFee - feesAndEmi.discountedFee).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between font-bold text-primary text-xs sm:text-sm pt-1 border-t border-subtle">
                  <span>Effective Course Fee:</span>
                  <span>₹{feesAndEmi.discountedFee.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenEnquiryModal(`EMI Plan: ${selectedTenure.label} (${selectedTenure.monthlyAmount}/mo)`)}
                  className="w-full py-2.5 rounded-xl font-label-md text-label-md font-bold bg-primary text-on-primary hover:bg-primary-container transition-colors shadow-sm text-center"
                >
                  Apply For 0% EMI
                </button>
                <button
                  type="button"
                  onClick={() => onOpenEnquiryModal('Scholarship Test Registration')}
                  className="w-full py-2.5 rounded-xl font-label-md text-label-md font-bold bg-surface-container text-primary hover:bg-surface-container-high transition-colors text-center border border-subtle"
                >
                  Scholarship Test
                </button>
              </div>
            </div>
          </div>

          {/* 3 Flexible Payment Options Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-space-md border-t border-subtle">
            {feesAndEmi.paymentPlans.map((plan, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-surface-white border border-subtle shadow-xs space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-label-md text-label-md font-bold text-primary">
                    {plan.title}
                  </h4>
                  {plan.badge && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-secondary/10 text-secondary">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <p className="font-body-sm text-[12px] text-text-muted leading-relaxed">
                  {plan.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
