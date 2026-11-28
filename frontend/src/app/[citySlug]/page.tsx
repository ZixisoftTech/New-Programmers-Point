import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchCityLandingBySlug, fetchPublicCities } from '@/lib/api';
import { isReservedCitySlug, normalizeSlug } from '@/lib/reservedSlugs';
import CityLandingTemplate from '@/components/city/CityLandingTemplate';

interface CityPageProps {
  params: Promise<{
    citySlug: string;
  }>;
  searchParams?: Promise<{
    token?: string;
  }>;
}

export const revalidate = 60;

export async function generateStaticParams() {
  const cities = await fetchPublicCities();
  return cities
    .filter((c: any) => c.slug && !isReservedCitySlug(c.slug))
    .map((c: any) => ({ citySlug: c.slug }));
}

export async function generateMetadata({ params, searchParams }: CityPageProps): Promise<Metadata> {
  const { citySlug } = await params;
  const sp = searchParams ? await searchParams : {};
  const normalized = normalizeSlug(citySlug);

  if (!normalized || isReservedCitySlug(normalized)) {
    return { title: 'Page Not Found' };
  }

  const payload = await fetchCityLandingBySlug(normalized, sp?.token);
  if (!payload || !payload.city) {
    return { title: 'Location Not Found' };
  }

  const { city } = payload;
  const title = city.seo?.metaTitle || `IT Training & Software Courses in ${city.name} | Programmers Point`;
  const description =
    city.seo?.metaDescription ||
    city.introduction ||
    `Explore industry-aligned IT courses in ${city.name}, ${city.state} at Programmers Point.`;
  const canonical = city.seo?.canonicalUrl || `https://programmerspoint.in/${city.slug}`;
  const isIndexable = city.status === 'published' && city.seo?.indexingState === 'published_index';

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
  const { citySlug } = await params;
  const sp = searchParams ? await searchParams : {};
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
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://programmerspoint.in' },
      { '@type': 'ListItem', position: 2, name: city.name, item: `https://programmerspoint.in/${city.slug}` },
    ],
  };

  // Emit LocalBusiness schema ONLY for genuine physical centres
  const localBusinessSchemas = hasOffline
    ? centres.map((centre: any) => ({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: `Programmers Point — ${centre.name}`,
        url: `https://programmerspoint.in/${city.slug}`,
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
