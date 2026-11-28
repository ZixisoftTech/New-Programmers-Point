'use client';

import React from 'react';
import Link from 'next/link';
import CourseSubNav from './CourseSubNav';
import CourseHero from './CourseHero';
import CourseOverview from './CourseOverview';
import CourseBatchesFees from './CourseBatchesFees';
import CourseWhyLearn from './CourseWhyLearn';
import CourseTechnologies from './CourseTechnologies';
import CourseLearningRoadmap from './CourseLearningRoadmap';
import CourseCurriculum from './CourseCurriculum';
import CourseProjects from './CourseProjects';
import CourseCertification from './CourseCertification';
import CourseAudience from './CourseAudience';
import CoursePedagogy from './CoursePedagogy';
import CourseTrainer from './CourseTrainer';
import CoursePlacementCell from './CoursePlacementCell';
import CourseCorporateBanner from './CourseCorporateBanner';
import CourseReviews from './CourseReviews';
import CourseFAQ from './CourseFAQ';
import CourseFinalCTA from './CourseFinalCTA';
import CourseStickyMobileBar from './CourseStickyMobileBar';
import { FullStackCoursePageData } from '@/data/fullStackCourseData';

interface CoursePageTemplateProps {
  data: FullStackCoursePageData;
}

export default function CoursePageTemplate({ data }: CoursePageTemplateProps) {
  const handleOpenLeadModal = (contextTitle?: string, extra?: any) => {
    if (typeof window !== 'undefined') {
      const event = new CustomEvent('open-lead-modal', {
        detail: {
          courseName: data.name,
          source: contextTitle || (data.cityContext ? `${data.cityContext.cityName} Course Page` : 'Course Detail Page'),
          title: extra?.title,
          subtitle: extra?.subtitle,
          course: data.name,
          intention: extra?.intention || 'demo',
          syllabusUrl: extra?.syllabusUrl || data.syllabusPdfUrl || data.hero.syllabusPdfUrl || '/downloads/full-stack-web-development-syllabus.pdf',
          buttonText: extra?.buttonText,
          courseId: data._id || data.cityContext?.courseId,
          cityId: data.cityContext?.cityId,
          courseCityMappingId: data.cityContext?.courseCityMappingId,
          trainingCentreId: data.cityContext?.offlineAvailable ? data.cityContext?.centres?.[0]?._id : undefined,
          cityName: data.cityContext?.cityName,
          offlineAvailable: data.cityContext ? data.cityContext.offlineAvailable : true,
        },
      });
      window.dispatchEvent(event);
    }
  };

  return (
    <div className="min-h-screen bg-surface-white text-on-surface antialiased flex flex-col selection:bg-primary selection:text-white pb-16 lg:pb-0 w-full max-w-full overflow-x-clip">
      <main className="flex-1 w-full max-w-full overflow-x-clip">
        {/* 1. Hero Section with Lead Form & Feature Highlights */}
        <CourseHero
          hero={data.hero}
          courseName={data.name}
          courseId={data._id || data.cityContext?.courseId}
          cityContext={data.cityContext}
          onOpenEnquiryModal={handleOpenLeadModal}
        />

        {/* 2. Sticky Course Sub-Navigation Bar (placed below Hero, pins to top on scroll) */}
        <CourseSubNav onOpenEnquiryModal={handleOpenLeadModal} />

        {/* 3. Quick Facts & Course Overview */}
        <CourseOverview
          quickFacts={data.quickFacts}
          overviewCards={data.overviewCards}
          onOpenEnquiryModal={handleOpenLeadModal}
        />

        {/* 4. Batches & Interactive EMI Calculator */}
        <CourseBatchesFees
          batches={data.batches}
          feesAndEmi={data.feesAndEmi}
          onOpenEnquiryModal={handleOpenLeadModal}
        />

        {/* 5. Why Master Full Stack in 2025 */}
        <CourseWhyLearn reasons={data.whyLearn} header={data.whyLearnHeader} />

        {/* 6. Technologies & Frameworks */}
        <CourseTechnologies technologies={data.technologies} />

        {/* 7. 6-Stage Learning Roadmap */}
        <CourseLearningRoadmap roadmap={data.roadmap} header={data.roadmapHeader} />

        {/* 8. Comprehensive 8-Module Curriculum */}
        <CourseCurriculum curriculum={data.curriculum} onOpenEnquiryModal={handleOpenLeadModal} />

        {/* 9. Production-Grade Capstones */}
        <CourseProjects projects={data.capstoneProjects} onOpenEnquiryModal={handleOpenLeadModal} />

        {/* 10. Industry-Recognized Certification */}
        <CourseCertification
          certification={data.certification}
          onOpenEnquiryModal={handleOpenLeadModal}
        />

        {/* 11. Target Audience / Who Should Enroll */}
        <CourseAudience audience={data.whoShouldJoin} header={data.audienceHeader} />

        {/* 12. 4-Stage Pedagogical Methodology */}
        <CoursePedagogy pedagogy={data.pedagogy} />

        {/* 13. Lead Instructor & Enterprise Architect */}
        <CourseTrainer trainer={data.trainer} onOpenEnquiryModal={handleOpenLeadModal} />

        {/* 14. Placement Cell & Corporate Network */}
        <CoursePlacementCell
          roles={data.placement.roles}
          hiringPartners={data.placement.hiringPartners}
          hiringPartnersHeading={data.placement.hiringPartnersHeading}
          hiringPartnersTag={data.placement.hiringPartnersTag}
          onOpenEnquiryModal={handleOpenLeadModal}
        />

        {/* 15. Corporate Training & Group Discounts */}
        <CourseCorporateBanner
          corporateOffers={data.corporateOffers}
          onOpenEnquiryModal={handleOpenLeadModal}
        />

        {/* 16. Verified Student Testimonials */}
        <CourseReviews reviews={data.reviews} />

        {/* 17. FAQ Accordion with Schema.org FAQPage */}
        <CourseFAQ faqs={data.faqs} onOpenEnquiryModal={handleOpenLeadModal} />

        {/* 17b. Multi-City Internal Linking & Learning Resources */}
        {(data.cityContext || (data.availableCities && data.availableCities.length > 0) || (data.relatedCourses && data.relatedCourses.length > 0)) && (
          <section className="w-full py-6 sm:py-8 bg-surface border-t border-subtle">
            <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-5 text-xs">
              {data.cityContext && (
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-surface-white border border-subtle">
                  <div>
                    <span className="font-bold text-primary block text-sm">
                      Viewing {data.name} in {data.cityContext.cityName}
                    </span>
                    <span className="text-text-muted">
                      Looking for complete national curriculum overview or all {data.cityContext.cityName} programs?
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/courses/${data.slug}`}
                      className="px-3.5 py-2 rounded-lg bg-primary/10 text-primary font-bold hover:bg-primary/15 transition"
                    >
                      Master Program Page →
                    </Link>
                    <Link
                      href={`/${data.cityContext.citySlug}`}
                      className="px-3.5 py-2 rounded-lg bg-surface-container text-on-surface font-bold hover:text-primary transition"
                    >
                      All {data.cityContext.cityName} Courses →
                    </Link>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {data.availableCities && data.availableCities.length > 0 && !data.cityContext && (
                  <div className="p-4 rounded-xl bg-surface-white border border-subtle space-y-2.5">
                    <h3 className="font-extrabold text-sm text-primary">Available Training Locations</h3>
                    <div className="flex flex-wrap gap-2">
                      {data.availableCities.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/${c.slug}/${data.slug}`}
                          className="px-2.5 py-1 rounded-lg bg-surface-container hover:bg-primary/10 text-on-surface hover:text-primary font-semibold transition"
                        >
                          {data.name} in {c.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {data.relatedCourses && data.relatedCourses.length > 0 && (
                  <div className="p-4 rounded-xl bg-surface-white border border-subtle space-y-2.5">
                    <h3 className="font-extrabold text-sm text-primary">
                      {data.cityContext ? `More Courses in ${data.cityContext.cityName}` : 'Related Career Programs'}
                    </h3>
                    <ul className="space-y-1.5">
                      {data.relatedCourses.map((rc) => (
                        <li key={rc.slug}>
                          <Link
                            href={data.cityContext ? `/${data.cityContext.citySlug}/${rc.slug}` : `/courses/${rc.slug}`}
                            className="text-on-surface-variant hover:text-primary font-semibold transition"
                          >
                            {data.cityContext ? `${rc.name} in ${data.cityContext.cityName}` : rc.name} →
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {data.relatedBlogs && data.relatedBlogs.length > 0 && (
                  <div className="p-4 rounded-xl bg-surface-white border border-subtle space-y-2.5">
                    <h3 className="font-extrabold text-sm text-primary">Recommended Career Guides</h3>
                    <ul className="space-y-1.5">
                      {data.relatedBlogs.map((b) => (
                        <li key={b.slug}>
                          <Link href={`/blogs/${b.slug}`} className="text-on-surface-variant hover:text-primary font-semibold transition">
                            {b.title} →
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* 18. Final Conversion CTA */}
        <CourseFinalCTA
          ctaData={data.finalCta}
          courseName={data.name}
          courseId={data._id || data.cityContext?.courseId}
          cityContext={data.cityContext}
          onOpenEnquiryModal={handleOpenLeadModal}
        />
      </main>

      {/* 19. Mobile Sticky Bottom Action Bar */}
      <CourseStickyMobileBar onOpenEnquiryModal={handleOpenLeadModal} />
    </div>
  );
}
