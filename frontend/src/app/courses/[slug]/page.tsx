import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { fetchCourseBySlug, fetchCourses, fetchDynamicCourseBySlug } from '@/lib/api';
import { adaptCourseData } from '@/lib/courseAdapter';
import LeadForm from '@/components/LeadForm';
import CoursePageTemplate from '@/components/course/CoursePageTemplate';
import { fullStackCourseData } from '@/data/fullStackCourseData';
import {
  Clock,
  Code2,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Star,
  Users,
  ShieldCheck,
  HelpCircle,
} from 'lucide-react';

interface CoursePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const revalidate = 60;

export async function generateStaticParams() {
  const courses = await fetchCourses();
  const params = courses.map((course) => ({
    slug: course.slug,
  }));

  // Ensure full-stack course aliases are statically pre-rendered
  if (!params.find((p) => p.slug === 'full-stack-web-development-master-program')) {
    params.push({ slug: 'full-stack-web-development-master-program' });
  }

  return params;
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;

  // Try dynamic course from CMS first
  const dynamicDoc = await fetchDynamicCourseBySlug(slug);
  if (dynamicDoc) {
    const title = dynamicDoc.seo?.metaTitle || `${dynamicDoc.name} Course in Indore — 100% Placement Support | Programmers Point Indore`;
    const description = dynamicDoc.seo?.metaDescription || dynamicDoc.tagline || dynamicDoc.overview;
    return {
      title,
      description,
      alternates: {
        canonical: `/courses/${slug}`,
      },
      openGraph: {
        title,
        description,
        url: `https://programmerspoint.in/courses/${slug}`,
        siteName: 'Programmers Point Indore',
        images: [
          {
            url: dynamicDoc.thumbnail || '/images/courses/thumbs/nodejs-enterprise-apis_main.webp',
            alt: dynamicDoc.name,
          },
        ],
      },
    };
  }

  // Dedicated Stitch-approved metadata for Full Stack Web Development Master Program
  if (slug === 'full-stack-mern-development' || slug === 'full-stack-web-development-master-program') {
    return {
      title: fullStackCourseData.metaTitle,
      description: fullStackCourseData.metaDescription,
      alternates: {
        canonical: `/courses/${slug}`,
      },
      openGraph: {
        title: fullStackCourseData.metaTitle,
        description: fullStackCourseData.metaDescription,
        url: `https://programmerspoint.in/courses/${slug}`,
        siteName: 'Programmers Point Indore',
        images: [
          {
            url: '/images/courses/thumbs/nodejs-enterprise-apis_main.webp',
            alt: fullStackCourseData.name,
          },
        ],
      },
    };
  }

  const course = await fetchCourseBySlug(slug);
  if (!course) {
    return {
      title: 'Course Not Found',
    };
  }

  return {
    title: `${course.name} Course in Indore — 100% Placement Support`,
    description: `${course.tagline} Comprehensive syllabus, 15+ live industry projects, and dedicated placement cell at Programmers Point Indore.`,
    alternates: {
      canonical: `/courses/${course.slug}`,
    },
    openGraph: {
      title: `${course.name} Training in Indore | Programmers Point`,
      description: course.tagline,
      images: [
        {
          url: course.thumbnail,
          alt: course.name,
        },
      ],
    },
  };
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params;

  // 1. Fetch dynamic course from database API
  const dynamicDoc = await fetchDynamicCourseBySlug(slug);

  // 2. Render Full Stack Master Program or any dynamic CMS course page
  if (
    slug === 'full-stack-mern-development' ||
    slug === 'full-stack-web-development-master-program' ||
    dynamicDoc
  ) {
    const courseData = adaptCourseData(dynamicDoc || fullStackCourseData);

    const courseSchema = {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: courseData.name,
      description: courseData.metaDescription,
      provider: {
        '@type': 'EducationalOrganization',
        name: 'Programmers Point',
        sameAs: 'https://programmerspoint.in',
      },
      hasCourseInstance: [
        {
          '@type': 'CourseInstance',
          courseMode: 'onsite',
          duration: 'P6M',
          startDate: '2026-03-01',
          location: {
            '@type': 'Place',
            name: 'Programmers Point Indore Campus (Bhawarkua HQ)',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Tower Square, Bhawarkua Main Road, Opposite Apple Hospital',
              addressLocality: 'Indore',
              addressRegion: 'Madhya Pradesh',
              postalCode: '452001',
              addressCountry: 'IN',
            },
          },
        },
        {
          '@type': 'CourseInstance',
          courseMode: 'onsite',
          duration: 'P6M',
          startDate: '2026-03-10',
          location: {
            '@type': 'Place',
            name: 'Programmers Point Vijay Nagar Campus',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Scheme 54, PU4 Complex, Near Velocity III Mirage Cinema',
              addressLocality: 'Indore',
              addressRegion: 'Madhya Pradesh',
              postalCode: '452010',
              addressCountry: 'IN',
            },
          },
        },
        {
          '@type': 'CourseInstance',
          courseMode: 'online',
          duration: 'P6M',
          startDate: '2026-03-01',
        },
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '850',
      },
    };

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://programmerspoint.in',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Courses',
          item: 'https://programmerspoint.in/courses',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: courseData.name,
          item: `https://programmerspoint.in/courses/${slug}`,
        },
      ],
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <CoursePageTemplate data={courseData} />
      </>
    );
  }

  // 2. Fallback Course Rendering for Other Slugs
  const course = await fetchCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  // Course Structured Data Schema
  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.overview,
    provider: {
      '@type': 'Organization',
      name: 'Programmers Point',
      sameAs: 'https://programmerspoint.in',
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: ['onsite', 'online'],
      duration: course.duration,
      startDate: '2026-03-01',
      location: {
        '@type': 'Place',
        name: 'Programmers Point Indore Campus',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Bhawarkua Main Road, Tower Square',
          addressLocality: 'Indore',
          addressRegion: 'Madhya Pradesh',
          addressCountry: 'IN',
        },
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: course.rating,
      reviewCount: course.reviewCount,
    },
  };

  // Breadcrumbs Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://programmerspoint.in',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Courses',
        item: 'https://programmerspoint.in/courses',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: course.name,
        item: `https://programmerspoint.in/courses/${course.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Course Hero Banner */}
      <section className="bg-gradient-to-b from-[#F5F8FC] to-white border-b border-pp-border pt-6 pb-12 sm:pb-16 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-xs text-pp-text-muted mb-6">
            <Link href="/" className="hover:text-pp-blue">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/courses" className="hover:text-pp-blue">
              Courses
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-pp-text font-semibold truncate">{course.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              {course.heroTag && (
                <span className="inline-block bg-pp-maroon text-white font-bold text-xs px-3 py-1 rounded-full mb-3 shadow-sm">
                  {course.heroTag}
                </span>
              )}
              <h1 className="text-2xl sm:text-4xl font-extrabold text-pp-text mb-3 leading-tight">
                {course.name} Course in Indore
              </h1>
              <p className="text-sm sm:text-base text-pp-text-muted mb-6 leading-relaxed">
                {course.tagline}
              </p>

              {/* Quick Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-pp-border shadow-sm mb-6">
                <div>
                  <span className="text-[11px] text-pp-text-muted block font-semibold">Duration</span>
                  <span className="text-sm font-bold text-pp-blue flex items-center gap-1 mt-0.5">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-pp-text-muted block font-semibold">Live Projects</span>
                  <span className="text-sm font-bold text-emerald-600 flex items-center gap-1 mt-0.5">
                    <Code2 className="w-4 h-4" />
                    {course.projectCount}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-pp-text-muted block font-semibold">Rating</span>
                  <span className="text-sm font-bold text-amber-500 flex items-center gap-1 mt-0.5">
                    <Star className="w-4 h-4 fill-amber-400" />
                    {course.rating} ({course.reviewCount})
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-pp-text-muted block font-semibold">Placement</span>
                  <span className="text-sm font-bold text-pp-maroon flex items-center gap-1 mt-0.5">
                    <Briefcase className="w-4 h-4" />
                    100% Support
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-md border border-emerald-200">
                  <ShieldCheck className="w-4 h-4" /> Next Batch: {course.batchStartDate}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-pp-blue px-3 py-1.5 rounded-md border border-blue-200">
                  <Users className="w-4 h-4" /> Classroom in Indore &amp; Live Online
                </span>
              </div>
            </div>

            {/* Thumbnail preview */}
            <div className="lg:col-span-4">
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-lg border border-pp-border bg-slate-100">
                <Image
                  src={course.thumbnail}
                  alt={course.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Course Content Body & Sticky Sidebar */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column (8 cols on lg) */}
            <div className="lg:col-span-8 text-left space-y-12">
              {/* 1. Overview */}
              <div>
                <h2 className="text-2xl font-bold text-pp-text mb-4">Course Overview</h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                  {course.overview}
                </p>

                {/* Key Highlights */}
                <h3 className="text-lg font-bold text-pp-text mb-3">Key Highlights</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(course.keyHighlights || []).map((hl, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-pp-bg border border-pp-border text-xs sm:text-sm font-semibold text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Who is this course for */}
              <div>
                <h2 className="text-2xl font-bold text-pp-text mb-4">Who Should Enroll?</h2>
                <div className="space-y-2.5">
                  {(course.whoIsFor || []).map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-blue-50/50 border border-blue-100 text-xs sm:text-sm font-semibold text-slate-800"
                    >
                      <span className="w-6 h-6 rounded-full bg-pp-blue text-white flex items-center justify-center text-xs shrink-0 font-bold">
                        {i + 1}
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Detailed Curriculum */}
              <div>
                <h2 className="text-2xl font-bold text-pp-text mb-4">Detailed Curriculum</h2>
                <div className="space-y-4">
                  {(course.curriculum || []).map((mod) => (
                    <div
                      key={mod.moduleNumber}
                      className="bg-white rounded-xl border border-pp-border p-5 shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-pp-maroon bg-pp-maroon-pale px-2.5 py-1 rounded-md">
                          Module {mod.moduleNumber}
                        </span>
                        {mod.duration && (
                          <span className="text-xs font-semibold text-pp-text-muted">
                            {mod.duration}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-pp-text mb-3">
                        {mod.title}
                      </h3>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                        {(Array.isArray(mod.topics) ? mod.topics : []).map((t: any, idx: number) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-pp-blue shrink-0 mt-1.5" />
                            <span>{typeof t === 'string' ? t : t.topicTitle || t.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Live Projects */}
              {course.projects && course.projects.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-pp-text mb-4">Practical Capstone Projects</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {course.projects.map((proj, i) => (
                      <div
                        key={i}
                        className="p-5 rounded-xl bg-pp-bg border border-pp-border flex flex-col justify-between"
                      >
                        <div>
                          <h3 className="text-base font-bold text-pp-text mb-2">{proj.title}</h3>
                          <p className="text-xs text-pp-text-muted leading-relaxed mb-4">
                            {proj.description}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-pp-border">
                          {proj.technologies.map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[10px] font-bold bg-white text-pp-blue px-2 py-0.5 rounded border border-pp-border"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. Course Specific FAQs */}
              {course.faqs && course.faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-pp-text mb-4">Course FAQs</h2>
                  <div className="space-y-3">
                    {course.faqs.map((f, i) => (
                      <div key={i} className="bg-pp-bg p-4 rounded-xl border border-pp-border">
                        <h3 className="text-sm sm:text-base font-bold text-pp-text mb-2 flex items-center gap-2">
                          <HelpCircle className="w-4 h-4 text-pp-maroon shrink-0" />
                          <span>{f.question}</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-pp-text-muted leading-relaxed pl-6">
                          {f.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Sidebar (4 cols on lg) */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 bg-white border border-pp-border rounded-2xl p-6 shadow-xl text-left">
                <div className="mb-4 text-center">
                  <span className="text-xs font-bold text-pp-maroon uppercase tracking-wider bg-pp-maroon-pale px-3 py-1 rounded-full">
                    Fast Track Admission
                  </span>
                  <h3 className="text-xl font-bold text-pp-text mt-2">Book Free Demo Class</h3>
                  <p className="text-xs text-pp-text-muted mt-1">
                    Attend a live session before paying any fees.
                  </p>
                </div>

                <LeadForm
                  initialCourse={course.name}
                  intention="demo"
                  buttonText="Reserve Free Demo Seat"
                  compact
                />

                <div className="mt-6 pt-5 border-t border-pp-border text-xs text-slate-600 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>0% Interest EMI options available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>100% Placement Support cell</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Physical Lab Access in Indore</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-pp-border text-center">
                  <p className="text-xs text-pp-text-muted mb-2">Prefer to talk directly?</p>
                  <a
                    href="tel:+919340785115"
                    className="inline-flex items-center justify-center gap-2 text-xs font-bold text-pp-blue hover:underline"
                  >
                    📞 Call Admissions: +91 93407 85115
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
