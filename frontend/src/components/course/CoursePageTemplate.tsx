'use client';

import React from 'react';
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
          source: contextTitle || 'Course Detail Page',
          title: extra?.title,
          subtitle: extra?.subtitle,
          course: data.name,
          intention: extra?.intention || 'demo',
          syllabusUrl: extra?.syllabusUrl || data.syllabusPdfUrl || data.hero.syllabusPdfUrl || '/downloads/full-stack-web-development-syllabus.pdf',
          buttonText: extra?.buttonText,
        },
      });
      window.dispatchEvent(event);
    }
  };

  return (
    <div className="min-h-screen bg-surface-white text-on-surface antialiased flex flex-col selection:bg-primary selection:text-white pb-16 lg:pb-0 w-full max-w-full overflow-x-clip">
      <main className="flex-1 w-full max-w-full overflow-x-clip">
        {/* 1. Hero Section with Lead Form & Feature Highlights */}
        <CourseHero hero={data.hero} onOpenEnquiryModal={handleOpenLeadModal} />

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

        {/* 18. Final Conversion CTA */}
        <CourseFinalCTA ctaData={data.finalCta} onOpenEnquiryModal={handleOpenLeadModal} />
      </main>

      {/* 19. Mobile Sticky Bottom Action Bar */}
      <CourseStickyMobileBar onOpenEnquiryModal={handleOpenLeadModal} />
    </div>
  );
}
