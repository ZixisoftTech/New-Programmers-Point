'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Code2, Award, Briefcase, ArrowRight, CalendarCheck } from 'lucide-react';
import { ICourse } from '@/lib/types';

interface CourseCardProps {
  course: ICourse;
}

export default function CourseCard({ course }: CourseCardProps) {
  const openModal = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent('open-lead-modal', {
        detail: { title: `Book Free Demo for ${course.name}`, course: course.name, intention: 'demo' },
      })
    );
  };

  const certText =
    typeof course.certification === 'string'
      ? course.certification
      : (course.certification as any)?.title || 'ISO 9001:2015 Certified';

  const placementText =
    typeof course.placementAssistance === 'string'
      ? course.placementAssistance
      : typeof (course as any).placement?.placementSupport === 'string'
      ? (course as any).placement.placementSupport
      : '100% Placement Support';

  const projectText = course.projectCount
    ? String(course.projectCount)
    : (course as any).capstoneProjects?.length
    ? `${(course as any).capstoneProjects.length}+ Live Capstone Projects`
    : '15+ Live Projects';

  return (
    <article className="flex flex-col bg-white rounded-2xl border border-pp-border shadow-pp-sm hover:shadow-pp-hover hover:border-pp-blue/40 transition-all duration-300 overflow-hidden group h-full">
      {/* Course Thumbnail Image */}
      <div className="relative w-full h-48 bg-slate-100 overflow-hidden shrink-0">
        <Image
          src={course.thumbnail}
          alt={course.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />

        {/* Hero Tag Badge */}
        {course.heroTag && (
          <span className="absolute top-3 left-3 bg-pp-maroon text-white font-bold text-xs px-3 py-1 rounded-full shadow-md">
            {course.heroTag}
          </span>
        )}

        <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm text-pp-blue font-bold text-xs px-2.5 py-1 rounded-md shadow-sm">
          {course.categoryLabel}
        </span>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex flex-col flex-grow justify-between text-left">
        <div>
          <Link href={`/courses/${course.slug}`}>
            <h3 className="text-lg font-bold text-pp-text group-hover:text-pp-blue transition-colors mb-2 line-clamp-2">
              {course.name}
            </h3>
          </Link>
          <p className="text-xs text-pp-text-muted mb-4 line-clamp-2 leading-relaxed">
            {course.tagline}
          </p>

          {/* Meta specs */}
          <ul className="space-y-2 text-xs text-slate-700 mb-5 border-t border-b border-pp-border/70 py-3">
            <li className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-pp-blue shrink-0" />
              <span>{course.duration} · Live Interactive Classes</span>
            </li>
            <li className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{projectText}</span>
            </li>
            <li className="flex items-center gap-2">
              <Award className="w-4 h-4 text-pp-maroon shrink-0" />
              <span className="truncate">{certText}</span>
            </li>
            <li className="flex items-center gap-2 font-semibold text-pp-blue">
              <Briefcase className="w-4 h-4 text-pp-blue shrink-0" />
              <span>{placementText}</span>
            </li>
          </ul>
        </div>

        {/* Dual Actions */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <Link
            href={`/courses/${course.slug}`}
            className="w-full text-center py-2.5 px-3 rounded-lg border border-pp-border hover:border-pp-blue text-pp-text hover:text-pp-blue font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={openModal}
            className="w-full text-center py-2.5 px-3 rounded-lg bg-pp-maroon hover:bg-pp-maroon-dark text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 active:scale-95"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Book Demo</span>
          </button>
        </div>
      </div>
    </article>
  );
}
