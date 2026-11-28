import { NextResponse } from 'next/server';
import { fetchSitemapData } from '@/lib/api';
import { SITE_URL } from '@/lib/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await fetchSitemapData();
  const seen = new Set<string>();
  const items = (data?.cityCourses || []).filter((cc) => {
    const key = `${String(cc?.citySlug || '').toLowerCase()}/${String(cc?.courseSlug || '').toLowerCase()}`;
    if (!cc?.citySlug || !cc?.courseSlug || seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const urls = items
    .map(
      (cc) => `  <url>
    <loc>${SITE_URL}/${cc.citySlug}/${cc.courseSlug}</loc>
    <lastmod>${cc.updatedAt ? new Date(cc.updatedAt).toISOString() : new Date().toISOString()}</lastmod>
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
