import { NextResponse } from 'next/server';
import { fetchSitemapData, fetchCourses } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function GET() {
  const baseUrl = 'https://programmerspoint.in';
  const [sitemapData, fallbackCourses] = await Promise.all([fetchSitemapData(), fetchCourses()]);
  const courses = sitemapData?.courses || fallbackCourses;

  const urls = courses
    .map(
      (c: any) => `  <url>
    <loc>${baseUrl}/courses/${c.slug}</loc>
    <lastmod>${c.updatedAt ? new Date(c.updatedAt).toISOString() : new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
