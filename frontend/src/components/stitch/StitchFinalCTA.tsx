'use client';

import React, { useState } from 'react';
import { submitLeadEnquiry } from '@/lib/api';

export default function StitchFinalCTA() {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [course, setCourse] = useState('Full Stack Web Development Master');
  const [learningMode, setLearningMode] = useState<'classroom' | 'online' | 'hybrid'>('classroom');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const cleanPhone = mobile.trim();
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setSubmitError('Please enter a valid 10-digit Indian mobile number');
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await submitLeadEnquiry({
        fullName: fullName.trim(),
        mobile: cleanPhone,
        course,
        intention: 'demo',
        learningMode,
        landingPage: typeof window !== 'undefined' ? window.location.pathname : '/',
      });
      setSubmitSuccess(res.message || 'Trial Pass Reserved! Our Indore counsellor will contact you shortly.');
      setFullName('');
      setMobile('');
    } catch (err: any) {
      setSubmitError(err.message || 'Unable to reserve trial pass. Please call +91 93407 85115 directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-primary-container text-on-primary relative overflow-hidden" id="final-cta">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-container to-secondary opacity-95 pointer-events-none" />

      <div className="max-w-[1240px] mx-auto px-gutter relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
          {/* Left Column: Urgency & Value */}
          <div className="lg:col-span-6 space-y-3 text-center lg:text-left">
            <span className="font-label-badge text-[11px] uppercase tracking-wider text-amber-300 font-bold">
              NEXT BATCH STARTS THIS MONDAY
            </span>
            <h2 className="font-headline-lg text-xl sm:text-2xl lg:text-3xl text-white font-extrabold leading-tight">
              Your Next Opportunity Starts With the Right Skills.
            </h2>
            <p className="font-body-lg text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Speak with our expert career counsellors in Indore. Learn about scholarships, inspect the course curriculum, and claim your free trial pass.
            </p>

            <div className="space-y-1.5 font-label-lg text-xs sm:text-[13px] text-left max-w-md mx-auto lg:mx-0">
              <div className="flex items-center gap-2 text-white">
                <span className="material-symbols-outlined text-accent-green text-[18px] shrink-0">check_circle</span>
                <span>100% Practical project labs with AWS cloud deployment</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <span className="material-symbols-outlined text-accent-green text-[18px] shrink-0">check_circle</span>
                <span>1-on-1 Mentorship from senior engineering architects</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <span className="material-symbols-outlined text-accent-green text-[18px] shrink-0">check_circle</span>
                <span>Verified placement assistance with 350+ corporate tie-ups</span>
              </div>
            </div>

            <div className="pt-1.5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <a
                href="tel:+919340785115"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-label-md text-xs font-semibold transition-colors border border-white/20"
              >
                <span className="material-symbols-outlined text-[16px]">call</span>
                <span>Call Indore Campus: +91 93407 85115</span>
              </a>
              <a
                href="https://wa.me/919340785115?text=Hello%20Programmers%20Point,%20I%20want%20to%20claim%20my%20free%20trial%20pass"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-label-md text-xs font-semibold transition-colors shadow-2xs"
              >
                <span className="material-symbols-outlined text-[16px]">chat</span>
                <span>WhatsApp Instant Pass</span>
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Lead Capture Form */}
          <div className="lg:col-span-6 w-full">
            <div className="bg-surface-white text-on-surface p-3.5 sm:p-5 lg:p-6 rounded-2xl shadow-xl border border-subtle">
              <div className="mb-3">
                <h3 className="font-headline-sm text-base sm:text-lg text-primary font-bold">
                  Book Your Free Trial &amp; Counselling
                </h3>
                <p className="font-body-sm text-xs text-text-muted mt-0.5">
                  No obligation. Attend 2 sessions free before making any financial decision.
                </p>
              </div>

              {submitSuccess && (
                <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-medium animate-fade-in flex items-start gap-2">
                  <span className="material-symbols-outlined text-accent-green text-[18px] shrink-0">check_circle</span>
                  <span>{submitSuccess}</span>
                </div>
              )}

              {submitError && (
                <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-medium animate-fade-in flex items-start gap-2">
                  <span className="material-symbols-outlined text-brand-red text-[18px] shrink-0">error</span>
                  <span>{submitError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-2">
                <div>
                  <label className="block text-xs text-on-surface mb-0.5 font-semibold">
                    Full Name <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full h-9.5 px-3 rounded-lg bg-surface-container-low text-on-surface text-xs sm:text-sm border border-subtle focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs text-on-surface mb-0.5 font-semibold">
                    Mobile Number <span className="text-brand-red">*</span>
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-2.5 h-9.5 rounded-l-lg bg-surface-container text-xs font-medium border border-r-0 border-subtle">
                      🇮🇳 +91
                    </span>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="10-digit mobile number"
                      className="w-full h-9.5 px-3 rounded-r-lg bg-surface-container-low text-on-surface text-xs sm:text-sm border border-subtle focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs text-on-surface mb-0.5 font-semibold">
                      Course <span className="text-brand-red">*</span>
                    </label>
                    <select
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      className="w-full h-9.5 px-2.5 rounded-lg bg-surface-container-low text-on-surface text-xs border border-subtle focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                    >
                      <option value="Full Stack Web Development Master">Full Stack Web Dev Master</option>
                      <option value="Freshers IT Master Program">Freshers IT Master Program</option>
                      <option value="Business Intelligence & Analytics Master">BI &amp; Data Analytics</option>
                      <option value="Software Testing & QA Automation Master">Software QA Automation</option>
                      <option value="Cloud Architecture & DevOps Master">Cloud &amp; DevOps Master</option>
                      <option value="AI, Data Science & GenAI Master">AI &amp; Data Science</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-on-surface mb-0.5 font-semibold">
                      Mode <span className="text-brand-red">*</span>
                    </label>
                    <select
                      value={learningMode}
                      onChange={(e) => setLearningMode(e.target.value as any)}
                      className="w-full h-9.5 px-2.5 rounded-lg bg-surface-container-low text-on-surface text-xs border border-subtle focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                    >
                      <option value="classroom">Classroom (Bhawarkua HQ)</option>
                      <option value="classroom">Classroom (Vijay Nagar)</option>
                      <option value="online">Live Interactive Online</option>
                      <option value="hybrid">Hybrid (Offline + Online)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-10 bg-brand-red text-white font-label-lg text-xs sm:text-sm font-bold rounded-lg hover:brightness-110 transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer mt-1 disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <span>Reserving Free Pass...</span>
                  ) : (
                    <>
                      <span>CLAIM FREE TRIAL PASS</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
