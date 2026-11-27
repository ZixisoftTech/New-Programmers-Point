import React from 'react';
import type { Metadata } from 'next';
import { fetchCourses } from '@/lib/api';
import CourseCatalog from '@/components/CourseCatalog';
import LeadBanner from '@/components/LeadBanner';
import FAQSection from '@/components/FAQSection';

export const metadata: Metadata = {
  title: 'All IT Training Courses in Indore | Full Stack, Python, Java & AI',
  description:
    'Explore comprehensive job-oriented IT training courses in Indore at Programmers Point. MERN Full Stack, Python Data Science, Java Spring Boot, Cloud & Software Testing.',
  alternates: {
    canonical: '/courses',
  },
};

export const revalidate = 60;

export default async function CoursesPage() {
  const courses = await fetchCourses();

  return (
    <div className="pt-6">
      <div className="bg-pp-blue text-white py-12 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl sm:text-5xl font-extrabold mb-3">All IT Career Programs</h1>
        <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto">
          Industry-aligned curricula with hands-on live projects, personalized mentorship, and 100% placement support in Indore.
        </p>
      </div>

      <CourseCatalog
        initialCourses={courses}
        title="Browse All Programs"
        subtitle="Filter by technology or search for your dream domain."
      />

      <LeadBanner />
      <FAQSection />
    </div>
  );
}
