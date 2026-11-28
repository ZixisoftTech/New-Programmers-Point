'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiUrl } from '@/lib/config';

export default function StitchCampuses() {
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
  const pillars = [
    {
      icon: 'description',
      title: 'Resume Optimization',
      description: 'ATS-compliant resume engineering highlighting tangible production repositories, metrics, and live cloud URLs.',
    },
    {
      icon: 'share',
      title: 'LinkedIn Positioning',
      description: 'Profile revamp, technical proof of work showcases, and proactive recruiter outreach strategies.',
    },
    {
      icon: 'forum',
      title: '1-on-1 Mock Interviews',
      description: 'Rigorous DSA, system design whiteboard rounds, and HR behavioral drills with corporate feedback.',
    },
    {
      icon: 'corporate_fare',
      title: 'Hiring Partner Network',
      description: 'Direct candidate referrals into 350+ corporate hiring partners across Indore Super Corridor, Pune & Bengaluru.',
    },
  ];

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-surface" id="campuses">
      <div className="max-w-[1240px] mx-auto px-gutter space-y-6 sm:space-y-8">
        {/* Placement Cell Section */}
        <div className="space-y-4 sm:space-y-5">
          <div className="text-center max-w-2xl mx-auto space-y-1">
            <span className="font-label-badge text-[11px] uppercase tracking-wider text-primary font-bold">
              END-TO-END CAREER BRIDGE
            </span>
            <h2 className="font-headline-lg text-xl sm:text-2xl lg:text-3xl text-primary font-bold">
              Dedicated Placement &amp; Mentorship Cell
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-text-muted leading-relaxed">
              We do not just teach you how to write code; we equip you to clear multiple rounds of competitive IT hiring pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
            {pillars.map((p, idx) => (
              <div
                key={idx}
                className="bg-surface-white p-3 sm:p-3.5 rounded-xl shadow-xs space-y-1 border border-subtle hover:shadow-md transition-shadow"
              >
                <div className="w-9 h-9 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-[20px]">{p.icon}</span>
                </div>
                <h3 className="font-title-lg text-xs sm:text-sm text-primary font-bold">
                  {p.title}
                </h3>
                <p className="font-body-sm text-[11px] sm:text-xs text-text-muted leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Dual Indore Campus Hubs */}
        <div className="space-y-4 pt-4 sm:pt-6 border-t border-subtle">
          <div className="text-center max-w-2xl mx-auto space-y-1">
            <span className="font-label-badge text-[11px] uppercase tracking-wider text-brand-red font-bold">
              WALK IN TODAY
            </span>
            <h2 className="font-headline-lg text-xl sm:text-2xl lg:text-3xl text-primary font-bold">
              Dual Indore Campus Hubs
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-text-muted leading-relaxed">
              Equipped with high-speed coding pods, collaborative project lounges, and tech counseling rooms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {/* Bhawarkua Campus */}
            <div className="bg-surface-white p-space-lg rounded-2xl border border-subtle shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-primary font-bold text-lg">
                    <span className="material-symbols-outlined text-brand-red text-[24px]">location_on</span>
                    <span>Bhawarkua Campus (HQ Branch)</span>
                  </div>
                  <span className="font-label-badge text-[11px] font-bold bg-primary/10 text-primary px-2.5 py-0.5 rounded-full">
                    HQ Branch
                  </span>
                </div>
                <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                  Near Tower Square, Bhawarkua Main Road, Opposite Apple Hospital, Indore, Madhya Pradesh 452001
                </p>
                <div className="text-xs text-text-muted flex items-center gap-1.5 pt-1">
                  <span className="material-symbols-outlined text-[16px] text-accent-green">schedule</span>
                  <span>Daily: 8:00 AM – 9:00 PM • Coding Pods &amp; Free Wi-Fi</span>
                </div>
              </div>

              <div className="pt-3 border-t border-subtle flex items-center justify-between">
                <a
                  href="tel:+919340785115"
                  className="inline-flex items-center gap-1.5 text-xs text-primary font-bold hover:underline"
                >
                  <span className="material-symbols-outlined text-[16px]">call</span>
                  <span>+91 93407 85115</span>
                </a>
                <a
                  href="https://maps.google.com/?q=Programmers+Point+Bhawarkua+Indore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-brand-red font-bold hover:underline"
                >
                  <span>Get Directions</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Vijay Nagar Campus */}
            <div className="bg-surface-white p-space-lg rounded-2xl border border-subtle shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-primary font-bold text-lg">
                    <span className="material-symbols-outlined text-brand-red text-[24px]">location_on</span>
                    <span>Vijay Nagar Campus</span>
                  </div>
                  <span className="font-label-badge text-[11px] font-bold bg-secondary/10 text-secondary px-2.5 py-0.5 rounded-full">
                    Tech Corridor Branch
                  </span>
                </div>
                <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                  Scheme No 54, Near Velocity III Mirage Cinema, Vijay Nagar Square, Indore, Madhya Pradesh 452010
                </p>
                <div className="text-xs text-text-muted flex items-center gap-1.5 pt-1">
                  <span className="material-symbols-outlined text-[16px] text-accent-green">schedule</span>
                  <span>Daily: 8:00 AM – 9:00 PM • Dedicated Project Labs</span>
                </div>
              </div>

              <div className="pt-3 border-t border-subtle flex items-center justify-between">
                <a
                  href="tel:+919111880898"
                  className="inline-flex items-center gap-1.5 text-xs text-primary font-bold hover:underline"
                >
                  <span className="material-symbols-outlined text-[16px]">call</span>
                  <span>+91 91118 80898</span>
                </a>
                <a
                  href="https://maps.google.com/?q=Programmers+Point+Vijay+Nagar+Indore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-brand-red font-bold hover:underline"
                >
                  <span>Get Directions</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>

          {/* Priority Training Locations & Cities (Crawlable Internal Links) */}
          {cities.length > 0 && (
            <div className="bg-surface-white p-4 rounded-xl border border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary block">
                  Active Training Cities &amp; Hybrid Hubs
                </span>
                <p className="text-xs text-text-muted">
                  Explore city-specific schedules, local centres, and live online programs.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {cities.map((c: any) => (
                  <Link
                    key={c.slug}
                    href={`/${c.slug}`}
                    className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-primary hover:text-white text-xs font-bold text-primary transition-colors"
                  >
                    {c.name} ({c.offlineAvailable ? 'Campus + Online' : 'Live Online'})
                  </Link>
                ))}
                <Link
                  href="/courses"
                  className="px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary hover:text-white text-xs font-bold text-primary transition-colors"
                >
                  All Courses →
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
