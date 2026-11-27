import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { fetchBlogs } from '@/lib/api';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import LeadBanner from '@/components/LeadBanner';

export const metadata: Metadata = {
  title: 'IT Career Blog & Engineering Roadmaps | Programmers Point Indore',
  description:
    'Read technical guides, developer roadmaps, salary insights, and programming comparisons from the technical instructors at Programmers Point Indore.',
  alternates: {
    canonical: '/blogs',
  },
};

export const revalidate = 60;

export default async function BlogsPage() {
  const blogs = await fetchBlogs();

  return (
    <div className="pt-6">
      <div className="bg-pp-blue text-white py-14 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl sm:text-5xl font-extrabold mb-3">Technical Blog &amp; Guides</h1>
        <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto">
          Career roadmaps, interview tips, and modern architecture tutorials written by our senior instructors.
        </p>
      </div>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {blogs.map((b) => (
              <article
                key={b.slug}
                className="bg-white rounded-2xl border border-pp-border shadow-pp-sm hover:shadow-pp-hover transition-all overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative w-full h-48 bg-slate-100 overflow-hidden">
                    <Image
                      src={b.coverImage}
                      alt={b.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-pp-maroon text-white font-bold text-xs px-2.5 py-1 rounded-md shadow-sm">
                      {b.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-pp-text-muted mb-2">
                      <span>{b.publishedDate}</span>
                      <span>·</span>
                      <span>{b.readTime}</span>
                    </div>

                    <Link href={`/blogs/${b.slug}`}>
                      <h2 className="text-lg font-bold text-pp-text group-hover:text-pp-blue transition-colors mb-2 line-clamp-2">
                        {b.title}
                      </h2>
                    </Link>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                      {b.snippet}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between border-t border-pp-border pt-4">
                  <span className="text-xs font-semibold text-slate-500">{b.author}</span>
                  <Link
                    href={`/blogs/${b.slug}`}
                    className="text-xs font-bold text-pp-blue hover:text-pp-maroon flex items-center gap-1 transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LeadBanner />
    </div>
  );
}
