import { NextResponse } from 'next/server';
import { fetchSitemapData } from '@/lib/api';
import { SITE_URL } from '@/lib/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await fetchSitemapData();
  const fallbackIso = data?.meta?.generatedAt || new Date().toISOString();

  const entries = [
    { loc: `${SITE_URL}/sitemap-pages.xml`, lastmod: fallbackIso },
    {
      loc: `${SITE_URL}/sitemap-courses.xml`,
      lastmod: data?.meta?.latestCourseUpdatedAt || fallbackIso,
    },
    {
      loc: `${SITE_URL}/sitemap-cities.xml`,
      lastmod: data?.meta?.latestCityUpdatedAt || fallbackIso,
    },
    {
      loc: `${SITE_URL}/sitemap-city-courses.xml`,
      lastmod: data?.meta?.latestCityCourseUpdatedAt || fallbackIso,
    },
    {
      loc: `${SITE_URL}/sitemap-blogs.xml`,
      lastmod: data?.meta?.latestBlogUpdatedAt || fallbackIso,
    },
  ];

  const sitemapsXml = entries
    .map(
      (entry) => `  <sitemap>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
  </sitemap>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapsXml}
</sitemapindex>`;

  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
