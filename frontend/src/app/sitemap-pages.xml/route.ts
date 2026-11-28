import { NextResponse } from 'next/server';
import { fetchSitemapData } from '@/lib/api';
import { SITE_URL } from '@/lib/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await fetchSitemapData();
  const lastmod = data?.meta?.generatedAt || new Date().toISOString();

  const paths = [
    { path: '', changefreq: 'daily', priority: '1.0' },
    { path: '/courses', changefreq: 'daily', priority: '0.9' },
    { path: '/placements', changefreq: 'weekly', priority: '0.8' },
    { path: '/centers', changefreq: 'monthly', priority: '0.7' },
    { path: '/about', changefreq: 'monthly', priority: '0.7' },
    { path: '/contact', changefreq: 'monthly', priority: '0.7' },
    { path: '/corporate-training', changefreq: 'monthly', priority: '0.7' },
    { path: '/blogs', changefreq: 'weekly', priority: '0.7' },
  ];

  const urls = paths
    .map(
      (item) => `  <url>
    <loc>${SITE_URL}${item.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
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
