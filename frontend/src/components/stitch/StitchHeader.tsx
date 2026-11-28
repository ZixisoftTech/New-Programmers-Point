'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function StitchHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [coursesDropdownOpen, setCoursesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openEnquiry = (courseName = 'General Tech Counselling', detailType = 'Course Enquiry') => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-lead-modal', {
          detail: {
            title: `${detailType}: ${courseName}`,
            course: courseName,
            intention: 'counselling',
          },
        })
      );
    }
  };

  return (
    <>
      {/* ================= DESKTOP HEADER (Fixed on lg+) ================= */}
      <header className="fixed top-0 left-0 w-full z-50 shadow-[0_1px_8px_rgba(0,0,0,0.04)] hidden lg:block transition-all">
        {/* Urgent Announcement Bar */}
        <div className="bg-brand-red text-on-error py-space-xs px-gutter">
          <div className="max-w-[1240px] mx-auto flex items-center justify-between font-label-md text-label-md">
            <div className="flex items-center gap-space-sm mx-auto sm:mx-0 text-center sm:text-left">
              <span className="material-symbols-outlined text-[16px]">campaign</span>
              <span>
                New Batches Starting This Monday in Indore &amp; Live Online! Flat 15% Early Bird Scholarship • Call +91 93407 85115
              </span>
            </div>
            <button
              onClick={() => openEnquiry('Early Bird Scholarship', 'Apply Coupon')}
              className="hidden sm:inline-flex items-center gap-space-xs font-label-badge text-label-badge uppercase tracking-wider bg-surface-white/20 px-space-sm py-0.5 rounded-full hover:bg-surface-white hover:text-brand-red transition-all cursor-pointer"
            >
              Apply Coupon
            </button>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="bg-surface-white/95 backdrop-blur-md border-b border-subtle">
          <div className="h-20 max-w-[1240px] mx-auto px-gutter flex items-center justify-between gap-space-md">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-space-sm shrink-0">
              <Image
                src="/images/stitch/img_bd96b1e701f5.jpg"
                alt="Programmers Point Logo - Earning Trust In Education"
                width={200}
                height={40}
                priority
                className="h-10 w-auto object-contain"
              />
            </Link>

            {/* Navigation Links */}
            <nav className="flex items-center gap-space-md font-label-lg text-label-lg text-on-surface">
              <Link
                href="/"
                className="transition-colors py-space-xs text-primary font-bold"
                aria-current="page"
              >
                Home
              </Link>

              {/* Courses Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setCoursesDropdownOpen(true)}
                onMouseLeave={() => setCoursesDropdownOpen(false)}
              >
                <a
                  href="#popular-courses"
                  className="text-on-surface-variant hover:text-on-surface transition-colors py-space-xs flex items-center gap-1 font-medium"
                >
                  <span>Courses</span>
                  <span className="material-symbols-outlined text-[18px]">expand_more</span>
                </a>

                {coursesDropdownOpen && (
                  <div className="absolute top-full left-0 mt-1 w-72 bg-surface-white rounded-xl shadow-xl border border-subtle py-2 z-50 animate-fade-in">
                    <div className="px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-text-muted">
                      Master Tracks &amp; Locations
                    </div>
                    <Link
                      href="/courses"
                      className="block px-4 py-2 text-sm text-on-surface hover:bg-surface-container hover:text-primary transition-colors font-medium"
                      onClick={() => setCoursesDropdownOpen(false)}
                    >
                      All Career Programs
                    </Link>
                    <Link
                      href="/courses/full-stack-web-development-master-program"
                      className="block px-4 py-2 text-sm text-on-surface hover:bg-surface-container hover:text-primary transition-colors font-medium"
                      onClick={() => setCoursesDropdownOpen(false)}
                    >
                      Full Stack Web Development Master
                    </Link>
                    <Link
                      href="/indore"
                      className="block px-4 py-2 text-sm text-on-surface hover:bg-surface-container hover:text-primary transition-colors font-medium"
                      onClick={() => setCoursesDropdownOpen(false)}
                    >
                      Courses in Indore (Campuses)
                    </Link>
                  </div>
                )}
              </div>

              <a
                href="#course-finder"
                className="text-on-surface-variant hover:text-on-surface transition-colors py-space-xs font-medium"
              >
                Learning Paths
              </a>
              <a
                href="#student-testimonials"
                className="text-on-surface-variant hover:text-on-surface transition-colors py-space-xs font-medium"
              >
                Placements
              </a>
              <a
                href="#corporate-training"
                className="text-on-surface-variant hover:text-on-surface transition-colors py-space-xs font-medium"
              >
                Corporate Training
              </a>
            </nav>

            {/* Right CTAs */}
            <div className="flex items-center gap-space-sm shrink-0">
              <a
                className="hidden xl:flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg text-primary hover:bg-surface-container-low transition-colors"
                href="tel:+919340785115"
              >
                <span className="material-symbols-outlined text-[18px]">call</span>
                <span className="font-label-md text-label-md font-semibold">+91 93407 85115</span>
              </a>

              <button
                onClick={() => openEnquiry('Homepage Top Nav CTA', 'General Tech Counselling')}
                className="inline-flex items-center justify-center px-space-md py-space-sm bg-primary-container text-on-primary rounded-lg font-label-lg text-label-lg hover:bg-secondary transition-all shadow-[0_4px_12px_rgba(0,70,142,0.18)] cursor-pointer"
              >
                Enquire Now
              </button>

              <button
                onClick={() => openEnquiry('Student Portal Login', 'Account Assistance')}
                aria-label="Student Account"
                className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ================= MOBILE HEADER (Visible below lg) ================= */}
      <div className="lg:hidden">
        {/* Ticker Strip */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-brand-red via-[#c53028] to-brand-red text-white py-1 px-3 flex items-center justify-between text-[11px] font-medium shadow-xs">
          <div className="flex items-center gap-1.5 overflow-hidden whitespace-nowrap">
            <span className="material-symbols-outlined text-[14px] text-amber-300 shrink-0">local_fire_department</span>
            <span className="truncate">Indore Batches Starting This Monday — Limited Seats in Bhawarkua &amp; Vijay Nagar</span>
          </div>
          <button
            onClick={() => openEnquiry('Mobile Top Ticker', 'Coupon Claim')}
            className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-1.5 py-0.5 rounded text-white shrink-0 hover:bg-white hover:text-brand-red"
          >
            Claim
          </button>
        </div>

        {/* Mobile App Bar */}
        <header className="fixed top-[27px] left-0 right-0 z-40 bg-surface-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_2px_12px_rgba(0,48,101,0.04)]">
          <div className="h-16 px-2.5 xs:px-4 flex items-center justify-between gap-1.5">
            {/* Menu Button & Logo */}
            <div className="flex items-center gap-1.5 xs:gap-2.5 min-w-0">
              <button
                aria-label="Open Navigation Menu"
                onClick={() => setMobileDrawerOpen(true)}
                className="w-9 h-9 xs:w-10 xs:h-10 flex items-center justify-center rounded-xl text-primary bg-surface-container hover:bg-surface-container-high transition-colors focus:outline-none shrink-0"
              >
                <span className="material-symbols-outlined text-[22px] xs:text-[24px]">menu</span>
              </button>
              <Link href="/" className="flex items-center min-w-0">
                <Image
                  src="/images/stitch/img_bd96b1e701f5.jpg"
                  alt="Programmers Point: Earning Trust In Education"
                  width={160}
                  height={30}
                  priority
                  className="h-7 xs:h-8 max-w-[125px] xs:max-w-[170px] sm:max-w-[190px] object-contain drop-shadow-xs"
                />
              </Link>
            </div>

            {/* Quick Contact Actions */}
            <div className="flex items-center gap-1.5 xs:gap-2 shrink-0">
              <a
                aria-label="Direct Phone Consultation"
                className="w-8 h-8 xs:w-10 xs:h-10 flex items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20 active:scale-95 transition-transform shadow-xs"
                href="tel:+919340785115"
              >
                <span className="material-symbols-outlined text-[17px] xs:text-[20px]">call</span>
              </a>
              <a
                aria-label="WhatsApp Advisor"
                className="w-8 h-8 xs:w-10 xs:h-10 flex items-center justify-center rounded-xl bg-accent-green/10 text-accent-green border border-accent-green/20 active:scale-95 transition-transform shadow-xs"
                href="https://wa.me/919340785115?text=Hello%20Programmers%20Point,%20I%20want%20to%20know%20about%20upcoming%20batch%20syllabus%20and%20counseling"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-[17px] xs:text-[20px]">chat</span>
              </a>
            </div>
          </div>
        </header>

        {/* Backdrop for Slide-over Drawer */}
        {mobileDrawerOpen && (
          <div
            className="fixed inset-0 bg-on-surface/50 backdrop-blur-sm z-50 transition-opacity"
            onClick={() => setMobileDrawerOpen(false)}
          />
        )}

        {/* Slide-over Navigation Drawer */}
        {mobileDrawerOpen && (
          <aside
            className="fixed inset-y-0 left-0 w-[84%] max-w-xs bg-surface-white z-50 flex flex-col shadow-2xl animate-fade-in"
          >
            <div className="p-4 flex items-center justify-between border-b border-slate-100 bg-surface-container-low">
              <Image
                src="/images/stitch/img_bd96b1e701f5.jpg"
                alt="Programmers Point"
                width={150}
                height={30}
                className="h-7 object-contain"
              />
              <button
                aria-label="Close Menu"
                className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <span className="material-symbols-outlined text-[22px]">close</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-1.5 font-label-lg text-on-surface">
              <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Classroom &amp; Online Tracks
              </div>
              <a
                className="flex items-center gap-3 p-3 rounded-xl text-primary font-semibold hover:bg-surface-container transition-colors"
                href="#master-programs"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <span className="material-symbols-outlined text-[20px]">terminal</span>
                <span>Master Programs 2025</span>
              </a>
              <a
                className="flex items-center gap-3 p-3 rounded-xl text-slate-700 font-semibold hover:bg-surface-container transition-colors"
                href="#emerging-tech"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <span className="material-symbols-outlined text-[20px]">cloud_sync</span>
                <span>AI, Cloud &amp; Security Tracks</span>
              </a>
              <a
                className="flex items-center gap-3 p-3 rounded-xl text-slate-700 font-semibold hover:bg-surface-container transition-colors"
                href="#course-finder"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <span className="material-symbols-outlined text-[20px]">psychology</span>
                <span>Smart Course Finder</span>
              </a>
              <a
                className="flex items-center gap-3 p-3 rounded-xl text-slate-700 font-semibold hover:bg-surface-container transition-colors"
                href="#batch-schedule"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <span className="material-symbols-outlined text-[20px]">event_upcoming</span>
                <span>Upcoming Batch Schedule</span>
              </a>
              <a
                className="flex items-center gap-3 p-3 rounded-xl text-slate-700 font-semibold hover:bg-surface-container transition-colors"
                href="#student-testimonials"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <span className="material-symbols-outlined text-[20px]">verified</span>
                <span>Student Placement Proof</span>
              </a>
              <a
                className="flex items-center gap-3 p-3 rounded-xl text-slate-700 font-semibold hover:bg-surface-container transition-colors"
                href="#campuses"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <span className="material-symbols-outlined text-[20px]">storefront</span>
                <span>Dual Indore Campuses</span>
              </a>
              <a
                className="flex items-center gap-3 p-3 rounded-xl text-slate-700 font-semibold hover:bg-surface-container transition-colors"
                href="#faq"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <span className="material-symbols-outlined text-[20px]">help_center</span>
                <span>Frequently Asked Questions</span>
              </a>

              {/* Upcoming Batch highlight in drawer */}
              <div className="mt-4 p-3.5 rounded-2xl bg-gradient-to-br from-primary to-primary-container text-white space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <span className="material-symbols-outlined text-[16px]">bolt</span>
                  <span>Next Batches: Dec 1 &amp; Dec 15</span>
                </div>
                <p className="text-xs text-white/90 leading-relaxed">
                  Admissions open for Bhawarkua &amp; Vijay Nagar campuses. Reserve with zero registration fee.
                </p>
                <button
                  onClick={() => {
                    setMobileDrawerOpen(false);
                    openEnquiry('Drawer Upcoming Batch', 'Seat Reservation');
                  }}
                  className="w-full py-2 rounded-xl bg-brand-red text-white text-xs font-bold shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                >
                  Reserve Seat Now
                </button>
              </div>
            </div>

            {/* Drawer Footer Actions */}
            <div className="p-4 border-t border-slate-100 bg-surface-container-low flex flex-col gap-2">
              <a
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
                href="tel:+919340785115"
              >
                <span className="material-symbols-outlined text-[16px]">call</span>
                <span>Call Bhawarkua: +91 93407 85115</span>
              </a>
              <a
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                href="https://wa.me/919340785115?text=Hello%20Programmers%20Point,%20please%20send%20me%20batch%20syllabus%20and%20fee%20details"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-[16px]">chat</span>
                <span>WhatsApp Advisor</span>
              </a>
            </div>
          </aside>
        )}
      </div>

      {/* Spacer so page content starts below fixed headers */}
      <div className="h-[91px] lg:h-[114px]" />
    </>
  );
}
