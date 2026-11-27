'use client';

import React from 'react';
import Image from 'next/image';
import { Building, CheckCircle2, Mail, Phone } from 'lucide-react';

export default function CorporateBanner() {
  const openModal = () => {
    window.dispatchEvent(
      new CustomEvent('open-lead-modal', {
        detail: {
          title: 'Corporate Training & Hiring Inquiry',
          course: 'Custom Corporate Training & Bootcamps',
          intention: 'corporate',
        },
      })
    );
  };

  return (
    <section className="py-16 sm:py-20 bg-pp-bg border-b border-pp-border" id="business">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-pp-blue to-[#0757A6] rounded-3xl p-8 sm:p-12 lg:p-14 text-white shadow-xl overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7 text-left">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full text-yellow-300 mb-4">
                <Building className="w-4 h-4" /> For Enterprises & Colleges
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
                Corporate Technology Training &amp; Campus Hiring Programs
              </h2>
              <p className="text-sm sm:text-base text-blue-100 mb-6 leading-relaxed max-w-xl">
                Upskill your development teams in modern cloud architectures, or build a tailored talent pipeline of pre-trained freshers ready to deliver from day one.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                  <span>Custom Bootcamps for IT Teams</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                  <span>Pre-Vetted Freshers Pipeline</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                  <span>On-Site in Indore or Online Live</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                  <span>Rigorous Skill Assessments</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={openModal}
                  className="bg-pp-maroon hover:bg-pp-maroon-dark text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all active:scale-95"
                >
                  Request Corporate Proposal
                </button>
                <a
                  href="mailto:info@programmerspoint.in?subject=Corporate%20Training%20Enquiry"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-sm px-5 py-3 rounded-xl transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>info@programmerspoint.in</span>
                </a>
              </div>
            </div>

            {/* Right Photo */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
                <Image
                  src="/images/corporate-training.jpg"
                  alt="Programmers Point Corporate Training"
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
