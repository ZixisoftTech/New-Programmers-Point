'use client';

import React, { useState } from 'react';
import { FAQItem } from '@/data/fullStackCourseData';

interface CourseFAQProps {
  faqs: FAQItem[];
  onOpenEnquiryModal: (context?: string) => void;
}

export default function CourseFAQ({ faqs, onOpenEnquiryModal }: CourseFAQProps) {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({
    0: true,
  });

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  // Schema.org FAQPage Structured Data
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <section id="faqs" className="w-full py-6 sm:py-8 lg:py-10 bg-surface border-b border-subtle">
      {/* Schema.org FAQPage Microdata */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-4 sm:space-y-5">
        {/* Section Header */}
        <div className="max-w-3xl space-y-1">
          <span className="text-xs font-bold text-secondary uppercase tracking-wider">
            CLEAR ANSWERS
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-normal">
            Everything you need to know about admissions, fees, coding lab infrastructure, and placement support.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="max-w-4xl space-y-2">
          {faqs.map((faq, idx) => {
            const isOpen = !!openIndices[idx];
            return (
              <div
                key={idx}
                className="rounded-xl border border-subtle bg-surface-white overflow-hidden shadow-2xs hover:border-primary/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  className="w-full p-3 sm:p-3.5 flex items-center justify-between gap-3 text-left bg-surface-white hover:bg-surface-container-low/40 transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[16px]">help</span>
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-primary">
                      <span className="md:hidden">{faq.shortQuestion || faq.question}</span>
                      <span className="hidden md:inline">{faq.question}</span>
                    </h3>
                  </div>

                  <span
                    className={`material-symbols-outlined text-text-muted transition-transform duration-200 shrink-0 text-[18px] ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>

                {isOpen && (
                  <div className="px-3.5 sm:px-5 pb-3.5 pt-1 border-t border-subtle bg-surface-white text-xs text-on-surface-variant leading-relaxed animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions CTA */}
        <div className="p-3 sm:p-4 rounded-xl bg-surface-white border border-subtle max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-primary">
              Have specific questions about batches or eligibility?
            </h4>
            <p className="text-[11px] text-text-muted mt-0.5">
              Talk directly to our senior admissions mentor in Indore.
            </p>
          </div>
          <button
            onClick={() => onOpenEnquiryModal('FAQ Custom Question')}
            className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold bg-primary text-on-primary hover:bg-primary-container transition-colors shadow-2xs shrink-0"
          >
            Speak to a Counsellor
          </button>
        </div>
      </div>
    </section>
  );
}
