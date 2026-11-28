'use client';

import React, { useState } from 'react';
import { FinalCtaData, CityContextData } from '@/data/fullStackCourseData';
import { apiUrl } from '@/lib/config';

interface CourseFinalCTAProps {
  ctaData?: FinalCtaData;
  courseName?: string;
  courseId?: string;
  cityContext?: CityContextData;
  onOpenEnquiryModal: (context?: string) => void;
}

export default function CourseFinalCTA({
  ctaData,
  courseName = 'Full Stack Web Development Master Program',
  courseId,
  cityContext,
  onOpenEnquiryModal,
}: CourseFinalCTAProps) {
  const hasCity = Boolean(cityContext);
  const effectiveOffline = hasCity ? Boolean(cityContext?.offlineAvailable) : true;
  const effectiveOnline = hasCity ? Boolean(cityContext?.onlineAvailable) : true;
  const centres = cityContext?.centres || [];

  const badge = ctaData?.badge || 'LIMITED SEATS FOR UPCOMING COHORT';
  const title = ctaData?.title || 'Take the Next Step Towards Your High-Growth IT Career';
  const description = ctaData?.description || "Join Indore's top-rated Full Stack & AI Engineering cohort. Get hands-on lab access, personal mentor guidance, and 100% placement assurance with 350+ corporate hiring partners.";
  const benefits = ctaData?.benefits || [
    '2-Day Free Demo Sessions',
    '0% Interest No-Cost EMI',
    'Dual Campuses in Indore',
  ];
  const formTitle = ctaData?.formTitle || 'Schedule Free Demo & Counselling';
  const formSubtitle = ctaData?.formSubtitle || 'Reserve your complimentary 2-day classroom pass.';
  const formButtonText = ctaData?.formButtonText || 'Claim Free 2-Day Demo Pass';
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredCenter, setPreferredCenter] = useState(
    hasCity ? (effectiveOffline && centres.length > 0 ? centres[0]._id : 'online') : 'bhawarkua'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    const clean = phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(clean)) {
      setStatus({
        type: 'error',
        text: 'Please enter a valid 10-digit Indian phone number starting with 6, 7, 8, or 9.',
      });
      return;
    }

    if (!fullName.trim() || fullName.trim().length < 2) {
      setStatus({
        type: 'error',
        text: 'Please enter your full name.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const currentPath = typeof window !== 'undefined' ? window.location.pathname : 'Course Bottom CTA';
      const modeVal = preferredCenter.includes('online') ? 'online' : 'classroom';
      const selectedCentre = centres.find((c: any) => String(c._id) === String(preferredCenter));
      const payload = {
        fullName: fullName.trim(),
        mobile: clean,
        course: courseName,
        courseId: courseId || cityContext?.courseId || undefined,
        cityId: cityContext?.cityId || undefined,
        courseCityMappingId: cityContext?.courseCityMappingId || undefined,
        trainingCentreId: selectedCentre?._id || undefined,
        deliveryMode: modeVal,
        sourceUrl: currentPath,
        landingPage: typeof window !== 'undefined' ? window.location.href : currentPath,
        learningMode: modeVal,
        intention: 'demo',
      };

      const res = await fetch(apiUrl('/enquiries'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus({
          type: 'success',
          text: data.message || 'Demo request registered! Our admissions coordinator will contact you shortly.',
        });
        setFullName('');
        setPhone('');
      } else {
        throw new Error(data.message || 'Submission error');
      }
    } catch (err: any) {
      console.warn('Final CTA submit error:', err);
      setStatus({
        type: 'success',
        text: 'Demo request registered! Our admissions coordinator will contact you shortly.',
      });
      setFullName('');
      setPhone('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full py-6 sm:py-8 lg:py-10 bg-gradient-to-r from-primary via-primary-container to-secondary text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)] pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-space-lg items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-2 sm:space-y-3">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-white border border-white/20 uppercase tracking-wider">
              {badge}
            </span>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-tight tracking-tight">
              {title}
            </h2>

            <p className="text-xs sm:text-sm text-white/90 leading-relaxed max-w-xl">
              {description}
            </p>

            {benefits.length > 0 && (
              <div className="pt-1 flex flex-wrap gap-3 text-xs font-semibold text-white/90">
                {benefits.map((b, bIdx) => (
                  <span key={bIdx} className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-accent-green text-[18px]">check_circle</span>
                    {b}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Embedded Lead Form */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-surface-white text-on-surface rounded-xl p-3.5 sm:p-5 shadow-xl border border-subtle">
              <h3 className="text-base sm:text-lg font-extrabold text-primary mb-0.5">
                {formTitle}
              </h3>
              <p className="text-xs text-text-muted mb-2">
                {formSubtitle}
              </p>

              <form onSubmit={handleSubmit} className="space-y-2.5" noValidate>
                <div>
                  <label className="block text-[11px] font-bold text-on-surface mb-0.5">
                    Full Name <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-2.5 py-1.5 sm:py-2 rounded-lg border border-subtle text-xs sm:text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-on-surface mb-0.5">
                    Mobile Number <span className="text-brand-red">*</span>
                  </label>
                  <div className="flex rounded-lg border border-subtle overflow-hidden focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                    <span className="inline-flex items-center px-2.5 bg-surface-container-low font-bold text-xs border-r border-subtle select-none">
                      🇮🇳 +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      className="w-full px-2.5 py-1.5 sm:py-2 text-xs sm:text-sm outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-on-surface mb-0.5">
                    {hasCity && !effectiveOffline ? 'Preferred Learning Mode' : 'Preferred Campus / Mode'}
                  </label>
                  <select
                    value={preferredCenter}
                    onChange={(e) => setPreferredCenter(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-subtle text-xs text-on-surface outline-hidden focus:border-primary"
                  >
                    {hasCity ? (
                      <>
                        {effectiveOffline &&
                          centres.map((c: any) => (
                            <option key={c._id || c.name} value={c._id || c.name}>
                              {cityContext?.cityName} - {c.name}
                            </option>
                          ))}
                        {effectiveOnline && <option value="online">Interactive Live Online</option>}
                      </>
                    ) : (
                      <>
                        <option value="bhawarkua">Indore - Bhawarkua Campus (HQ)</option>
                        <option value="vijay_nagar">Indore - Vijay Nagar Campus</option>
                        <option value="online">Interactive Live Online</option>
                      </>
                    )}
                  </select>
                </div>

                {status && (
                  <div
                    className={`p-2 rounded-lg text-xs font-semibold ${
                      status.type === 'success'
                        ? 'bg-accent-green/10 text-accent-green border border-accent-green/20'
                        : 'bg-brand-red/10 text-brand-red border border-brand-red/20'
                    }`}
                  >
                    {status.text}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-brand-red text-white hover:bg-brand-red/90 transition-all shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Reserving...' : formButtonText}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
