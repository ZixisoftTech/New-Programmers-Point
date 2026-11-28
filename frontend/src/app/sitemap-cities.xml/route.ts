import { NextResponse } from 'next/server';
import { fetchSitemapData } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function GET() {
  const baseUrl = 'https://programmerspoint.in';
  const sitemapData = await fetchSitemapData();
  const cities = sitemapData?.cities || [];

  const urls = cities
    .map(
      (c) => `  <url>
    <loc>${baseUrl}/${c.slug}</loc>
    <lastmod>${c.updatedAt ? new Date(c.updatedAt).toISOString() : new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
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
