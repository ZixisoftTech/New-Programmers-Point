'use client';

import React from 'react';

interface CourseStickyMobileBarProps {
  onOpenEnquiryModal: (context?: string, extra?: any) => void;
}

export default function CourseStickyMobileBar({ onOpenEnquiryModal }: CourseStickyMobileBarProps) {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-white/95 backdrop-blur-md border-t border-subtle px-3 py-2 shadow-2xl safe-area-bottom">
      <div className="flex items-center gap-2 max-w-md mx-auto">
        {/* Call Us */}
        <a
          href="tel:+919340785115"
          className="flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-surface-container text-primary hover:bg-surface-container-high transition-colors"
          aria-label="Call Programmers Point Admissions"
        >
          <span className="material-symbols-outlined text-[20px]">call</span>
          <span className="text-[11px] font-bold mt-0.5">Call Us</span>
        </a>

        {/* Syllabus Download */}
        <button
          type="button"
          onClick={() => onOpenEnquiryModal('Mobile Sticky Syllabus', {
            intention: 'syllabus',
            title: 'Download Course Syllabus (PDF)',
            subtitle: 'Fill in your details to download the official curriculum PDF.',
            buttonText: 'Download Syllabus Now',
          })}
          className="flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-accent-green/10 text-accent-green hover:bg-accent-green/20 transition-colors border border-accent-green/20 cursor-pointer"
          aria-label="Download Full Stack Syllabus"
        >
          <span className="material-symbols-outlined text-[20px]">download</span>
          <span className="text-[11px] font-bold mt-0.5">Syllabus</span>
        </button>

        {/* Primary Reserve Seat Button */}
        <button
          onClick={() => onOpenEnquiryModal('Mobile Sticky Reserve Free Demo')}
          className="flex-[2] py-2.5 px-3 rounded-xl bg-brand-red text-white hover:bg-brand-red/90 transition-all font-label-md text-label-md font-bold shadow-md flex flex-col items-center justify-center text-center"
        >
          <span className="leading-tight uppercase tracking-wide text-[12px] font-extrabold">RESERVE SEAT</span>
          <span className="text-[10px] opacity-90 leading-tight">Free Demo Pass</span>
        </button>
      </div>
    </div>
  );
}
