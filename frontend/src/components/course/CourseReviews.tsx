'use client';

import React from 'react';
import { ReviewItem } from '@/data/fullStackCourseData';

interface CourseReviewsProps {
  reviews: ReviewItem[];
}

export default function CourseReviews({ reviews }: CourseReviewsProps) {
  if (!reviews || reviews.length === 0) {
    return null;
  }

  const avgRating = (
    reviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) / reviews.length
  ).toFixed(1);

  return (
    <section id="reviews" className="w-full py-6 sm:py-8 lg:py-10 bg-surface-white border-b border-subtle">
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-4 sm:space-y-5">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="max-w-3xl space-y-1">
            <span className="text-xs font-bold text-accent-green uppercase tracking-wider">
              VERIFIED SUCCESS STORIES
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">
              What Our Graduates Say About Us
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-normal">
              Real feedback from graduates who transformed their careers through our practical, mentor-driven training programs.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-subtle text-xs font-bold text-primary self-start md:self-auto shrink-0">
            <span className="flex text-amber-500">
              {'★'.repeat(5)}
            </span>
            <span>{avgRating} / 5 Verified Reviews ({reviews.length})</span>
          </div>
        </div>

        {/* 3 Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-3.5 sm:p-4 rounded-xl bg-surface border border-subtle shadow-2xs hover:shadow-sm transition-shadow flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[16px]">
                      star
                    </span>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed italic">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <div className="pt-2 border-t border-subtle flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary font-bold text-xs flex items-center justify-center shrink-0">
                  {rev.initials}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-primary leading-tight">
                    {rev.name}
                  </h4>
                  <span className="block text-[11px] text-text-muted mt-0.5">
                    {rev.batchAndRole}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
