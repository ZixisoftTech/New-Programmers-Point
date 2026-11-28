'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import LeadForm from '@/components/LeadForm';

interface CityLandingTemplateProps {
  city: any;
  centres: any[];
  mappings: any[];
  categories: any[];
  blogs: any[];
}

export default function CityLandingTemplate({
  city,
  centres,
  mappings,
  categories,
  blogs,
}: CityLandingTemplateProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const hasOffline = Boolean(city.offlineAvailable && centres && centres.length > 0);
  const hasOnline = city.onlineAvailable !== false;

  const h1Text = city.seo?.h1 || `IT Training & Software Courses in ${city.name}`;
  const introHeading = city.introHeading || `Job-Oriented Tech Education in ${city.name}, ${city.state}`;

  const filteredMappings =
    selectedCategory === 'all'
      ? mappings
      : mappings.filter((m: any) => {
          const catSlug = m.courseId?.categoryId?.slug || m.courseId?.category;
          return catSlug === selectedCategory;
        });

  const handleOpenDemoModal = (courseName?: string, sourceLabel?: string) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-lead-modal', {
          detail: {
            title: courseName
              ? `Enquire: ${courseName} (${city.name})`
              : `Book Free Demo Session — ${city.name}`,
            course: courseName || (mappings[0]?.courseId?.name || 'Full Stack MERN Development'),
            intention: 'demo',
            cityId: city._id,
            cityName: city.name,
            offlineAvailable: hasOffline,
            trainingCentreId: hasOffline ? centres[0]?._id : undefined,
            source: sourceLabel || `City Landing Page: ${city.name}`,
          },
        })
      );
    }
  };

  const localTrainers = city.localTrainerIds || [];
  const localReviews = city.localReviewIds || [];
  const localBatches = city.localBatchIds || [];
  const faqs = city.faqs || [];

  return (
    <div className="min-h-screen bg-surface-white text-on-surface antialiased">
      {/* 1. City Hero & Enquiry Card */}
      <section className="relative bg-gradient-to-b from-surface-container-low via-surface to-surface-white border-b border-subtle pt-6 pb-10 lg:py-12">
        <div className="max-w-[1240px] mx-auto px-gutter">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="text-xs text-text-muted mb-4 flex items-center gap-1.5">
            <Link href="/" className="hover:text-primary font-medium">
              Home
            </Link>
            <span>/</span>
            <span className="font-bold text-primary">{city.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Intro */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[15px]">location_on</span>
                  {city.name}, {city.state}
                </span>
                {hasOffline && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
                    <span className="material-symbols-outlined text-[14px]">apartment</span>
                    Offline Classroom ({centres.length} {centres.length === 1 ? 'Centre' : 'Centres'})
                  </span>
                )}
                {hasOnline && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-[11px] font-bold">
                    <span className="material-symbols-outlined text-[14px]">devices</span>
                    Live Interactive Online
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight leading-tight">
                {h1Text}
              </h1>

              <h2 className="text-base sm:text-lg font-bold text-on-surface-variant">
                {introHeading}
              </h2>

              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {city.introduction}
              </p>

              {Array.isArray(city.highlights) && city.highlights.length > 0 && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {city.highlights.map((h: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm font-medium text-on-surface">
                      <span className="material-symbols-outlined text-accent-green text-[18px] shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleOpenDemoModal(undefined, `City Hero CTA: ${city.name}`)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-red text-white text-sm font-bold hover:bg-brand-red/90 transition shadow-sm"
                >
                  Book Free Demo Session
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
                <a
                  href="#city-courses"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-surface-white text-primary border border-subtle text-sm font-bold hover:bg-surface-container-low transition"
                >
                  Explore {mappings.length} Available Courses
                </a>
              </div>
            </div>

            {/* Right City Enquiry Card */}
            <div className="lg:col-span-5">
              <div className="bg-surface-white rounded-2xl border border-subtle shadow-lg p-5 space-y-4">
                <div className="border-b border-subtle pb-3">
                  <span className="text-[11px] font-bold text-accent-green uppercase tracking-wider">
                    FREE CAREER COUNSELLING • {city.name.toUpperCase()}
                  </span>
                  <h3 className="text-lg font-extrabold text-primary mt-0.5">
                    Request Demo &amp; Syllabus in {city.name}
                  </h3>
                  <p className="text-xs text-text-muted mt-0.5">
                    Speak directly with a Programmers Point counsellor for {city.name} batch schedules &amp; fee plans.
                  </p>
                </div>

                <LeadForm
                  initialCourse={mappings[0]?.courseId?.name || 'Full Stack MERN Development'}
                  intention="demo"
                  compact
                  buttonText={`Get ${city.name} Batch Details`}
                  cityId={city._id}
                  cityName={city.name}
                  offlineAvailable={hasOffline}
                  trainingCentreId={hasOffline ? centres[0]?._id : undefined}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Available Courses in City */}
      <section id="city-courses" className="py-10 lg:py-12 bg-surface-white border-b border-subtle">
        <div className="max-w-[1240px] mx-auto px-gutter space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-brand-red uppercase tracking-wider">
                AVAILABLE PROGRAMS IN {city.name.toUpperCase()}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary mt-1">
                Job-Oriented Courses in {city.name}
              </h2>
            </div>

            {/* Category Filter Pills */}
            {categories.length > 0 && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    selectedCategory === 'all'
                      ? 'bg-primary text-white'
                      : 'bg-surface-container text-on-surface-variant hover:text-primary'
                  }`}
                >
                  All Courses ({mappings.length})
                </button>
                {categories.map((cat: any) => (
                  <button
                    key={cat.slug || cat.name}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug || cat.name)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      selectedCategory === (cat.slug || cat.name)
                        ? 'bg-primary text-white'
                        : 'bg-surface-container text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filteredMappings.length === 0 ? (
            <div className="p-8 bg-surface rounded-2xl border border-subtle text-center text-sm text-text-muted">
              No courses matched the selected category in {city.name}.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredMappings.map((m: any) => {
                const course = m.courseId;
                if (!course) return null;
                const cityCourseUrl = `/${city.slug}/${course.slug}`;
                const feeToShow =
                  m.useCustomFee && m.feeOverride?.discountedFee
                    ? m.feeOverride.discountedFee
                    : course.feesAndEmi?.discountedFee;
                const offlineOk = Boolean(m.offlineAvailable && hasOffline);
                const onlineOk = Boolean(m.onlineAvailable && hasOnline);

                return (
                  <div
                    key={m._id}
                    className="bg-surface-white rounded-2xl border border-subtle shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                        <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                          {course.duration || '6 Months'}
                        </span>
                        <span className="text-slate-600">
                          {offlineOk && onlineOk
                            ? 'Classroom + Live Online'
                            : offlineOk
                            ? 'Classroom Training'
                            : 'Live Online Only'}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-primary leading-snug">
                        <Link href={cityCourseUrl} className="hover:underline">
                          {course.name} in {city.name}
                        </Link>
                      </h3>

                      <p className="text-xs text-on-surface-variant line-clamp-3 leading-relaxed">
                        {m.localIntroduction || course.tagline || course.overview}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-subtle space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-700">
                          ★ {course.rating || 4.9} ({course.reviewCount || 850}+ reviews)
                        </span>
                        {feeToShow && (
                          <span className="font-extrabold text-primary">
                            ₹{Number(feeToShow).toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          href={cityCourseUrl}
                          className="flex-1 text-center py-2 px-3 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-container transition"
                        >
                          View Course Details
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleOpenDemoModal(course.name, `City Course Card: ${city.name}`)}
                          className="py-2 px-3 rounded-xl bg-surface-container text-primary border border-subtle text-xs font-bold hover:bg-surface-container-high transition"
                        >
                          Free Demo
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Genuine Physical Centres (Strictly rendered ONLY when offlineAvailable and centres exist) */}
      {hasOffline && (
        <section id="city-centres" className="py-10 lg:py-12 bg-surface border-b border-subtle">
          <div className="max-w-[1240px] mx-auto px-gutter space-y-6">
            <div>
              <span className="text-xs font-bold text-brand-red uppercase tracking-wider">
                GENUINE PHYSICAL TRAINING CENTRES
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary mt-1">
                Programmers Point Campuses in {city.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {centres.map((centre: any) => (
                <div key={centre._id} className="bg-surface-white rounded-2xl border border-subtle p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-primary">{centre.name}</h3>
                    {centre.isHQ && (
                      <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold">
                        HQ Branch
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-on-surface-variant flex items-start gap-2">
                    <span className="material-symbols-outlined text-brand-red text-[18px] shrink-0">location_on</span>
                    <span>
                      {centre.addressLine}
                      {centre.pincode ? ` - ${centre.pincode}` : ''}
                    </span>
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px] text-accent-green">schedule</span>
                      {centre.timings}
                    </span>
                    <a href={`tel:${centre.phone}`} className="flex items-center gap-1 font-bold text-primary hover:underline">
                      <span className="material-symbols-outlined text-[16px]">call</span>
                      {centre.phone}
                    </a>
                  </div>
                  {Array.isArray(centre.facilities) && centre.facilities.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-subtle">
                      {centre.facilities.map((fac: string, fIdx: number) => (
                        <span key={fIdx} className="px-2 py-0.5 bg-surface-container rounded text-[11px] font-medium text-on-surface">
                          {fac}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Upcoming Batches (when available) */}
      {localBatches.length > 0 && (
        <section className="py-10 bg-surface-white border-b border-subtle">
          <div className="max-w-[1240px] mx-auto px-gutter space-y-5">
            <div>
              <span className="text-xs font-bold text-brand-red uppercase tracking-wider">UPCOMING SCHEDULES</span>
              <h2 className="text-2xl font-extrabold text-primary mt-1">
                Upcoming Batches in {city.name}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {localBatches
                .filter((b: any) => (hasOffline ? true : b.mode === 'online' || b.mode === 'hybrid'))
                .map((b: any) => (
                  <div key={b._id} className="p-4 rounded-xl bg-surface border border-subtle space-y-2">
                    <div className="flex justify-between items-center text-[11px] font-bold">
                      <span className="px-2 py-0.5 rounded bg-primary text-white">
                        {hasOffline ? b.mode?.toUpperCase() : 'LIVE ONLINE'}
                      </span>
                      <span className="text-brand-red">{b.seatsStatus || 'Filling Fast'}</span>
                    </div>
                    <h3 className="font-bold text-sm text-primary">{b.name}</h3>
                    <p className="text-xs text-text-muted">{b.days} • {b.timing}</p>
                    <p className="text-xs font-semibold text-on-surface">Starts: {b.startDate}</p>
                    <button
                      type="button"
                      onClick={() => handleOpenDemoModal(undefined, `City Batch Card: ${b.name}`)}
                      className="w-full mt-2 py-2 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary-container transition"
                    >
                      Reserve Demo Seat
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Trainers & Student Testimonials (only where available) */}
      {(localTrainers.length > 0 || localReviews.length > 0) && (
        <section className="py-10 bg-surface border-b border-subtle">
          <div className="max-w-[1240px] mx-auto px-gutter space-y-8">
            {localTrainers.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-extrabold text-primary">
                  Mentors &amp; Architects Teaching {city.name} Cohorts
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {localTrainers.map((t: any) => (
                    <div key={t._id} className="bg-surface-white p-5 rounded-xl border border-subtle space-y-2">
                      <div className="font-extrabold text-base text-primary">{t.name}</div>
                      <div className="text-xs font-bold text-secondary">{t.role} • {t.experience}</div>
                      <p className="text-xs text-on-surface-variant leading-relaxed">{t.bio || t.quote}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {localReviews.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-extrabold text-primary">Verified Alumni Reviews</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {localReviews.map((r: any) => (
                    <div key={r._id} className="bg-surface-white p-5 rounded-xl border border-subtle space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-sm text-primary">{r.name}</span>
                        <span className="text-xs font-bold text-amber-600">{'★'.repeat(r.rating || 5)}</span>
                      </div>
                      <div className="text-[11px] text-text-muted">{r.batchAndRole}</div>
                      <p className="text-xs text-on-surface-variant leading-relaxed">&ldquo;{r.quote}&rdquo;</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6. City FAQs */}
      {faqs.length > 0 && (
        <section className="py-10 bg-surface-white border-b border-subtle">
          <div className="max-w-[1000px] mx-auto px-gutter space-y-5">
            <h2 className="text-2xl font-extrabold text-primary text-center">
              Frequently Asked Questions — {city.name}
            </h2>
            <div className="space-y-2.5">
              {faqs.map((faq: any, idx: number) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="rounded-xl border border-subtle bg-surface overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full text-left px-4 py-3.5 flex items-center justify-between font-bold text-sm text-primary"
                    >
                      <span>{faq.question}</span>
                      <span className="material-symbols-outlined text-[20px]">
                        {isOpen ? 'expand_less' : 'expand_more'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 7. Internal Links: Categories & Learning Guides */}
      <section className="py-8 bg-surface">
        <div className="max-w-[1240px] mx-auto px-gutter grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="bg-surface-white p-5 rounded-xl border border-subtle space-y-3">
            <h3 className="font-extrabold text-sm text-primary">Explore Career Tracks &amp; Categories</h3>
            <div className="flex flex-wrap gap-2">
              <Link href="/courses" className="px-3 py-1.5 rounded-lg bg-surface-container hover:text-primary font-semibold">
                All Master Programs
              </Link>
              {categories.map((cat: any) => (
                <Link
                  key={cat.slug || cat.name}
                  href={`/courses?category=${encodeURIComponent(cat.slug || cat.name)}`}
                  className="px-3 py-1.5 rounded-lg bg-surface-container hover:text-primary font-semibold"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {blogs.length > 0 && (
            <div className="bg-surface-white p-5 rounded-xl border border-subtle space-y-3">
              <h3 className="font-extrabold text-sm text-primary">Engineering Career Guides</h3>
              <ul className="space-y-1.5">
                {blogs.map((b: any) => (
                  <li key={b.slug}>
                    <Link href={`/blogs/${b.slug}`} className="text-primary hover:underline font-medium">
                      {b.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
