import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchCourseCityDetail, fetchSitemapData } from '@/lib/api';
import { SITE_URL } from '@/lib/config';
import { adaptCourseData } from '@/lib/courseAdapter';
import { isReservedCitySlug, normalizeSlug } from '@/lib/reservedSlugs';
import CoursePageTemplate from '@/components/course/CoursePageTemplate';

interface CourseCityPageProps {
  params: {
    citySlug: string;
    courseSlug: string;
  };
  searchParams?: {
    token?: string;
  };
}

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  const sitemapData = await fetchSitemapData();
  if (!sitemapData || !Array.isArray(sitemapData.cityCourses)) return [];
  return sitemapData.cityCourses
    .filter((item) => item.citySlug && item.courseSlug && !isReservedCitySlug(item.citySlug))
    .map((item) => ({
      citySlug: item.citySlug,
      courseSlug: item.courseSlug,
    }));
}

export async function generateMetadata({
  params,
  searchParams,
}: CourseCityPageProps): Promise<Metadata> {
  const { citySlug, courseSlug } = params;
  const sp = searchParams || {};
  const normalizedCity = normalizeSlug(citySlug);

  if (!normalizedCity || isReservedCitySlug(normalizedCity)) {
    return { title: 'Page Not Found' };
  }

  const payload = await fetchCourseCityDetail(normalizedCity, courseSlug, sp?.token);
  if (!payload || !payload.course || !payload.city || !payload.mapping) {
    return { title: 'Course Not Available in This Location' };
  }

  const { course, city, mapping, seoEligibility } = payload;
  const title =
    mapping.seo?.metaTitle ||
    `${course.name} in ${city.name} | Programmers Point`;
  const description =
    mapping.seo?.metaDescription ||
    mapping.localIntroduction ||
    course.seo?.metaDescription ||
    course.tagline ||
    course.overview;
  const canonical =
    mapping.seo?.canonicalUrl ||
    seoEligibility?.canonicalUrl ||
    `${SITE_URL}/${city.slug}/${course.slug}`;

  const isIndexable = Boolean(
    seoEligibility
      ? seoEligibility.canIndex
      : city.status === 'published' &&
        city.seo?.indexingState === 'published_index' &&
        ['published', 'active'].includes(course.status) &&
        mapping.status === 'published' &&
        mapping.seo?.indexingState === 'published_index'
  );

  return {
    title,
    description,
    keywords: mapping.seo?.keywords || course.seo?.keywords || [],
    alternates: { canonical },
    robots: {
      index: isIndexable,
      follow: true,
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: canonical,
      siteName: 'Programmers Point',
      images: [
        {
          url: mapping.seo?.ogImage || course.thumbnail || '/images/courses/thumbs/nodejs-enterprise-apis_main.webp',
          alt: `${course.name} in ${city.name}`,
        },
      ],
    },
  };
}

export default async function CourseCityDetailPage({
  params,
  searchParams,
}: CourseCityPageProps) {
  const { citySlug, courseSlug } = params;
  const sp = searchParams || {};
  const normalizedCity = normalizeSlug(citySlug);

  if (!normalizedCity || isReservedCitySlug(normalizedCity)) {
    notFound();
  }

  const payload = await fetchCourseCityDetail(normalizedCity, courseSlug, sp?.token);
  if (!payload || !payload.course || !payload.city || !payload.mapping) {
    notFound();
  }

  const {
    course,
    city,
    mapping,
    centres = [],
    effectiveOfflineAvailable,
    effectiveOnlineAvailable,
  } = payload;

  const adaptedData = adaptCourseData(course, payload);

  const courseInstances: any[] = [];
  if (effectiveOfflineAvailable && centres.length > 0) {
    for (const c of centres) {
      courseInstances.push({
        '@type': 'CourseInstance',
        courseMode: 'onsite',
        location: {
          '@type': 'Place',
          name: `Programmers Point — ${c.name}`,
          address: {
            '@type': 'PostalAddress',
            streetAddress: c.addressLine,
            addressLocality: city.name,
            addressRegion: city.state,
            postalCode: c.pincode || undefined,
            addressCountry: 'IN',
          },
        },
      });
    }
  }
  if (effectiveOnlineAvailable) {
    courseInstances.push({
      '@type': 'CourseInstance',
      courseMode: 'online',
    });
  }

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${course.name} in ${city.name}`,
    description: adaptedData.metaDescription,
      provider: {
      '@type': 'EducationalOrganization',
      name: 'Programmers Point',
      sameAs: SITE_URL,
    },
    ...(courseInstances.length > 0 ? { hasCourseInstance: courseInstances } : {}),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: city.name, item: `${SITE_URL}/${city.slug}` },
      {
        '@type': 'ListItem',
        position: 3,
        name: course.name,
        item: `${SITE_URL}/${city.slug}/${course.slug}`,
      },
    ],
  };

  // Emit LocalBusiness ONLY if genuine offline centres exist in this city
  const localBusinessSchemas =
    effectiveOfflineAvailable && centres.length > 0
      ? centres.map((c: any) => ({
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: `Programmers Point — ${c.name}`,
          telephone: c.phone || '+91-9340785115',
          address: {
            '@type': 'PostalAddress',
            streetAddress: c.addressLine,
            addressLocality: city.name,
            addressRegion: city.state,
            postalCode: c.pincode || undefined,
            addressCountry: 'IN',
          },
        }))
      : [];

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
      {localBusinessSchemas.map((schema: any, idx: number) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <CoursePageTemplate data={adaptedData} />
    </>
  );
}
