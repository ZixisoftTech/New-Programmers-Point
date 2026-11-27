import React from 'react';
import Link from 'next/link';
import { Home, BookOpen, Phone } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 px-4 bg-pp-bg text-center">
      <div className="max-w-md bg-white p-8 sm:p-10 rounded-2xl border border-pp-border shadow-xl">
        <div className="text-6xl font-extrabold text-pp-maroon mb-2">404</div>
        <h1 className="text-2xl font-bold text-pp-text mb-3">Page Not Found</h1>
        <p className="text-xs sm:text-sm text-pp-text-muted mb-8 leading-relaxed">
          The course or resource you are looking for may have been updated or moved. Explore our active programs below.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-pp-blue hover:bg-pp-blue-dark text-white font-bold text-xs px-5 py-3 rounded-lg shadow transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>

          <Link
            href="/courses"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-pp-border hover:border-pp-blue text-pp-text hover:text-pp-blue font-bold text-xs px-5 py-3 rounded-lg transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>View All Courses</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
