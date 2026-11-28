import { NextResponse } from 'next/server';
import { fetchSitemapData, fetchBlogs } from '@/lib/api';
import { SITE_URL } from '@/lib/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const [sitemapData, fallbackBlogs] = await Promise.all([fetchSitemapData(), fetchBlogs()]);
  const rawBlogs = sitemapData?.blogs || fallbackBlogs;

  const seen = new Set<string>();
  const blogs = rawBlogs.filter((b: any) => {
    const slug = String(b?.slug || '').trim().toLowerCase();
    if (!slug || seen.has(slug)) return false;
    seen.add(slug);
    return true;
  });

  const urls = blogs
    .map(
      (b: any) => `  <url>
    <loc>${SITE_URL}/blogs/${b.slug}</loc>
    <lastmod>${b.updatedAt ? new Date(b.updatedAt).toISOString() : new Date().toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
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
