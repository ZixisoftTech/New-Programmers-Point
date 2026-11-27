import React from 'react';
import { notFound } from 'next/navigation';
import { fetchDynamicCoursePreview } from '@/lib/api';
import { adaptCourseData } from '@/lib/courseAdapter';
import CoursePageTemplate from '@/components/course/CoursePageTemplate';
import Link from 'next/link';

interface PreviewPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ token?: string }>;
}

export default async function CoursePreviewPage({ params, searchParams }: PreviewPageProps) {
  const { id } = await params;
  const { token } = await searchParams;

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-gray-100">
          <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
            !
          </div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">Unauthorized Preview Access</h1>
          <p className="text-sm text-gray-600 mb-6">
            A valid administrative preview token is required to view unpublished drafts.
          </p>
          <Link
            href="/admin/login"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition"
          >
            Log in to Admin Panel
          </Link>
        </div>
      </div>
    );
  }

  const dynamicDoc = await fetchDynamicCoursePreview(id, token);

  if (!dynamicDoc) {
    notFound();
  }

  const courseData = adaptCourseData(dynamicDoc);

  return (
    <div>
      {/* Admin Draft Preview Indicator Banner */}
      <aside aria-label="Admin Draft Preview Mode" className="bg-amber-500 text-slate-900 px-4 py-2 text-center text-xs sm:text-sm font-bold flex items-center justify-center gap-3 sticky top-0 z-50 shadow-md">
        <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
        <span>ADMIN CMS PREVIEW MODE — You are viewing unpublished draft revisions.</span>
        <Link
          href={`/admin/courses/${id}`}
          className="ml-4 underline hover:text-white transition"
        >
          Return to Editor
        </Link>
      </aside>

      <CoursePageTemplate data={courseData} />
    </div>
  );
}
