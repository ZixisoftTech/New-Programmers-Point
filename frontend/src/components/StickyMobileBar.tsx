'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

export default function StickyMobileBar() {
  const pathname = usePathname();

  // On course detail pages, CourseStickyMobileBar is used instead
  if (pathname && pathname.startsWith('/courses/')) {
    return null;
  }

  const openModal = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-lead-modal', {
          detail: {
            title: 'Book Free Demo Pass',
            course: 'Full Stack Web Development Master',
            intention: 'demo',
          },
        })
      );
    }
  };

  return (
    <nav
      aria-label="Mobile quick actions"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 safe-bottom shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
    >
      <div className="h-14 px-3 flex items-center justify-between gap-2">
        {/* Call Button */}
        <a
          className="flex-1 h-10 flex items-center justify-center gap-1.5 rounded-xl bg-surface-container text-primary font-label-md text-xs font-bold hover:bg-surface-container-high transition-colors"
          href="tel:+919340785115"
        >
          <span className="material-symbols-outlined text-[17px]">call</span>
          <span>Call Now</span>
        </a>

        {/* WhatsApp Button */}
        <a
          className="flex-1 h-10 flex items-center justify-center gap-1.5 rounded-xl bg-emerald-50 text-accent-green border border-emerald-200 font-label-md text-xs font-bold hover:bg-emerald-100 transition-colors"
          href="https://wa.me/919340785115?text=Hello%20Programmers%20Point,%20please%20send%20me%20batch%20syllabus%20and%20fee%20details"
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="material-symbols-outlined text-[17px]">chat</span>
          <span>WhatsApp</span>
        </a>

        {/* Primary Demo Pass CTA */}
        <button
          type="button"
          onClick={openModal}
          className="flex-[1.25] h-10 flex items-center justify-center gap-1.5 rounded-xl bg-brand-red text-white font-label-md text-xs font-bold shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-[17px]">confirmation_number</span>
          <span>Book Free Demo</span>
        </button>
      </div>
    </nav>
  );
}
