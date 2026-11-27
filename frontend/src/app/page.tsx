import React from 'react';
import StitchHero from '@/components/stitch/StitchHero';
import StitchTrustMetrics from '@/components/stitch/StitchTrustMetrics';
import StitchCoursesHub from '@/components/stitch/StitchCoursesHub';
import StitchCourseFinder from '@/components/stitch/StitchCourseFinder';
import StitchWhyChoose from '@/components/stitch/StitchWhyChoose';
import StitchLearningEngine from '@/components/stitch/StitchLearningEngine';
import StitchStudentCapstones from '@/components/stitch/StitchStudentCapstones';
import StitchTestimonials from '@/components/stitch/StitchTestimonials';
import StitchBatchSchedule from '@/components/stitch/StitchBatchSchedule';
import StitchCampuses from '@/components/stitch/StitchCampuses';
import StitchCorporateBanner from '@/components/stitch/StitchCorporateBanner';
import StitchTechBlogs from '@/components/stitch/StitchTechBlogs';
import StitchFAQ from '@/components/stitch/StitchFAQ';
import StitchFinalCTA from '@/components/stitch/StitchFinalCTA';

export const revalidate = 60; // ISR revalidation every 60 seconds

export default async function HomePage() {
  return (
    <>
      <StitchHero />
      <StitchTrustMetrics />
      <StitchCoursesHub />
      <StitchCourseFinder />
      <StitchWhyChoose />
      <StitchLearningEngine />
      <StitchStudentCapstones />
      <StitchTestimonials />
      <StitchBatchSchedule />
      <StitchCampuses />
      <StitchCorporateBanner />
      <StitchTechBlogs />
      <StitchFAQ />
      <StitchFinalCTA />
    </>
  );
}
