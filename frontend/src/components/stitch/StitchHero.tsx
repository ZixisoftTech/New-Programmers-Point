'use client';

import React, { useState } from 'react';
import { submitLeadEnquiry } from '@/lib/api';

export default function StitchHero() {
  const [selectedMode, setSelectedMode] = useState<'classroom' | 'online' | 'hybrid'>('classroom');
  const [selectedCampus, setSelectedCampus] = useState<'Bhawarkua' | 'Vijay Nagar' | 'Online'>('Bhawarkua');
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [course, setCourse] = useState('Full Stack Web Development Master');
  const [purpose, setPurpose] = useState('demo');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    // Validate 10-digit Indian phone
    const cleanPhone = mobile.trim();
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setSubmitError('Please enter a valid 10-digit Indian mobile number (e.g. 9826012345)');
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await submitLeadEnquiry({
        fullName: fullName.trim(),
        mobile: cleanPhone,
        course,
        intention: purpose as any,
        learningMode: selectedMode,
        landingPage: typeof window !== 'undefined' ? window.location.pathname : '/',
      });
      setSubmitSuccess(res.message || 'Thank you! Your enquiry has been received. Our Indore counselor will call you within 15 minutes.');
      setFullName('');
      setMobile('');
    } catch (err: any) {
      setSubmitError(err.message || 'Unable to submit enquiry. Please call us directly on +91 93407 85115.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openEnquiry = (courseName = 'General Tech Counselling', detailType = 'Free Demo') => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-lead-modal', {
          detail: {
            title: `${detailType}: ${courseName}`,
            course: courseName,
            intention: 'demo',
          },
        })
      );
    }
  };

  return (
    <section className="relative bg-surface overflow-x-clip overflow-hidden py-4 sm:py-6 lg:py-8 max-w-full">
      {/* Subtle architectural background glow */}
      <div className="hidden sm:block absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary-container/5 blur-3xl pointer-events-none" />
      <div className="hidden sm:block absolute top-1/2 -right-40 w-[30rem] h-[30rem] rounded-full bg-secondary-container/10 blur-3xl pointer-events-none" />

      <div className="max-w-[1240px] mx-auto px-gutter relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
          {/* ================= Left Column: Authority & Institutional Proof ================= */}
          <div className="lg:col-span-7 flex flex-col space-y-2.5 sm:space-y-3.5">
            {/* Trust Proof Micro Pill (Mobile) */}
            <div className="inline-flex items-center gap-2 bg-white px-2.5 py-1 rounded-full border border-slate-200/90 shadow-2xs self-start lg:hidden">
              <div className="flex items-center text-amber-500 gap-0.5">
                <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="text-[11px] font-bold text-slate-900">4.9/5</span>
              </div>
              <span className="text-slate-300 text-[10px]">•</span>
              <span className="text-[10px] text-slate-600 font-medium">1,250+ Google Verified</span>
              <span className="text-slate-300 text-[10px]">•</span>
              <span className="text-[9px] font-bold tracking-wider uppercase text-primary bg-primary/10 px-1.5 py-0.5 rounded">
                ISO 9001:2015
              </span>
            </div>

            {/* Eyebrow Badge (Desktop) */}
            <div className="hidden lg:inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full bg-surface-container-high border-none shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red" />
              </span>
              <span className="text-[11px] uppercase tracking-wider text-primary font-bold">
                INDORE&apos;S #1 RATED IT INSTITUTE • BHAWARKUA &amp; VIJAY NAGAR
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display-hero text-[24px] sm:text-[30px] lg:text-[35px] xl:text-[38px] text-primary tracking-tight font-extrabold leading-[1.18]">
              Build Your IT Career With Skills That{' '}
              <span className="text-brand-red underline decoration-brand-red/30 underline-offset-4">
                Employers Need
              </span>
              .
            </h1>

            {/* Supporting Text */}
            <p className="font-body-lg text-xs sm:text-sm lg:text-[14.5px] text-on-surface-variant max-w-xl leading-relaxed">
              Learn AI, Software Development, Data Analytics and emerging technologies through practical training, real-world projects and expert mentorship right in the heart of Indore.
            </p>

            {/* Core Value Checklist */}
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-accent-green/10 flex items-center justify-center shrink-0 overflow-hidden select-none">
                  <span className="material-symbols-outlined text-accent-green text-[15px] leading-none shrink-0">check_circle</span>
                </div>
                <span className="font-label-lg text-xs sm:text-[13px] text-on-surface">
                  <strong className="font-semibold text-primary">Industry-relevant curriculum</strong> co-developed with IT engineering leaders
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-accent-green/10 flex items-center justify-center shrink-0 overflow-hidden select-none">
                  <span className="material-symbols-outlined text-accent-green text-[15px] leading-none shrink-0">check_circle</span>
                </div>
                <span className="font-label-lg text-xs sm:text-[13px] text-on-surface">
                  <strong className="font-semibold text-primary">100% Practical project-based learning</strong> with Git &amp; Cloud deployment
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-accent-green/10 flex items-center justify-center shrink-0 overflow-hidden select-none">
                  <span className="material-symbols-outlined text-accent-green text-[15px] leading-none shrink-0">check_circle</span>
                </div>
                <span className="font-label-lg text-xs sm:text-[13px] text-on-surface">
                  <strong className="font-semibold text-primary">Dual Offline Campuses in Indore</strong> (Bhawarkua &amp; Vijay Nagar) + Live Hybrid Access
                </span>
              </div>
            </div>

            {/* Primary Calls to Action */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => openEnquiry('Hero CTA', 'Book Free Demo')}
                className="px-3.5 py-2 bg-brand-red text-on-error font-label-lg text-xs sm:text-sm font-bold rounded-lg hover:brightness-110 transition-all shadow-[0_4px_16px_rgba(177,42,35,0.25)] flex items-center gap-1.5 cursor-pointer"
              >
                <span>BOOK FREE DEMO</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>

              <a
                href="#popular-courses"
                className="px-3.5 py-2 bg-surface-white text-primary border border-border-subtle font-label-lg text-xs sm:text-sm font-semibold rounded-lg hover:bg-surface-container transition-all shadow-2xs"
              >
                EXPLORE COURSES
              </a>

              <button
                onClick={() => openEnquiry('Hero Fees CTA', 'Course Fee Breakdown')}
                className="text-primary font-label-lg text-xs sm:text-sm font-semibold hover:underline py-1 px-2 cursor-pointer"
              >
                Get Course Fees →
              </button>
            </div>

            {/* Social Trust Metrics Strip */}
            <div className="pt-2 border-t border-subtle flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-500">
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                </div>
                <div className="font-label-md text-xs sm:text-[13px] text-on-surface">
                  <span className="font-bold">4.9 / 5</span>
                  <span className="text-text-muted"> (1,800+ Reviews)</span>
                </div>
              </div>

              <div className="h-3.5 w-px bg-border-subtle hidden sm:block" />

              <div className="font-label-md text-xs sm:text-[13px] text-text-muted">
                <strong className="text-on-surface font-bold">12,000+</strong> Trained Since 2013
              </div>
            </div>
          </div>

          {/* ================= Right Column: High-Conversion Lead Form Card ================= */}
          <div className="lg:col-span-5 w-full" id="hero-enquiry">
            <div className="bg-surface-white p-3 sm:p-4.5 lg:p-5 rounded-2xl shadow-xl border border-subtle relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary-container to-brand-red" />

              <div className="mb-2 sm:mb-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline-sm text-sm sm:text-base text-primary font-bold">
                    How Can We Help You?
                  </h3>
                  <span className="font-label-badge text-[10px] px-2 py-0.5 rounded-full bg-accent-green/10 text-accent-green font-bold">
                    Fast Callback
                  </span>
                </div>
                <p className="font-body-sm text-[11px] sm:text-xs text-text-muted mt-0.5">
                  Get instant syllabus, fee breakdown &amp; a complimentary class pass.
                </p>
              </div>

              {/* Mode Selection Pills */}
              <div className="grid grid-cols-3 gap-1 p-1 bg-surface-container rounded-xl mb-2" id="hero-mode-pills">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCampus('Bhawarkua');
                    setSelectedMode('classroom');
                  }}
                  className={`py-1 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                    selectedCampus === 'Bhawarkua'
                      ? 'bg-primary text-white shadow-2xs'
                      : 'bg-transparent text-slate-700 hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[13px]">location_on</span>
                  <span>Bhawarkua</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedCampus('Vijay Nagar');
                    setSelectedMode('classroom');
                  }}
                  className={`py-1 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                    selectedCampus === 'Vijay Nagar'
                      ? 'bg-primary text-white shadow-2xs'
                      : 'bg-transparent text-slate-700 hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[13px]">location_on</span>
                  <span>Vijay Nagar</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedCampus('Online');
                    setSelectedMode('online');
                  }}
                  className={`py-1 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                    selectedCampus === 'Online'
                      ? 'bg-primary text-white shadow-2xs'
                      : 'bg-transparent text-slate-700 hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[13px]">videocam</span>
                  <span>Live Online</span>
                </button>
              </div>

              {/* 1-Tap WhatsApp Syllabus CTA */}
              <a
                href="https://wa.me/919340785115?text=Hello%20Programmers%20Point,%20please%20send%20me%20instant%20syllabus%20and%20fee%20structure%20PDF"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mb-2 py-1.5 px-2.5 rounded-lg bg-emerald-50 text-accent-green border border-emerald-200 text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-emerald-100 transition-colors shadow-2xs"
              >
                <span className="material-symbols-outlined text-[15px]">chat</span>
                <span>Get Instant Syllabus on WhatsApp</span>
              </a>

              {/* Form State Alerts */}
              {submitSuccess && (
                <div className="mb-2 p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs font-medium animate-fade-in flex items-start gap-1.5">
                  <span className="material-symbols-outlined text-accent-green text-[15px] shrink-0">check_circle</span>
                  <div>
                    <strong className="block font-semibold">Enquiry Received!</strong>
                    <span>{submitSuccess}</span>
                  </div>
                </div>
              )}

              {submitError && (
                <div className="mb-2 p-2 bg-rose-50 border border-rose-200 rounded-lg text-rose-800 text-xs font-medium animate-fade-in flex items-start gap-1.5">
                  <span className="material-symbols-outlined text-brand-red text-[15px] shrink-0">error</span>
                  <span>{submitError}</span>
                </div>
              )}

              {/* Actual Lead Capture Form */}
              <form onSubmit={handleSubmit} className="space-y-1.5" id="hero-lead-form">
                {/* Full Name */}
                <div>
                  <label className="block text-[11px] text-on-surface mb-0.5 font-semibold">
                    Full Name <span className="text-brand-red">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-2.5 text-text-muted text-[15px]">person</span>
                    <input
                      id="hero-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full h-8.5 pl-8 pr-2.5 rounded-lg bg-surface-container-low text-on-surface text-xs focus:outline-none focus:ring-2 focus:ring-primary-container border border-subtle"
                    />
                  </div>
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="block text-[11px] text-on-surface mb-0.5 font-semibold">
                    Mobile Number <span className="text-brand-red">*</span>
                  </label>
                  <div className="flex items-center">
                    <span className="inline-flex items-center justify-center px-2 h-8.5 rounded-l-lg bg-surface-container text-on-surface text-[11px] shrink-0 border border-r-0 border-subtle font-medium">
                      🇮🇳 +91
                    </span>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="10-digit mobile number"
                      className="w-full h-8.5 px-2.5 rounded-r-lg bg-surface-container-low text-on-surface text-xs focus:outline-none focus:ring-2 focus:ring-primary-container border border-subtle"
                    />
                  </div>
                </div>

                {/* Enquiry Purpose */}
                <div>
                  <label className="block text-[11px] text-on-surface mb-0.5 font-semibold">
                    Enquiry Purpose <span className="text-brand-red">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-2.5 text-text-muted text-[15px]">help</span>
                    <select
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      className="w-full h-8.5 pl-8 pr-7 rounded-lg bg-surface-container-low text-on-surface text-xs focus:outline-none focus:ring-2 focus:ring-primary-container border border-subtle appearance-none cursor-pointer"
                    >
                      <option value="demo">Free Demo Class Registration</option>
                      <option value="fees">Detailed Fee Structure &amp; Installments</option>
                      <option value="counselling">1-on-1 Career Counselling</option>
                      <option value="corporate">Corporate / Campus Training</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-2 text-text-muted pointer-events-none text-[16px]">
                      expand_more
                    </span>
                  </div>
                </div>

                {/* Course Selection */}
                <div>
                  <label className="block text-[11px] text-on-surface mb-0.5 font-semibold">
                    Interested Course <span className="text-brand-red">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-2.5 text-text-muted text-[15px]">school</span>
                    <select
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      className="w-full h-8.5 pl-8 pr-7 rounded-lg bg-surface-container-low text-on-surface text-xs focus:outline-none focus:ring-2 focus:ring-primary-container border border-subtle appearance-none cursor-pointer"
                    >
                      <option value="Full Stack Web Development Master">Full Stack Web Development Master</option>
                      <option value="Freshers IT Master Program">Freshers IT Master Program (Campus to Corporate)</option>
                      <option value="Business Intelligence & Analytics Master">Business Intelligence &amp; Analytics Master</option>
                      <option value="Software Testing & QA Automation Master">Software Testing &amp; QA Automation Master</option>
                      <option value="Cloud Architecture & DevOps Master">Cloud Architecture &amp; DevOps Master</option>
                      <option value="AI, Data Science & GenAI Master">AI, Data Science &amp; GenAI Master</option>
                      <option value="Java Enterprise Engineering">Java Enterprise Engineering</option>
                      <option value="Python Full Stack with AI">Python Full Stack with AI</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-2 text-text-muted pointer-events-none text-[16px]">
                      expand_more
                    </span>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-9.5 bg-primary-container text-on-primary rounded-lg font-label-lg text-xs sm:text-sm hover:bg-secondary transition-all shadow-[0_4px_16px_rgba(0,70,142,0.2)] flex items-center justify-center gap-1.5 font-bold mt-1.5 cursor-pointer disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <span>Submitting Enquiry...</span>
                  ) : (
                    <>
                      <span>Request Free Counselling &amp; Syllabus</span>
                      <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                    </>
                  )}
                </button>
              </form>

              {/* Privacy and Response Guarantee */}
              <div className="mt-1.5 pt-1 border-t border-subtle flex items-center justify-between font-label-md text-[10px] text-text-muted">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[13px] text-accent-green">lock</span>
                  <span>100% Confidential • No Spam Guarantee</span>
                </div>
                <span>⚡ Avg callback: &lt;15 mins</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
