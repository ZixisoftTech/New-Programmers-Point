'use client';

import React, { useState, useMemo } from 'react';
import { ICourse } from '@/lib/types';
import CourseCard from './CourseCard';
import { Search, Sparkles } from 'lucide-react';

interface CourseCatalogProps {
  initialCourses: ICourse[];
  title?: string;
  subtitle?: string;
}

export default function CourseCatalog({
  initialCourses,
  title = 'Explore Our Top Programs',
  subtitle = 'Industry-designed curricula with 100% placement support in Indore.',
}: CourseCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Programs' },
    { id: 'mern', label: 'MERN Stack' },
    { id: 'python', label: 'Python & AI' },
    { id: 'java', label: 'Java Full Stack' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'data-science', label: 'Data Analytics' },
    { id: 'cloud', label: 'Cloud & DevOps' },
    { id: 'testing', label: 'Software Testing' },
    { id: 'corporate', label: 'Corporate' },
  ];

  const filteredCourses = useMemo(() => {
    return initialCourses.filter((course) => {
      const matchCategory =
        selectedCategory === 'all' || course.category === selectedCategory;
      const matchSearch =
        searchQuery === '' ||
        course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.overview.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [initialCourses, selectedCategory, searchQuery]);

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-pp-border" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="text-left">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-pp-maroon bg-pp-maroon-pale px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Career Programs
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-pp-text">{title}</h2>
            <p className="text-base text-pp-text-muted mt-2">{subtitle}</p>
          </div>

          {/* Quick in-catalog search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-pp-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              placeholder="Filter by keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-pp-bg border border-pp-border rounded-xl pl-9 pr-3.5 py-2.5 text-sm focus:outline-none focus:border-pp-blue focus:bg-white transition-colors"
            />
          </div>
        </div>

        {/* Category Pill Buttons */}
        <div className="w-full max-w-full overflow-x-auto pb-4 mb-8 scrollbar-none no-scrollbar">
          <div className="inline-flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-pp-blue text-white shadow-md'
                    : 'bg-pp-bg hover:bg-slate-200 text-pp-text border border-pp-border'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredCourses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-pp-bg rounded-2xl border border-pp-border">
            <p className="text-base font-bold text-pp-text">No courses match your filter.</p>
            <p className="text-xs text-pp-text-muted mt-1">
              Try searching for another technology or select &quot;All Programs&quot;.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 bg-pp-blue text-white text-xs font-bold rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
