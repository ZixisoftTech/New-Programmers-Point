'use client';

import React from 'react';
import Image from 'next/image';
import { IPlacement } from '@/lib/types';
import { Building2, Award, Download, Star } from 'lucide-react';

interface PlacementSectionProps {
  placements: IPlacement[];
}

export default function PlacementSection({ placements }: PlacementSectionProps) {
  const openModal = () => {
    window.dispatchEvent(
      new CustomEvent('open-lead-modal', {
        detail: {
          title: 'Download Detailed Placement Report',
          course: 'Full Stack MERN Development',
          intention: 'counselling',
        },
      })
    );
  };

  return (
    <section className="py-16 sm:py-24 bg-pp-bg border-b border-pp-border" id="placements">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-3">
            Placement Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-pp-text">
            See Who Got <span className="text-pp-maroon">Hired in Tech</span>
          </h2>
          <p className="text-base text-pp-text-muted mt-3">
            From beginners and career switchers to placed software engineers at top global enterprises.
          </p>
        </div>

        {/* Student Placement Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {placements.map((p, idx) => (
            <article
              key={idx}
              className="bg-white rounded-2xl border border-pp-border shadow-pp-sm hover:shadow-pp-hover transition-all duration-300 overflow-hidden flex flex-col justify-between text-left group"
            >
              <div>
                {/* Photo & Company Tag */}
                <div className="relative w-full h-52 bg-slate-100 overflow-hidden">
                  <Image
                    src={p.studentPhoto}
                    alt={p.studentName}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-3 left-3 bg-white/95 text-pp-blue font-bold text-xs px-2.5 py-1 rounded-md shadow-sm">
                    {p.tag}
                  </span>
                  {p.packageLPA && (
                    <span className="absolute bottom-3 left-3 bg-emerald-600 text-white font-extrabold text-xs px-2.5 py-1 rounded-md shadow-md">
                      {p.packageLPA}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="text-base font-bold text-pp-text mb-0.5">{p.studentName}</h3>
                  <div className="text-xs font-semibold text-pp-maroon mb-2">{p.role}</div>
                  <p className="text-xs text-pp-text-muted italic line-clamp-3 leading-relaxed mb-4">
                    &ldquo;{p.testimonial}&rdquo;
                  </p>
                </div>
              </div>

              {/* Bottom Company Band */}
              <div className="p-4 bg-pp-bg/80 border-t border-pp-border flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500">Placed at:</span>
                <span className="text-xs font-extrabold text-pp-blue flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-pp-maroon" />
                  {p.company}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Download Placement Report CTA */}
        <div className="text-center">
          <button
            onClick={openModal}
            className="inline-flex items-center gap-2 bg-white hover:bg-pp-blue hover:text-white border-2 border-pp-blue text-pp-blue font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition-all active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Download Full 2026 Placement Report (PDF)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
