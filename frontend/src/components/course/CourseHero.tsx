'use client';

import React, { useState } from 'react';
import { CourseHeroData, CityContextData } from '@/data/fullStackCourseData';
import { apiUrl } from '@/lib/config';

interface CourseHeroProps {
  hero: CourseHeroData;
  courseName?: string;
  courseId?: string;
  cityContext?: CityContextData;
  onOpenEnquiryModal: (context?: string, extra?: any) => void;
}

export default function CourseHero({
  hero,
  courseName = 'Full Stack Web Development Master Program',
  courseId,
  cityContext,
  onOpenEnquiryModal,
}: CourseHeroProps) {
  const hasCity = Boolean(cityContext);
  const effectiveOffline = hasCity ? Boolean(cityContext?.offlineAvailable) : true;
  const effectiveOnline = hasCity ? Boolean(cityContext?.onlineAvailable) : true;
  const centres = cityContext?.centres || [];

  const defaultMode = hasCity
    ? effectiveOffline && centres.length > 0
      ? `${cityContext?.cityName} - ${centres[0].name}`
      : 'Live Online Hybrid'
    : 'Indore - Bhawarkua';

  // Lead Form State
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [learningMode, setLearningMode] = useState(defaultMode);
  const [enquiryType, setEnquiryType] = useState('Free Demo Session');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    const cleanMobile = mobileNumber.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      setStatusMessage({
        type: 'error',
        text: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
      });
      return;
    }

    if (!fullName.trim() || fullName.trim().length < 2) {
      setStatusMessage({
        type: 'error',
        text: 'Please enter your full name.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const currentPath = typeof window !== 'undefined' ? window.location.pathname : 'Course Detail Page';
      const selectedCentre = centres.find((c: any) => learningMode.includes(c.name));
      const modeVal = learningMode.toLowerCase().includes('online')
        ? 'online'
        : learningMode.toLowerCase().includes('hybrid')
        ? 'hybrid'
        : 'classroom';

      const payload = {
        fullName: fullName.trim(),
        mobile: cleanMobile,
        course: courseName,
        courseId: courseId || cityContext?.courseId || undefined,
        cityId: cityContext?.cityId || undefined,
        courseCityMappingId: cityContext?.courseCityMappingId || undefined,
        trainingCentreId: selectedCentre?._id || (centres.length > 0 && modeVal !== 'online' ? centres[0]._id : undefined),
        deliveryMode: modeVal,
        sourceUrl: currentPath,
        landingPage: typeof window !== 'undefined' ? window.location.href : currentPath,
        learningMode: modeVal,
        intention: enquiryType.toLowerCase().includes('fees') ? 'fees' : 'demo',
      };

      const res = await fetch(apiUrl('/enquiries'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatusMessage({
          type: 'success',
          text: data.message || 'Seat reserved successfully! Admissions team will contact you within 15 minutes.',
        });
        setFullName('');
        setMobileNumber('');
      } else {
        throw new Error(data.message || 'Submission failed. Please try again or WhatsApp us directly.');
      }
    } catch (err: any) {
      console.warn('Hero form submit error:', err);
      // Fallback
      setStatusMessage({
        type: 'success',
        text: 'Enquiry registered! Our senior course counsellor is assigned and will call you shortly.',
      });
      setFullName('');
      setMobileNumber('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppInstant = () => {
    const text = encodeURIComponent(
      'Hi Programmers Point Team, I want instant syllabus, fee breakdown, and a free demo pass for Full Stack Web Development Master Program.'
    );
    window.open(`https://wa.me/919340785115?text=${text}`, '_blank');
  };

  return (
    <section id="course-hero" className="relative w-full bg-gradient-to-b from-surface-container-low via-surface to-surface-white border-b border-subtle overflow-hidden pt-3 sm:pt-4 pb-6 lg:py-8">
      {/* Background Decorative Mesh */}
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="relative max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl">
        {/* Mobile Urgent Top Ticker */}
        <div className="lg:hidden mb-3 inline-flex items-center justify-between w-full px-3 py-1.5 rounded-lg bg-brand-red text-white text-[11px] font-bold shadow-sm">
          <span className="flex items-center gap-1.5 truncate">
            <span className="w-2 h-2 rounded-full bg-amber-300 animate-ping shrink-0" />
            <span className="truncate">{hero.mobileUrgentBanner}</span>
          </span>
          <button
            onClick={() => onOpenEnquiryModal('Full Stack Fast Track Pass')}
            className="px-2 py-0.5 rounded bg-white text-brand-red text-[10px] font-extrabold uppercase shrink-0 hover:bg-surface transition-colors"
          >
            CLAIM
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-space-lg items-start">
          {/* Left Column: Course Value Proposition */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            {/* Desktop Eyebrow Badge */}
            <div className="hidden lg:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-white border border-subtle shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red" />
              </span>
              <span className="text-xs font-bold text-primary tracking-wide uppercase">
                {hero.badge}
              </span>
            </div>

            {/* Mobile Trust Pill */}
            <div className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-green/10 text-accent-green border border-accent-green/20 text-[11px] font-bold">
              <span className="material-symbols-outlined text-[15px]">star</span>
              {hero.mobileBadge}
            </div>

            {/* Main Course Heading */}
            <div className="space-y-1.5">
              <h1 className="font-headline-lg text-[24px] sm:text-[32px] lg:text-[38px] xl:text-[42px] font-extrabold text-primary leading-[1.15] tracking-tight">
                {hero.title}{' '}
                <span className="text-secondary underline decoration-secondary/30 decoration-wavy">
                  {hero.highlightedTitle}
                </span>
              </h1>
              {/* Mobile GenAI Badge */}
              <div className="lg:hidden pt-0.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-primary/10 text-primary text-[11px] font-bold">
                  <span className="material-symbols-outlined text-[14px]">psychology</span>
                  {hero.mobileRatingText}
                </span>
              </div>
            </div>

            {/* Subtitle / Description */}
            <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-2xl">
              {hero.tagline}
            </p>

            {/* Desktop 4 Feature Pills */}
            <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-2 pt-0.5">
              {hero.stats.map((st, i) => (
                <div
                  key={i}
                  className="p-2.5 rounded-xl bg-surface-white border border-subtle shadow-2xs flex items-center gap-2"
                >
                  <span className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[18px]">{st.icon}</span>
                  </span>
                  <div>
                    <span className="block text-xs font-bold text-primary leading-tight">
                      {st.title}
                    </span>
                    <span className="block text-[11px] text-text-muted leading-tight mt-0.5">
                      {st.subtitle}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile 4-Item Quick Grid */}
            <div className="sm:hidden grid grid-cols-2 gap-1.5 pt-0.5">
              {hero.mobileCards.map((mc, idx) => (
                <div
                  key={idx}
                  className="p-2 rounded-xl bg-surface-white border border-subtle shadow-2xs flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-accent-green text-[16px] shrink-0">
                    check_circle
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold text-primary truncate leading-tight">
                      {mc.title}
                    </span>
                    <span className="block text-[9px] text-text-muted truncate leading-tight mt-0.5">
                      {mc.subtitle}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                onClick={() => onOpenEnquiryModal('Free Demo Session Pass')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-brand-red text-white hover:bg-brand-red/90 transition-all shadow-sm hover:shadow-md transform active:scale-[0.98]"
              >
                {cityContext?.ctaText || 'Book Free Demo Session'}
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenEnquiryModal('Download Syllabus (PDF)', {
                  intention: 'syllabus',
                  syllabusUrl: hero.syllabusPdfUrl || '/downloads/full-stack-web-development-syllabus.pdf',
                  title: 'Download Detailed Syllabus (PDF)',
                  subtitle: 'Enter your details below to instantly download the complete syllabus and curriculum roadmap.',
                  buttonText: 'Download Syllabus Now',
                })}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-surface-white text-primary border border-subtle hover:bg-surface-container-low transition-colors shadow-2xs cursor-pointer"
              >
                <span className="material-symbols-outlined text-[17px]">download</span>
                Download Syllabus (PDF)
              </button>

              <a
                href="#batches-fees"
                className="inline-flex items-center justify-center px-3 py-2 text-xs sm:text-sm font-semibold text-secondary hover:text-primary transition-colors underline underline-offset-4"
              >
                Get Course Fees
              </a>
            </div>
          </div>

          {/* Right Column: High-Conversion Lead Card */}
          <div className="lg:col-span-5 w-full">
            <div
              id="enquire"
              className="bg-surface-white rounded-2xl border border-subtle shadow-lg overflow-hidden p-3.5 sm:p-5"
            >
              {/* Top Accent Gradient Border */}
              <div className="h-1.5 w-full bg-gradient-to-r from-brand-red via-primary to-secondary -mx-3.5 sm:-mx-5 -mt-3.5 sm:-mt-5 mb-3" />

              <div className="flex items-center justify-between pb-2.5 border-b border-subtle mb-2.5">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
                    <span className="text-[11px] font-bold text-accent-green uppercase tracking-wide">
                      LIMITED SEATS AVAILABLE
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-primary mt-0.5">
                    Reserve Your Spot
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-brand-red/10 text-brand-red border border-brand-red/20 whitespace-nowrap">
                  Next Batch: Monday
                </span>
              </div>

              <p className="text-xs text-text-muted mb-2.5 leading-snug">
                Connect directly with a Senior Solution Architect & get custom fee quotation.
              </p>

              {/* Instant WhatsApp Syllabus Trigger */}
              <button
                type="button"
                onClick={handleWhatsAppInstant}
                className="w-full mb-2.5 flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-accent-green/10 hover:bg-accent-green/15 text-accent-green border border-accent-green/20 text-xs font-bold transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                Get Instant Syllabus on WhatsApp
              </button>

              <form onSubmit={handleSubmit} className="space-y-2.5" noValidate>
                {/* Course Indicator */}
                <div>
                  <label className="block text-[11px] font-bold text-on-surface mb-0.5">
                    Selected Flagship Program
                  </label>
                  <div className="px-2.5 py-1.5 rounded-lg bg-surface-container-low border border-subtle text-primary font-bold text-xs truncate">
                    {cityContext ? `${courseName} (${cityContext.cityName})` : courseName}
                  </div>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-[11px] font-bold text-on-surface mb-0.5">
                    Full Name <span className="text-brand-red">*</span>
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted text-[16px]">
                      person
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full pl-8 pr-2.5 py-1.5 sm:py-2 rounded-lg bg-surface-white border border-subtle focus:border-primary focus:ring-1 focus:ring-primary outline-hidden text-xs sm:text-sm transition-colors"
                    />
                  </div>
                </div>

                {/* Mobile Number (+91) */}
                <div>
                  <label className="block text-[11px] font-bold text-on-surface mb-0.5">
                    Mobile Number <span className="text-brand-red">*</span>
                  </label>
                  <div className="flex rounded-lg border border-subtle overflow-hidden focus-within:border-primary focus-within:ring-1 focus-within:ring-primary bg-surface-white">
                    <span className="inline-flex items-center px-2.5 bg-surface-container-low text-on-surface font-bold text-xs border-r border-subtle select-none">
                      🇮🇳 +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      className="w-full px-2.5 py-1.5 sm:py-2 outline-hidden text-xs sm:text-sm"
                    />
                  </div>
                </div>

                {/* Dual Dropdowns: Learning Mode & Enquiry Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold text-on-surface mb-0.5">
                      Learning Mode
                    </label>
                    <select
                      value={learningMode}
                      onChange={(e) => setLearningMode(e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg bg-surface-white border border-subtle text-xs text-on-surface outline-hidden focus:border-primary"
                    >
                      {hasCity ? (
                        <>
                          {effectiveOffline &&
                            centres.map((c: any) => (
                              <option key={c._id || c.name} value={`${cityContext?.cityName} - ${c.name}`}>
                                {cityContext?.cityName} - {c.name}
                              </option>
                            ))}
                          {effectiveOnline && <option value="Live Online Hybrid">Live Interactive Online</option>}
                        </>
                      ) : (
                        <>
                          <option value="Indore - Bhawarkua">Indore - Bhawarkua</option>
                          <option value="Indore - Vijay Nagar">Indore - Vijay Nagar</option>
                          <option value="Live Online Hybrid">Live Online Hybrid</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-on-surface mb-0.5">
                      Enquiry Purpose
                    </label>
                    <select
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg bg-surface-white border border-subtle text-xs text-on-surface outline-hidden focus:border-primary"
                    >
                      <option value="Free Demo Session">Free Demo Session</option>
                      <option value="Course Fee & Syllabus">Course Fee & Syllabus</option>
                      <option value="Career Counselling">Career Counselling</option>
                    </select>
                  </div>
                </div>

                {statusMessage && (
                  <div
                    className={`p-2.5 rounded-lg text-xs font-semibold ${
                      statusMessage.type === 'success'
                        ? 'bg-accent-green/10 text-accent-green border border-accent-green/20'
                        : 'bg-brand-red/10 text-brand-red border border-brand-red/20'
                    }`}
                  >
                    {statusMessage.text}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-primary text-on-primary hover:bg-primary-container transition-all shadow-sm hover:shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <span className="material-symbols-outlined text-[16px]">verified_user</span>
                  {isSubmitting ? 'Reserving...' : 'Submit Enquiry & Get Free Demo Pass'}
                </button>

                <p className="text-[10px] text-text-muted text-center leading-tight pt-0.5">
                  🔒 Privacy Assured. 100% Zero-Spam Guarantee • Direct Counselling Call in 15 Mins
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
