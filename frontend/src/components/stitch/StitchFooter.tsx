'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { apiUrl } from '@/lib/config';

export default function StitchFooter() {
  const [cities, setCities] = useState<any[]>([]);

  useEffect(() => {
    fetch(apiUrl('/cities'))
      .then((r) => r.json())
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setCities(res.data.filter((c: any) => c.includeInInternalLinks !== false));
        }
      })
      .catch(() => {});
  }, []);

  const topCourses = [
    { label: 'Full Stack Web Development Master Program', href: '/courses/full-stack-web-development-master-program' },
    { label: 'Full Stack MERN Development', href: '/courses/full-stack-mern-development' },
    { label: 'Python Full Stack with AI & Data Science', href: '/courses/python-full-stack-with-data-science-ai' },
    { label: 'Java Enterprise Full Stack Engineering', href: '/courses/java-full-stack-development' },
    { label: 'Data Science & Machine Learning Master', href: '/courses/data-science-ai-machine-learning' },
    { label: 'Cloud Computing & AWS Architect', href: '/courses/cloud-devops-aws-architect' },
    { label: 'Software Testing & QA Automation', href: '/courses/software-testing-qa-automation' },
    { label: 'All Career Programs', href: '/courses' },
  ];

  const topTutorials = [
    'Python Tutorial for Beginners',
    'AWS Cloud Architecture Tutorial',
    'DevOps & Docker Tutorial',
    'Data Science & Pandas Tutorial',
    'Selenium Automation Tutorial',
    'Full Stack Web Dev Guide',
    'React 19 & Next.js Tutorial',
    'Node.js & Express API Guide',
    'Machine Learning with Scikit',
    'SQL & Database Design Pro',
  ];

  const topCategories = [
    'Cloud Computing & Architecture',
    'DevOps & Site Reliability',
    'Data Science & Machine Learning',
    'Artificial Intelligence & GenAI',
    'Software Testing & Automation',
    'Full Stack Web Development',
    'Cyber Security & Ethical Hacking',
    'Business Intelligence & Analytics',
  ];

  const certifications = [
    'AWS Certified Solutions Architect',
    'Certified Kubernetes Administrator (CKA)',
    'Microsoft Azure Developer Associate',
    'Certified Ethical Hacker (CEH)',
    'ISTQB Certified Tester',
    'Python Institute PCAP Certification',
  ];

  const openEnquiry = (courseName: string) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-lead-modal', {
          detail: {
            title: `Course Counselling: ${courseName}`,
            course: courseName,
            intention: 'counselling',
          },
        })
      );
    }
  };

  return (
    <footer className="w-full bg-surface-container-lowest border-t border-subtle pb-20 lg:pb-0">
      {/* Featured Topics by Category (Desktop only) */}
      <div className="hidden lg:block bg-surface-white py-space-xl border-b border-subtle">
        <div className="max-w-[1240px] mx-auto px-gutter">
          <h3 className="font-headline-sm text-lg text-on-surface mb-space-lg font-bold">
            Featured topics by category
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg font-body-sm text-xs">
            {/* Column 1: Top Courses */}
            <div className="space-y-space-xs">
              <h4 className="font-label-lg text-xs font-bold text-on-surface mb-2 uppercase tracking-wider">
                Top Courses
              </h4>
              <ul className="space-y-1.5 text-text-muted">
                {topCourses.map((c, i) => (
                  <li key={i}>
                    <Link
                      href={c.href}
                      className="hover:text-primary transition-colors text-left"
                    >
                      - {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/courses"
                  className="text-primary italic font-medium hover:underline inline-flex items-center gap-1 text-xs"
                >
                  Explore More »
                </Link>
              </div>
            </div>

            {/* Column 2: Top Tutorials */}
            <div className="space-y-space-xs">
              <h4 className="font-label-lg text-xs font-bold text-on-surface mb-2 uppercase tracking-wider">
                Top Tutorials
              </h4>
              <ul className="space-y-1.5 text-text-muted">
                {topTutorials.map((t, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => openEnquiry(t)}
                      className="hover:text-primary transition-colors text-left"
                    >
                      - {t}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Top Categories */}
            <div className="space-y-space-xs">
              <h4 className="font-label-lg text-xs font-bold text-on-surface mb-2 uppercase tracking-wider">
                Top Categories
              </h4>
              <ul className="space-y-1.5 text-text-muted">
                {topCategories.map((cat, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => openEnquiry(cat)}
                      className="hover:text-primary transition-colors text-left"
                    >
                      - {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Trending Certifications */}
            <div className="space-y-space-xs">
              <h4 className="font-label-lg text-xs font-bold text-on-surface mb-2 uppercase tracking-wider">
                Trending Certifications
              </h4>
              <ul className="space-y-1.5 text-text-muted">
                {certifications.map((cert, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => openEnquiry(cert)}
                      className="hover:text-primary transition-colors text-left"
                    >
                      - {cert}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Main Brand & Campus Footer */}
      <div className="bg-surface-white py-space-lg px-gutter">
        <div className="max-w-[1240px] mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            {/* Brand Intro */}
            <div className="max-w-md space-y-3">
              <Image
                src="/images/stitch/img_bd96b1e701f5.jpg"
                alt="Programmers Point: Earning Trust In Education"
                width={200}
                height={40}
                className="h-8 sm:h-9 w-auto object-contain"
              />
              <p className="font-body-sm text-xs text-text-muted leading-relaxed">
                Indore&apos;s benchmark technology learning campus delivering real software development experience, high-performance coding labs, and verified placement results since 2013.
              </p>
            </div>

            {/* Campuses Quick Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-start gap-2.5 text-slate-700">
                <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">domain</span>
                <div>
                  <strong className="block font-semibold text-slate-900">Bhawarkua Campus (HQ):</strong>
                  <span className="text-slate-600 text-[11px] block mt-0.5">
                    Near Tower Square, Opp. Apple Hospital, Indore MP 452001
                  </span>
                  <a href="tel:+919340785115" className="text-primary font-bold text-[11px] hover:underline mt-1 inline-block">
                    +91 93407 85115
                  </a>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-start gap-2.5 text-slate-700">
                <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">apartment</span>
                <div>
                  <strong className="block font-semibold text-slate-900">Vijay Nagar Campus:</strong>
                  <span className="text-slate-600 text-[11px] block mt-0.5">
                    Scheme 54, Near Velocity Multiplex, Indore MP 452010
                  </span>
                  <a href="tel:+919111880898" className="text-secondary font-bold text-[11px] hover:underline mt-1 inline-block">
                    +91 91118 80898
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Marks & Training Locations */}
          {cities.length > 0 && (
            <div className="pt-3 border-t border-subtle flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-slate-700 mr-1">Training Locations:</span>
              {cities.map((c: any) => (
                <Link
                  key={c.slug}
                  href={`/${c.slug}`}
                  className="px-2.5 py-0.5 rounded bg-slate-100 hover:bg-primary hover:text-white text-slate-700 font-semibold transition-colors"
                >
                  {c.name}
                </Link>
              ))}
              <Link
                href="/centers"
                className="px-2.5 py-0.5 rounded bg-slate-100 hover:bg-primary hover:text-white text-slate-700 font-semibold transition-colors"
              >
                All Centers
              </Link>
            </div>
          )}

          {/* Trust Marks & Accreditations */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-subtle text-xs text-text-muted gap-3">
            <div className="flex items-center gap-2">
              <span className="font-semibold uppercase tracking-wider text-[11px] text-slate-700">
                ISO 9001:2015 Certified Educational Institution
              </span>
              <span className="material-symbols-outlined text-[16px] text-accent-green">verified</span>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <a
                href="https://facebook.com/programmerspoint"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com/programmerspoint"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://linkedin.com/company/programmerspoint"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://youtube.com/@programmerspoint"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-[11px] text-slate-400 pt-2 border-t border-slate-100">
            © {new Date().getFullYear()} Programmers Point Education Pvt. Ltd. All rights reserved. Earning Trust In Education.
          </div>
        </div>
      </div>
    </footer>
  );
}
