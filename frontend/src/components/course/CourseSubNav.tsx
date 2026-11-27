'use client';

import React, { useState, useEffect } from 'react';

interface CourseSubNavProps {
  onOpenEnquiryModal: (context?: string, extra?: any) => void;
}

export default function CourseSubNav({ onOpenEnquiryModal }: CourseSubNavProps) {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  const navLinks = [
    { label: 'Overview', href: '#overview' },
    { label: 'Why Learn', href: '#why-learn' },
    { label: 'Skills', href: '#skills' },
    { label: 'Curriculum', href: '#curriculum' },
    { label: 'Projects', href: '#projects' },
    { label: 'Trainer', href: '#trainer' },
    { label: 'Batches & Fees', href: '#batches-fees' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQs', href: '#faqs' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 400);

      const sectionIds = navLinks.map((l) => l.href.substring(1));
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const yOffset = -170;
      const y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSection(targetId);
    }
  };

  return (
    <nav
      id="course-subnav"
      className={`sticky top-[64px] xs:top-[91px] lg:top-[114px] z-40 w-full bg-surface-white/95 backdrop-blur-md border-b border-subtle transition-shadow duration-300 ${
        isScrolled ? 'shadow-md' : 'shadow-xs'
      }`}
      aria-label="Course Sections Navigation"
    >
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg flex items-center justify-between gap-4 h-12 overflow-x-auto no-scrollbar">
        <ul className="flex items-center gap-1 sm:gap-2 shrink-0">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={`inline-block px-2.5 sm:px-3 py-1.5 rounded-lg text-label-md font-label-md font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-primary bg-primary/10 font-bold'
                      : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenEnquiryModal('SubNav Syllabus (PDF)', {
              intention: 'syllabus',
              title: 'Download Complete Syllabus (PDF)',
              subtitle: 'Fill in your details below to instantly download the complete syllabus and curriculum roadmap.',
              buttonText: 'Download Syllabus Now',
            })}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-label-md font-bold text-primary bg-surface-container hover:bg-primary-container hover:text-on-primary transition-colors border border-subtle cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            Syllabus
          </button>
          <button
            onClick={() => onOpenEnquiryModal('Full Stack Web Development Master Program')}
            className="px-3.5 py-1 rounded-lg text-label-md font-bold bg-primary text-on-primary hover:bg-primary-container transition-colors shadow-sm"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </nav>
  );
}
