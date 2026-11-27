import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { fetchBlogBySlug, fetchBlogs } from '@/lib/api';
import { ArrowLeft, Clock, Calendar, User, ChevronRight } from 'lucide-react';
import LeadBanner from '@/components/LeadBanner';

interface BlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const revalidate = 60;

export async function generateStaticParams() {
  const blogs = await fetchBlogs();
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);
  if (!blog) return { title: 'Article Not Found' };

  return {
    title: `${blog.title} | Programmers Point`,
    description: blog.snippet,
    alternates: {
      canonical: `/blogs/${blog.slug}`,
    },
    openGraph: {
      title: blog.title,
      description: blog.snippet,
      images: [{ url: blog.coverImage }],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);
  if (!blog) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.snippet,
    image: `https://programmerspoint.in${blog.coverImage}`,
    author: {
      '@type': 'Person',
      name: blog.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Programmers Point',
      logo: {
        '@type': 'ImageObject',
        url: 'https://programmerspoint.in/images/logo.png',
      },
    },
    datePublished: '2026-01-15',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="pt-6 pb-16 bg-white text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-xs text-pp-text-muted mb-6">
            <Link href="/" className="hover:text-pp-blue">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/blogs" className="hover:text-pp-blue">
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-pp-text font-semibold truncate">{blog.title}</span>
          </nav>

          <span className="inline-block bg-pp-maroon text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
            {blog.category}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-pp-text mb-4 leading-tight">
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pb-6 border-b border-pp-border mb-8">
            <span className="flex items-center gap-1.5 font-semibold text-slate-700">
              <User className="w-4 h-4 text-pp-blue" />
              {blog.author}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {blog.publishedDate}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {blog.readTime}
            </span>
          </div>

          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-lg border border-pp-border mb-10 bg-slate-100">
            <Image
              src={blog.coverImage}
              alt={blog.title}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed text-slate-800 space-y-4 whitespace-pre-line">
            {blog.content}
          </div>

          <div className="mt-12 pt-8 border-t border-pp-border">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-bold text-pp-blue hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all articles</span>
            </Link>
          </div>
        </div>
      </article>

      <LeadBanner />
    </>
  );
}
