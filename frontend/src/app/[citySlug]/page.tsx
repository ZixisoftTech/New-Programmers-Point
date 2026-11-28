import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchCityLandingBySlug, fetchPublicCities } from '@/lib/api';
import { SITE_URL } from '@/lib/config';
import { isReservedCitySlug, normalizeSlug } from '@/lib/reservedSlugs';
import CityLandingTemplate from '@/components/city/CityLandingTemplate';

interface CityPageProps {
  params: {
    citySlug: string;
  };
  searchParams?: {
    token?: string;
  };
}

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  const cities = await fetchPublicCities();
  return cities
    .filter((c: any) => c.slug && !isReservedCitySlug(c.slug))
    .map((c: any) => ({ citySlug: c.slug }));
}

export async function generateMetadata({ params, searchParams }: CityPageProps): Promise<Metadata> {
  const { citySlug } = params;
  const sp = searchParams || {};
  const normalized = normalizeSlug(citySlug);

  if (!normalized || isReservedCitySlug(normalized)) {
    return { title: 'Page Not Found' };
  }

  const payload = await fetchCityLandingBySlug(normalized, sp?.token);
  if (!payload || !payload.city) {
    return { title: 'Location Not Found' };
  }

  const { city, seoEligibility } = payload;
  const title = city.seo?.metaTitle || `IT Training & Software Courses in ${city.name} | Programmers Point`;
  const description =
    city.seo?.metaDescription ||
    city.introduction ||
    `Explore industry-aligned IT courses in ${city.name}, ${city.state} at Programmers Point.`;
  const canonical = city.seo?.canonicalUrl || seoEligibility?.canonicalUrl || `${SITE_URL}/${city.slug}`;
  const isIndexable = Boolean(
    seoEligibility
      ? seoEligibility.canIndex
      : city.status === 'published' && city.seo?.indexingState === 'published_index'
  );

  return {
    title,
    description,
    keywords: city.seo?.keywords || [],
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
    },
  };
}

export default async function CityLandingPage({ params, searchParams }: CityPageProps) {
  const { citySlug } = params;
  const sp = searchParams || {};
  const normalized = normalizeSlug(citySlug);

  if (!normalized || isReservedCitySlug(normalized)) {
    notFound();
  }

  const payload = await fetchCityLandingBySlug(normalized, sp?.token);
  if (!payload || !payload.city) {
    notFound();
  }

  const { city, centres = [], mappings = [], categories = [], blogs = [] } = payload;
  const hasOffline = Boolean(city.offlineAvailable && centres.length > 0);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: city.name, item: `${SITE_URL}/${city.slug}` },
    ],
  };

  // Emit LocalBusiness schema ONLY for genuine physical centres
  const localBusinessSchemas = hasOffline
    ? centres.map((centre: any) => ({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: `Programmers Point — ${centre.name}`,
        url: `${SITE_URL}/${city.slug}`,
        telephone: centre.phone || '+91-9340785115',
        address: {
          '@type': 'PostalAddress',
          streetAddress: centre.addressLine,
          addressLocality: city.name,
          addressRegion: city.state,
          postalCode: centre.pincode || undefined,
          addressCountry: 'IN',
        },
        ...(centre.geo?.lat && centre.geo?.lng
          ? {
              geo: {
                '@type': 'GeoCoordinates',
                latitude: centre.geo.lat,
                longitude: centre.geo.lng,
              },
            }
          : {}),
      }))
    : [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {localBusinessSchemas.map((schema: any, i: number) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <CityLandingTemplate
        city={city}
        centres={centres}
        mappings={mappings}
        categories={categories}
        blogs={blogs}
      />
    </>
  );
}
