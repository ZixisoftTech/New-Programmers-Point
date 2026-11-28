import { NextResponse } from 'next/server';
import { fetchSitemapData, fetchCourses } from '@/lib/api';
import { SITE_URL } from '@/lib/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const [sitemapData, fallbackCourses] = await Promise.all([fetchSitemapData(), fetchCourses()]);
  const rawCourses = sitemapData?.courses || fallbackCourses;

  const seen = new Set<string>();
  const courses = rawCourses.filter((c: any) => {
    const slug = String(c?.slug || '').trim().toLowerCase();
    if (!slug || seen.has(slug)) return false;
    seen.add(slug);
    return true;
  });

  const urls = courses
    .map(
      (c: any) => `  <url>
    <loc>${SITE_URL}/courses/${c.slug}</loc>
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
